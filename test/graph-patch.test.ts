import { describe, expect, it } from "bun:test";
import { INDEX_SLUG, isGraphData, patchContentIndex } from "../src/graph-patch";
import { resolveDidYouKnowOptions } from "../src/types";
import { selectFacts } from "../src/selection";
import type { Selection } from "../src/selection";
import type { GraphData, GraphEntry } from "../src/types";

const entry = (title: string, links: string[] = []): GraphEntry => ({
  slug: title,
  title,
  links,
});

const indexEntry = (data: GraphData): GraphEntry => {
  const entry = data.index;
  if (entry === undefined) throw new Error("missing index entry");
  return entry;
};

const fixture = (): GraphData => ({
  index: entry("Home", ["index-base-a", "index-base-b"]),
  "notes/alpha": entry("Alpha"),
  "notes/beta": entry("Beta"),
  "notes/gamma": entry("Gamma"),
});

const selectionFor = (texts: readonly string[]): Selection =>
  selectFacts({
    facts: texts.map((text, index) => ({ id: `f${index}`, text })),
    now: new Date("2026-12-18T12:00:00.000Z"),
    factsPerDay: texts.length,
  });

const sorted = (links: readonly string[]): string[] => [...links].sort();

describe("isGraphData", () => {
  it("accepts a valid index and rejects malformed entries", () => {
    expect(isGraphData(fixture())).toBe(true);
    expect(isGraphData(null)).toBe(false);
    expect(isGraphData([])).toBe(false);
    expect(isGraphData({ index: { slug: "index", title: "x" } })).toBe(false);
  });
});

describe("patchContentIndex", () => {
  it("adds fact pages to the index links without touching other entries", () => {
    const data = fixture();
    const selection = selectionFor([
      "See [[Notes/Alpha]] and [[Notes/Beta#Section]].",
      "Also [[Notes/Gamma]].",
    ]);
    const baseLinks = new WeakMap<object, readonly string[]>();

    const patched = patchContentIndex(data, selection, resolveDidYouKnowOptions({}), baseLinks);

    expect(patched).toBe(data);
    expect(sorted(indexEntry(patched).links)).toEqual([
      "index-base-a",
      "index-base-b",
      "notes/alpha",
      "notes/beta",
      "notes/gamma",
    ]);
    expect(patched["notes/alpha"]?.links).toEqual([]);
    expect(patched["notes/beta"]?.links).toEqual([]);
    expect(patched["notes/gamma"]?.links).toEqual([]);
  });

  it("resolves bare page names in subfolders and adds them as edges", () => {
    const data: GraphData = {
      index: entry("Home", ["index-base"]),
      "characters/atiri": entry("Atiri"),
      "places/mount-aemi": entry("Mount Aemi"),
    };
    const selection = selectionFor(["See [[Atiri]] and [[Mount Aemi]]."]);

    const patched = patchContentIndex(
      data,
      selection,
      resolveDidYouKnowOptions({}),
      new WeakMap<object, readonly string[]>(),
    );

    expect(sorted(indexEntry(patched).links)).toEqual([
      "characters/atiri",
      "index-base",
      "places/mount-aemi",
    ]);
  });

  it("resolves filenames and partial paths with .md and adds them as edges", () => {
    const data: GraphData = {
      index: entry("Home", []),
      "characters/atimo": { slug: "characters/atimo", title: "Atiri", links: [] },
      "characters/places/atiri": {
        slug: "characters/places/atiri",
        title: "Deep Atiri",
        links: [],
      },
    };
    const selection = selectionFor(["The hero is [[atimo]] and [[Places/Atiri.md]]."]);

    const patched = patchContentIndex(
      data,
      selection,
      resolveDidYouKnowOptions({}),
      new WeakMap<object, readonly string[]>(),
    );

    expect(sorted(indexEntry(patched).links)).toEqual([
      "characters/atimo",
      "characters/places/atiri",
    ]);
  });

  it("strips anchors, skips ghosts and never adds a self-link", () => {
    const data = fixture();
    const selection = selectionFor([
      "[[Notes/Alpha#Section]] and [[Missing/Page]].",
      "[[index]] and [[Notes/Beta]].",
    ]);
    const patched = patchContentIndex(
      data,
      selection,
      resolveDidYouKnowOptions({}),
      new WeakMap<object, readonly string[]>(),
    );

    expect(sorted(indexEntry(patched).links)).toEqual([
      "index-base-a",
      "index-base-b",
      "notes/alpha",
      "notes/beta",
    ]);
    expect(indexEntry(patched).links).not.toContain("notes/alpha#Section");
    expect(indexEntry(patched).links).not.toContain("Missing/Page");
    expect(indexEntry(patched).links).not.toContain(INDEX_SLUG);
  });

  it("is idempotent when run twice with the same base links", () => {
    const data = fixture();
    const selection = selectionFor(["A [[Notes/Alpha]] and [[Notes/Beta]].", "B [[Notes/Gamma]]."]);
    const baseLinks = new WeakMap<object, readonly string[]>();
    const options = resolveDidYouKnowOptions({});

    const once = patchContentIndex(data, selection, options, baseLinks);
    const snapshot = structuredClone(once);
    patchContentIndex(once, selection, options, baseLinks);

    expect(once).toEqual(snapshot);
    expect(sorted(indexEntry(once).links)).toEqual([
      "index-base-a",
      "index-base-b",
      "notes/alpha",
      "notes/beta",
      "notes/gamma",
    ]);
  });

  it("replaces synthetic links instead of accumulating", () => {
    const data = fixture();
    const selection = selectionFor(["A [[Notes/Alpha]]."]);
    const baseLinks = new WeakMap<object, readonly string[]>();
    const options = resolveDidYouKnowOptions({});

    const patched = patchContentIndex(data, selection, options, baseLinks);
    indexEntry(patched).links.push("stale");
    patchContentIndex(patched, selection, options, baseLinks);

    expect(indexEntry(patched).links).not.toContain("stale");
    expect(sorted(indexEntry(patched).links)).toEqual([
      "index-base-a",
      "index-base-b",
      "notes/alpha",
    ]);
  });

  it("leaves the data untouched when the index entry is missing", () => {
    const data: GraphData = { "notes/alpha": entry("Alpha") };
    const selection = selectionFor(["[[Notes/Alpha]]"]);
    const result = patchContentIndex(
      data,
      selection,
      resolveDidYouKnowOptions({}),
      new WeakMap<object, readonly string[]>(),
    );

    expect(result).toBe(data);
    expect(result["notes/alpha"]?.links).toEqual([]);
  });

  it("leaves the data untouched when the index has no links array", () => {
    const data = fixture();
    const broken = { ...data, index: { ...data.index, links: "nope" } } as unknown as GraphData;
    const result = patchContentIndex(
      broken,
      selectionFor(["[[Notes/Alpha]]"]),
      resolveDidYouKnowOptions({}),
      new WeakMap<object, readonly string[]>(),
    );

    expect(result).toBe(broken);
    expect(indexEntry(result).links).toEqual("nope" as unknown as string[]);
  });

  it("links pages cited within the same fact when linkFactsTogether is enabled", () => {
    const data: GraphData = {
      index: entry("Home", ["base"]),
      "notes/alpha": entry("Alpha"),
      "notes/beta": entry("Beta"),
      "notes/gamma": entry("Gamma"),
    };
    const selection = selectionFor(["A [[Notes/Alpha]] and [[Notes/Beta]].", "B [[Notes/Gamma]]."]);
    const options = resolveDidYouKnowOptions({ linkFactsTogether: true });

    const patched = patchContentIndex(
      data,
      selection,
      options,
      new WeakMap<object, readonly string[]>(),
    );

    expect(sorted(patched["notes/alpha"]?.links ?? [])).toEqual(["notes/beta"]);
    expect(sorted(patched["notes/beta"]?.links ?? [])).toEqual(["notes/alpha"]);
    expect(patched["notes/gamma"]?.links).toEqual([]);
    expect(sorted(indexEntry(patched).links)).toEqual([
      "base",
      "notes/alpha",
      "notes/beta",
      "notes/gamma",
    ]);
  });

  it("does not cluster fact pages when linkFactsTogether is disabled", () => {
    const data: GraphData = {
      index: entry("Home"),
      "notes/alpha": entry("Alpha"),
      "notes/beta": entry("Beta"),
    };
    const selection = selectionFor(["[[Notes/Alpha]] and [[Notes/Beta]]."]);
    const patched = patchContentIndex(
      data,
      selection,
      resolveDidYouKnowOptions({ linkFactsTogether: false }),
      new WeakMap<object, readonly string[]>(),
    );

    expect(patched["notes/alpha"]?.links).toEqual([]);
    expect(patched["notes/beta"]?.links).toEqual([]);
  });

  it("is idempotent with clustering enabled", () => {
    const data: GraphData = {
      index: entry("Home"),
      "notes/alpha": entry("Alpha"),
      "notes/beta": entry("Beta"),
    };
    const selection = selectionFor(["[[Notes/Alpha]] and [[Notes/Beta]]."]);
    const options = resolveDidYouKnowOptions({ linkFactsTogether: true });
    const baseLinks = new WeakMap<object, readonly string[]>();

    const once = patchContentIndex(data, selection, options, baseLinks);
    const snapshot = structuredClone(once);
    patchContentIndex(once, selection, options, baseLinks);

    expect(once).toEqual(snapshot);
    expect(sorted(once["notes/alpha"]?.links ?? [])).toEqual(["notes/beta"]);
  });
});
