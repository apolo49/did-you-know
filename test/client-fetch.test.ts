import { afterEach, beforeEach, describe, expect, it } from "bun:test";
import { Window } from "happy-dom";
import { installFetchInterceptor } from "../src/client-fetch";
import { getState, type ClientState } from "../src/client-state";
import { resolveDidYouKnowOptions } from "../src/types";
import type { GraphData, GraphEntry, ResolvedDidYouKnowOptions } from "../src/types";

type TestWindow = Window & {
  __didYouKnow?: ClientState;
  __didYouKnowOptions?: ResolvedDidYouKnowOptions;
  fetch: typeof fetch;
};

let window: Window;
let testWindow: TestWindow;
let originalFetch: typeof fetch;
let originalDocument: unknown;
let originalWindow: unknown;

const contentIndexUrl = "https://user.github.io/repo/static/contentIndex.json";

const baseData = (): GraphData => ({
  index: { slug: "index", title: "Home", links: ["base-page"] },
  "notes/alpha": { slug: "notes/alpha", title: "Alpha", links: [] },
  "notes/beta": { slug: "notes/beta", title: "Beta", links: [] },
});

const facts = [
  { id: "f1", text: "See [[Notes/Alpha]] and [[Notes/Beta#Section]]." },
  { id: "f2", text: "Also [[Notes/Alpha]]." },
];

const indexEntry = (data: GraphData): GraphEntry => {
  const entry = data.index;
  if (entry === undefined) throw new Error("missing index entry");
  return entry;
};

const jsonResponse = (body: unknown): Response =>
  new Response(JSON.stringify(body), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });

const stubFetch = (
  data: GraphData,
  factsBody: unknown,
  options: { failFacts?: boolean } = {},
): typeof fetch =>
  (async (input: RequestInfo | URL) => {
    const url = String(input);
    if (url.endsWith("/static/contentIndex.json")) return jsonResponse(data);
    if (url.endsWith("/static/facts.json")) {
      if (options.failFacts) return new Response("boom", { status: 500 });
      return jsonResponse(factsBody);
    }
    throw new Error(`unexpected URL: ${url}`);
  }) as unknown as typeof fetch;

const delegateGlobalFetch = (): void => {
  globalThis.fetch = ((input: RequestInfo | URL, init?: RequestInit) =>
    testWindow.fetch(input, init)) as unknown as typeof fetch;
};

beforeEach(() => {
  originalFetch = globalThis.fetch;
  originalDocument = globalThis.document;
  originalWindow = globalThis.window;

  window = new Window({ url: "https://user.github.io/repo/notes/foo" });
  testWindow = window as unknown as TestWindow;
  globalThis.window = window as unknown as typeof globalThis.window;
  globalThis.document = window.document as unknown as Document;
  window.document.body.dataset.slug = "notes/foo";
  delete testWindow.__didYouKnow;
  testWindow.__didYouKnowOptions = resolveDidYouKnowOptions({
    sources: ["facts.json"],
    factsPerDay: 2,
  });
});

afterEach(() => {
  window.close();
  globalThis.fetch = originalFetch;
  globalThis.document = originalDocument as Document;
  globalThis.window = originalWindow as typeof globalThis.window;
});

describe("installFetchInterceptor", () => {
  it("patches the contentIndex response with today's fact pages", async () => {
    testWindow.fetch = stubFetch(baseData(), facts) as unknown as TestWindow["fetch"];
    const state = getState();
    installFetchInterceptor(
      resolveDidYouKnowOptions({ sources: ["facts.json"], factsPerDay: 2 }),
      state,
    );
    // The browser's global fetch is window.fetch; keep the test honest about that.
    delegateGlobalFetch();

    const response = await testWindow.fetch(contentIndexUrl);
    const patched = (await response.json()) as unknown as GraphData;

    expect([...indexEntry(patched).links].sort()).toEqual([
      "base-page",
      "notes/alpha",
      "notes/beta",
    ]);
    expect(patched["notes/alpha"]?.links).toEqual([]);
  });

  it("leaves the index untouched when every fact source fails", async () => {
    testWindow.fetch = stubFetch(baseData(), facts, {
      failFacts: true,
    }) as unknown as TestWindow["fetch"];
    const state = getState();
    installFetchInterceptor(
      resolveDidYouKnowOptions({ sources: ["facts.json"], factsPerDay: 2 }),
      state,
    );
    delegateGlobalFetch();

    const response = await testWindow.fetch(contentIndexUrl);
    expect(response.ok).toBe(true);
    const data = (await response.json()) as unknown as GraphData;
    expect(indexEntry(data).links).toEqual(["base-page"]);
  });

  it("leaves an unexpected contentIndex shape untouched", async () => {
    testWindow.fetch = (async (input: RequestInfo | URL) => {
      const url = String(input);
      if (url.endsWith("/static/contentIndex.json")) return jsonResponse({ nope: true });
      if (url.endsWith("/static/facts.json")) return jsonResponse(facts);
      throw new Error(`unexpected URL: ${url}`);
    }) as unknown as TestWindow["fetch"];
    const state = getState();
    installFetchInterceptor(
      resolveDidYouKnowOptions({ sources: ["facts.json"], factsPerDay: 2 }),
      state,
    );
    delegateGlobalFetch();

    const response = await testWindow.fetch(contentIndexUrl);
    const data = (await response.json()) as unknown;
    expect(data).toEqual({ nope: true });
  });
});
