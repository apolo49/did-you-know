import { describe, expect, it } from "bun:test";
import { resolveRelative } from "@quartz-community/utils";
import { createSlugResolver, normaliseSlug, relativeUrl, resolvedSlugs } from "../src/slugs";
import { assertFullSlug } from "./helpers";

describe("normaliseSlug", () => {
  it("slugifies path segments the way Quartz does", () => {
    expect(normaliseSlug("Places/Example Temple")).toBe("places/example-temple");
    expect(normaliseSlug("UPPER Case")).toBe("upper-case");
    expect(normaliseSlug("Notes/Example: A Title")).toBe("notes/example-a-title");
  });

  it("strips extensions, leading ./. and leading/trailing slashes", () => {
    expect(normaliseSlug("./Notes/Example.md")).toBe("notes/example");
    expect(normaliseSlug("Notes/Example.HTML")).toBe("notes/example");
    expect(normaliseSlug("/notes/foo/")).toBe("notes/foo");
  });

  it("maps a trailing _index to index", () => {
    expect(normaliseSlug("folder/_index")).toBe("folder/index");
  });

  it("maps a trailing duplicate segment to a folder index", () => {
    expect(normaliseSlug("foo/foo")).toBe("foo/index");
    expect(normaliseSlug("folder/foo/foo")).toBe("folder/foo/index");
  });

  it("keeps folder/index distinct from folder", () => {
    expect(normaliseSlug("folder/index")).toBe("folder/index");
  });

  it("keeps non-ASCII letters intact", () => {
    expect(normaliseSlug("Notes/Café")).toBe("notes/café");
  });

  it("is idempotent", () => {
    for (const value of ["Notes/Example Temple", "folder/index", "a/b"]) {
      expect(normaliseSlug(normaliseSlug(value))).toBe(normaliseSlug(value));
    }
  });
});

describe("relativeUrl matches Quartz resolveRelative", () => {
  const pairs: Array<[string, string]> = [
    ["index", "notes/foo"],
    ["notes/foo", "index"],
    ["notes/foo", "notes/bar"],
    ["a/b/c", "a/b/d"],
    ["folder/index", "folder/bar"],
    ["index", "index"],
    ["notes/foo", "folder/index"],
    ["notes/foo/bar/baz", "notes/other"],
  ];

  it("produces the same relative href", () => {
    for (const [current, target] of pairs) {
      expect(relativeUrl(current, target)).toBe(
        resolveRelative(assertFullSlug(current), assertFullSlug(target)),
      );
    }
  });

  it("never starts with a site-root slash", () => {
    for (const [current, target] of pairs) {
      expect(relativeUrl(current, target).startsWith("/")).toBe(false);
    }
  });
});

describe("static file URLs under a sub-path", () => {
  it("builds a relative static path from the page depth", async () => {
    const { staticRelativePath } = await import("../src/slugs");
    expect(staticRelativePath("index", "did-you-know.json")).toBe("./static/did-you-know.json");
    expect(staticRelativePath("notes/foo", "did-you-know.json")).toBe(
      "../static/did-you-know.json",
    );
    expect(staticRelativePath("a/b/c", "did-you-know.json")).toBe("../../static/did-you-know.json");
  });

  it("keeps the repo sub-path in absolute URLs", async () => {
    const { resolveStaticUrl, factsUrlForRequest, siteRootFromContentIndexUrl, slugFromUrl } =
      await import("../src/slugs");

    const base = "https://user.github.io/repo/notes/foo";
    expect(resolveStaticUrl("notes/foo", "did-you-know.json", base)).toBe(
      "https://user.github.io/repo/static/did-you-know.json",
    );
    expect(resolveStaticUrl("index", "did-you-know.json", "https://user.github.io/repo/")).toBe(
      "https://user.github.io/repo/static/did-you-know.json",
    );

    const contentIndex = "https://user.github.io/repo/static/contentIndex.json";
    expect(siteRootFromContentIndexUrl(contentIndex)).toBe("https://user.github.io/repo/");
    expect(factsUrlForRequest(contentIndex, "did-you-know.json", base)).toBe(
      "https://user.github.io/repo/static/did-you-know.json",
    );
    expect(slugFromUrl(base, "https://user.github.io/repo/")).toBe("notes/foo");
    expect(slugFromUrl("https://user.github.io/repo/", "https://user.github.io/repo/")).toBe(
      "index",
    );
  });

  it("falls back to index when the current URL is outside the site root", async () => {
    const { factsUrlForRequest } = await import("../src/slugs");
    const contentIndex = "https://user.github.io/repo/static/contentIndex.json";
    expect(
      factsUrlForRequest(contentIndex, "did-you-know.json", "https://example.com/elsewhere"),
    ).toBe("https://example.com/static/did-you-know.json");
  });
});

describe("createSlugResolver", () => {
  const data = {
    index: { slug: "index", title: "Home", links: [] as string[] },
    "notes/foo": { slug: "notes/foo", title: "Foo Page", links: [] as string[] },
    "notes/some-page": { slug: "notes/some-page", title: "", links: [] as string[] },
  };

  it("resolves implicit labels from the content index", () => {
    const resolver = createSlugResolver(data, "index");
    const segments = resolver.resolve("See [[Notes/Foo]] now.");
    expect(segments).toEqual([
      { kind: "text", value: "See " },
      {
        kind: "link",
        slug: "notes/foo",
        label: "Foo Page",
        href: "./notes/foo",
      },
      { kind: "text", value: " now." },
    ]);
  });

  it("keeps anchors on the href but not in the slug", () => {
    const resolver = createSlugResolver(data, "index");
    const [segment] = resolver.resolve("[[Notes/Foo#Top|Custom]]");
    expect(segment).toEqual({
      kind: "link",
      slug: "notes/foo",
      anchor: "Top",
      label: "Custom",
      href: "./notes/foo#Top",
    });
  });

  it("uses the last path segment as an implicit fallback when there is no title", () => {
    const resolver = createSlugResolver(data, "index");
    const [segment] = resolver.resolve("[[Notes/Some-Page]]");
    expect(segment).toEqual({
      kind: "link",
      slug: "notes/some-page",
      label: "Some Page",
      href: "./notes/some-page",
    });
  });

  it("renders unresolved targets as text and reports them", () => {
    const unresolved: string[] = [];
    const resolver = createSlugResolver(data, "index", (slug) => unresolved.push(slug));
    expect(resolver.resolve("Missing [[Nope/Nope]] here.")).toEqual([
      { kind: "text", value: "Missing " },
      { kind: "text", value: "Nope" },
      { kind: "text", value: " here." },
    ]);
    expect(unresolved).toEqual(["Nope/Nope"]);
  });

  it("uses an explicit label for unresolved targets", () => {
    const unresolved: string[] = [];
    const resolver = createSlugResolver(data, "index", (slug) => unresolved.push(slug));
    expect(resolver.resolve("[[Nope/Nope|Custom label]]")).toEqual([
      { kind: "text", value: "Custom label" },
    ]);
    expect(unresolved).toEqual(["Nope/Nope"]);
  });

  it("links to the index with a relative path from a nested page", () => {
    const resolver = createSlugResolver(data, "notes/foo");
    const [segment] = resolver.resolve("[[index]]");
    expect(segment).toEqual({
      kind: "link",
      slug: "index",
      label: "Home",
      href: "../",
    });
  });

  it("normalises link targets and .md suffixes", () => {
    const resolver = createSlugResolver(data, "index");
    const [segment] = resolver.resolve("[[./notes/foo.md]]");
    expect(segment).toEqual({
      kind: "link",
      slug: "notes/foo",
      label: "Foo Page",
      href: "./notes/foo",
    });
  });

  it("returns resolved page keys without anchors", () => {
    const resolver = createSlugResolver(data, "index");
    expect(resolvedSlugs(resolver, "[[Notes/Foo#Top|Foo]] and [[Missing/X]]")).toEqual([
      "notes/foo",
    ]);
  });
});

describe("createSlugResolver page-name and filename fallbacks", () => {
  const folderData = {
    index: { slug: "index", title: "Home", links: [] as string[] },
    "characters/atiri": { slug: "characters/atiri", title: "Atiri", links: [] as string[] },
    "places/mount-aemi": { slug: "places/mount-aemi", title: "Mount Aemi", links: [] as string[] },
  };

  it("resolves a bare page name to its slugged key in a subfolder", () => {
    const resolver = createSlugResolver(folderData, "index");
    const [segment] = resolver.resolve("[[Atiri]]");

    expect(segment).toEqual({
      kind: "link",
      slug: "characters/atiri",
      label: "Atiri",
      href: "./characters/atiri",
    });
  });

  it("resolves a filename when its display title differs from the slug", () => {
    const data = {
      index: { slug: "index", title: "Home", links: [] as string[] },
      "characters/atimo": { slug: "characters/atimo", title: "Atiri", links: [] as string[] },
    };
    const resolver = createSlugResolver(data, "index");
    const [segment] = resolver.resolve("[[atimo]]");

    expect(segment).toEqual({
      kind: "link",
      slug: "characters/atimo",
      label: "Atiri",
      href: "./characters/atimo",
    });
  });

  it("resolves apostrophe titles through the same normalisation", () => {
    const data = {
      index: { slug: "index", title: "Home", links: [] as string[] },
      "books/ellowen's-book": {
        slug: "books/ellowen's-book",
        title: "Ellowen's Book",
        links: [] as string[],
      },
    };
    const resolver = createSlugResolver(data, "index");
    const [segment] = resolver.resolve("[[Ellowen's Book]]");

    expect(segment).toMatchObject({ kind: "link", slug: "books/ellowen's-book" });
  });

  it("resolves a folder-scoped name to the page in that folder", () => {
    const data = {
      index: { slug: "index", title: "Home", links: [] as string[] },
      "characters/atiri": { slug: "characters/atiri", title: "Atiri", links: [] as string[] },
    };
    const resolver = createSlugResolver(data, "index");
    const [segment] = resolver.resolve("[[Characters/Atiri]]");

    expect(segment).toEqual({
      kind: "link",
      slug: "characters/atiri",
      label: "Atiri",
      href: "./characters/atiri",
    });
  });

  it("does not resolve a permalink key from its display title at runtime", () => {
    const data = {
      index: { slug: "index", title: "Home", links: [] as string[] },
      "custom-slug": {
        slug: "custom-slug",
        title: "",
        links: [] as string[],
        filePath: "characters/Atiri.md",
      },
    };
    const resolver = createSlugResolver(data, "index");
    const [segment] = resolver.resolve("[[Atiri]]");

    expect(segment).toEqual({ kind: "text", value: "Atiri" });
  });

  it("falls back to the root page when a bare basename is ambiguous", () => {
    const data = {
      index: { slug: "index", title: "Home", links: [] as string[] },
      atiri: { slug: "atiri", title: "Root Atiri", links: [] as string[] },
      "characters/atiri": { slug: "characters/atiri", title: "Atiri", links: [] as string[] },
    };
    const resolver = createSlugResolver(data, "index");
    const [segment] = resolver.resolve("[[Atiri]]");

    expect(segment).toMatchObject({ kind: "link", slug: "atiri", label: "Root Atiri" });
  });

  it("resolves a partial path and .md suffix", () => {
    const data = {
      index: { slug: "index", title: "Home", links: [] as string[] },
      "characters/places/atiri": {
        slug: "characters/places/atiri",
        title: "Deep Atiri",
        links: [] as string[],
      },
    };
    const resolver = createSlugResolver(data, "index");
    const [segment] = resolver.resolve("[[Places/Atiri.md]]");

    expect(segment).toEqual({
      kind: "link",
      slug: "characters/places/atiri",
      label: "Deep Atiri",
      href: "./characters/places/atiri",
    });
  });

  it("leaves ambiguous bare names unresolved instead of guessing", () => {
    const data = {
      index: { slug: "index", title: "Home", links: [] as string[] },
      "a/atiri": { slug: "a/atiri", title: "Alpha", links: [] as string[] },
      "b/atiri": { slug: "b/atiri", title: "Beta", links: [] as string[] },
    };
    const unresolved: string[] = [];
    const resolver = createSlugResolver(data, "index", (slug) => unresolved.push(slug));
    const segments = resolver.resolve("[[Atiri]]");

    expect(segments).toEqual([{ kind: "text", value: "Atiri" }]);
    expect(unresolved).toEqual(["Atiri"]);
    expect(resolvedSlugs(resolver, "[[Atiri]]")).toEqual([]);
  });

  it("includes filename-resolved pages in graph edges", () => {
    const resolver = createSlugResolver(folderData, "index");
    expect(resolvedSlugs(resolver, "[[Atiri]] and [[Mount Aemi]]")).toEqual([
      "characters/atiri",
      "places/mount-aemi",
    ]);
  });
});
