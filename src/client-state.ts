import { slugFromUrl, siteRootFromContentIndexUrl } from "./slugs";
import type { Selection } from "./selection";
import type { GraphData, PreparedFact, ResolvedDidYouKnowOptions } from "./types";
import { defaultDidYouKnowOptions } from "./types";

export interface ClientState {
  /** Cached facts + today's selection; shared by the graph patch and the renderer. */
  selection: Promise<Selection> | null;
  /** The patched content-index object (same object the graph consumes). */
  patchedData: GraphData | null;
  /** Original links per entry, so repeated patches replace instead of accumulate. */
  baseLinks: WeakMap<object, readonly string[]>;
  /** Unresolved slugs already warned about, per page load. */
  warnedSlugs: Set<string>;
  /** Deck memo per (cycle, N, salt) for this page load. */
  deckCache: Map<string, readonly PreparedFact[]>;
  /** False when every fact source failed. */
  factsOk: boolean;
  interceptorInstalled: boolean;
  /** Promises already given a .then(patch) reaction, to avoid chaining forever. */
  patchedPromises: WeakSet<object>;
  /** Whether the nav listener is currently bound. */
  bound: boolean;
  onNav: (() => void) | null;
  onPrenav: (() => void) | null;
}

declare global {
  interface Window {
    __didYouKnow?: ClientState;
    __didYouKnowOptions?: ResolvedDidYouKnowOptions;
    /** Set by Quartz's renderPage to the absolute static/ directory URL. */
    quartzStaticUrl?: string;
    /** Present in Quartz builds that expose the index promise on window. */
    fetchData?: Promise<unknown>;
  }
}

export function getState(): ClientState {
  const existing = window.__didYouKnow;
  if (existing !== undefined) return existing;

  const created: ClientState = {
    selection: null,
    patchedData: null,
    baseLinks: new WeakMap(),
    warnedSlugs: new Set(),
    deckCache: new Map(),
    factsOk: false,
    interceptorInstalled: false,
    patchedPromises: new WeakSet(),
    bound: false,
    onNav: null,
    onPrenav: null,
  };
  window.__didYouKnow = created;
  return created;
}

export function getOptions(): ResolvedDidYouKnowOptions {
  const options = window.__didYouKnowOptions;
  if (options === undefined) {
    console.warn("[did-you-know] Embedded options missing; using defaults.");
    return defaultDidYouKnowOptions;
  }
  return options;
}

/** Current page slug from Quartz's body[data-slug], with a URL fallback. */
export function currentPageSlug(): string {
  const fromBody = document.body?.dataset.slug;
  if (typeof fromBody === "string" && fromBody.length > 0) return fromBody;

  // The very early bootstrap may run before <body> exists. Quartz exposes the
  // absolute static/ URL; its directory is the site root, which is enough to
  // derive the page depth for locating static fact files.
  if (typeof window.quartzStaticUrl === "string" && window.quartzStaticUrl.length > 0) {
    const siteRoot = siteRootFromContentIndexUrl(`${window.quartzStaticUrl}contentIndex.json`);
    const slug = slugFromUrl(window.location.href, siteRoot);
    if (slug.length > 0) return slug;
  }
  return "";
}
