import { afterEach, describe, expect, it, spyOn } from "bun:test";
import {
  isValidSourceName,
  loadFacts,
  requestUrlResolver,
  slugUrlResolver,
} from "../src/fact-fetch";

const warn = spyOn(console, "warn").mockImplementation(() => {});

afterEach(() => {
  warn.mockClear();
});

const response = (body: unknown, ok = true, status = 200): Response =>
  ({
    ok,
    status,
    statusText: ok ? "OK" : "Error",
    json: async () => body,
  }) as unknown as Response;

const fakeFetch = (responses: Record<string, Response>, calls: string[]): typeof fetch =>
  (async (input: RequestInfo | URL) => {
    const url = String(input);
    calls.push(url);
    const found = responses[url];
    if (found === undefined) throw new Error(`unexpected URL: ${url}`);
    return found;
  }) as typeof fetch;

describe("isValidSourceName", () => {
  it("accepts a single file name", () => {
    expect(isValidSourceName("did-you-know.json")).toBe(true);
    expect(isValidSourceName("facts-2026.json")).toBe(true);
  });

  it("rejects paths, traversal and NUL", () => {
    expect(isValidSourceName("")).toBe(false);
    expect(isValidSourceName(".")).toBe(false);
    expect(isValidSourceName("..")).toBe(false);
    expect(isValidSourceName("../escape.json")).toBe(false);
    expect(isValidSourceName("sub/dir/facts.json")).toBe(false);
    expect(isValidSourceName("sub\\dir\\facts.json")).toBe(false);
    expect(isValidSourceName("facts\0.json")).toBe(false);
  });
});

describe("loadFacts", () => {
  it("loads all sources in parallel and merges them", async () => {
    const calls: string[] = [];
    const fetchImpl = fakeFetch(
      {
        "https://h/repo/static/a.json": response([{ id: "a", text: "A" }]),
        "https://h/repo/static/b.json": response([{ id: "b", text: "B" }]),
      },
      calls,
    );

    const result = await loadFacts(
      ["a.json", "b.json"],
      (source) => `https://h/repo/static/${source}`,
      fetchImpl,
    );

    expect(result.ok).toBe(true);
    expect(result.facts.map((fact) => fact.id).sort()).toEqual(["a", "b"]);
    expect(calls.sort()).toEqual(["https://h/repo/static/a.json", "https://h/repo/static/b.json"]);
  });

  it("keeps the good source when another fails", async () => {
    const calls: string[] = [];
    const fetchImpl = fakeFetch(
      {
        "https://h/repo/static/a.json": response([{ id: "a", text: "A" }]),
        "https://h/repo/static/bad.json": response([], false, 500),
      },
      calls,
    );

    const result = await loadFacts(
      ["a.json", "bad.json"],
      (source) => `https://h/repo/static/${source}`,
      fetchImpl,
    );

    expect(result.ok).toBe(true);
    expect(result.facts.map((fact) => fact.id)).toEqual(["a"]);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining("bad.json"));
  });

  it("skips a file whose root is not an array but keeps the others", async () => {
    const fetchImpl = fakeFetch(
      {
        "https://h/repo/static/a.json": response([{ id: "a", text: "A" }]),
        "https://h/repo/static/bad.json": response({ not: "an array" }),
      },
      [],
    );

    const result = await loadFacts(
      ["a.json", "bad.json"],
      (source) => `https://h/repo/static/${source}`,
      fetchImpl,
    );

    expect(result.ok).toBe(true);
    expect(result.facts.map((fact) => fact.id)).toEqual(["a"]);
  });

  it("keeps the first duplicate id across files", async () => {
    const fetchImpl = fakeFetch(
      {
        "https://h/repo/static/a.json": response([{ id: "shared", text: "first" }]),
        "https://h/repo/static/b.json": response([{ id: "shared", text: "second" }]),
      },
      [],
    );

    const result = await loadFacts(
      ["a.json", "b.json"],
      (source) => `https://h/repo/static/${source}`,
      fetchImpl,
    );

    expect(result.facts.map((fact) => fact.text)).toEqual(["first"]);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining("duplicate id"));
  });

  it("returns ok false when every source fails", async () => {
    const fetchImpl = fakeFetch(
      {
        "https://h/repo/static/a.json": response([], false, 500),
        "https://h/repo/static/b.json": response([], false, 502),
      },
      [],
    );

    const result = await loadFacts(
      ["a.json", "b.json"],
      (source) => `https://h/repo/static/${source}`,
      fetchImpl,
    );

    expect(result.ok).toBe(false);
    expect(result.facts).toEqual([]);
  });

  it("skips a source whose URL cannot be constructed without warning", async () => {
    const calls: string[] = [];
    const fetchImpl = fakeFetch(
      {
        "https://h/repo/static/a.json": response([{ id: "a", text: "A" }]),
      },
      calls,
    );

    const result = await loadFacts(
      ["a.json", "bad.json"],
      (source) => {
        if (source === "bad.json") {
          throw new TypeError("Failed to construct 'URL': Invalid URL");
        }
        return `https://h/repo/static/${source}`;
      },
      fetchImpl,
    );

    expect(result.ok).toBe(true);
    expect(result.facts.map((fact) => fact.id)).toEqual(["a"]);
    expect(calls).toEqual(["https://h/repo/static/a.json"]);
    expect(warn).not.toHaveBeenCalled();
  });

  it("skips a source that fetch rejects with an invalid URL without warning", async () => {
    const fetchImpl = (async () => {
      throw new TypeError("Failed to construct 'URL': Invalid URL");
    }) as unknown as typeof fetch;

    const result = await loadFacts(["bad.json"], () => "bad json", fetchImpl);

    expect(result.ok).toBe(false);
    expect(result.facts).toEqual([]);
    expect(warn).not.toHaveBeenCalled();
  });

  it("skips invalid source names without fetching them", async () => {
    const calls: string[] = [];
    const fetchImpl = fakeFetch(
      {
        "https://h/repo/static/a.json": response([{ id: "a", text: "A" }]),
      },
      calls,
    );

    const result = await loadFacts(
      ["../escape.json", "a.json"],
      (source) => `https://h/repo/static/${source}`,
      fetchImpl,
    );

    expect(result.ok).toBe(true);
    expect(result.facts.map((fact) => fact.id)).toEqual(["a"]);
    expect(calls).toEqual(["https://h/repo/static/a.json"]);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining("Ignoring invalid source name"));
  });
});

describe("URL resolvers under a GitHub Pages sub-path", () => {
  it("resolves static URLs from the page depth", async () => {
    const resolver = slugUrlResolver("notes/foo", "https://user.github.io/repo/notes/foo");
    const calls: string[] = [];
    const fetchImpl = fakeFetch(
      {
        "https://user.github.io/repo/static/did-you-know.json": response([{ id: "a", text: "A" }]),
      },
      calls,
    );

    const result = await loadFacts(["did-you-know.json"], resolver, fetchImpl);

    expect(calls).toEqual(["https://user.github.io/repo/static/did-you-know.json"]);
    expect(result.ok).toBe(true);
  });

  it("derives the facts URL from the contentIndex request URL", () => {
    const resolver = requestUrlResolver(
      "https://user.github.io/repo/static/contentIndex.json",
      "https://user.github.io/repo/notes/foo",
    );
    expect(resolver("did-you-know.json")).toBe(
      "https://user.github.io/repo/static/did-you-know.json",
    );
  });
});
