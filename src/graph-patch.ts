import { createSlugResolver, resolvedSlugs } from "./slugs";
import { isRecord } from "./validate";
import type { Selection } from "./selection";
import type { GraphData, GraphEntry, ResolvedDidYouKnowOptions } from "./types";

/**
 * Original links per content-index entry, recorded once.
 *
 * A WeakMap (not a property on the data) lets repeated patches — SPA
 * navigations, a double script execution — rebuild links from the original base
 * instead of appending synthetic edges forever.
 */
export type BaseLinks = WeakMap<object, readonly string[]>;

export const INDEX_SLUG = "index";

function isGraphEntry(value: unknown): value is GraphEntry {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  if (!isRecord(value)) return false;
  const { slug, title, links } = value;
  return (
    typeof slug === "string" &&
    typeof title === "string" &&
    Array.isArray(links) &&
    links.every((link) => typeof link === "string")
  );
}

/** Type guard for the (untrusted at runtime) content index JSON. */
export function isGraphData(value: unknown): value is GraphData {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  return Object.values(value).every((entry) => isGraphEntry(entry));
}

function uniqueInOrder(values: readonly string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const value of values) {
    if (!seen.has(value)) {
      seen.add(value);
      result.push(value);
    }
  }
  return result;
}

/**
 * Add today's fact pages (and optionally fact-internal clusters) to the content
 * index's `index` entry, mutating and returning the same object.
 *
 * Safety properties:
 * - only links to real content-index keys are added (the resolver resolves against it);
 * - no self-link on the index entry;
 * - original links are captured once in `baseLinks` and rebuilt each run, so the
 *   patch is idempotent;
 * - anything unexpected leaves the data untouched and warns; it never throws.
 */
export function patchContentIndex(
  data: GraphData,
  selection: Selection,
  options: ResolvedDidYouKnowOptions,
  baseLinks: BaseLinks,
): GraphData {
  try {
    const indexEntry = data[INDEX_SLUG];
    if (indexEntry === undefined) {
      console.warn(
        `[did-you-know] No "${INDEX_SLUG}" entry in the content index; leaving graph links unchanged`,
      );
      return data;
    }
    if (!Array.isArray(indexEntry.links)) {
      console.warn("[did-you-know] Index entry has no links array; leaving graph links unchanged");
      return data;
    }

    const resolver = createSlugResolver(data, INDEX_SLUG);
    const factSlugs = new Set<string>();
    const peersByFact: string[][] = [];

    for (const fact of selection.facts) {
      // `#anchors` are stripped by the resolver: edges are page-to-page.
      const slugs = [...new Set(resolvedSlugs(resolver, fact.text))].filter(
        (slug) => slug !== INDEX_SLUG,
      );
      peersByFact.push(slugs);
      for (const slug of slugs) factSlugs.add(slug);
    }

    const touched = new Set<GraphEntry>([indexEntry]);
    if (options.linkFactsTogether) {
      for (const slugs of peersByFact) {
        for (const slug of slugs) {
          const entry = data[slug];
          if (entry !== undefined) touched.add(entry);
        }
      }
    }

    // Record original links before any replacement.
    for (const entry of touched) {
      if (!baseLinks.has(entry)) baseLinks.set(entry, entry.links);
    }

    const synthetic = new Map<GraphEntry, Set<string>>();
    for (const entry of touched) synthetic.set(entry, new Set<string>());
    for (const slug of factSlugs) synthetic.get(indexEntry)?.add(slug);

    if (options.linkFactsTogether) {
      for (const slugs of peersByFact) {
        const unique = [...new Set(slugs)];
        for (const sourceSlug of unique) {
          const sourceEntry = data[sourceSlug];
          if (sourceEntry === undefined) continue;
          const target = synthetic.get(sourceEntry);
          if (target === undefined) continue;
          for (const targetSlug of unique) {
            if (targetSlug !== sourceSlug) target.add(targetSlug);
          }
        }
      }
    }

    // Build all replacements first so a failure cannot leave half-patched links.
    const replacements = new Map<GraphEntry, string[]>();
    for (const entry of touched) {
      const base = baseLinks.get(entry) ?? [];
      replacements.set(entry, uniqueInOrder([...base, ...(synthetic.get(entry) ?? [])]));
    }

    for (const [entry, links] of replacements) entry.links = links;
    return data;
  } catch (error) {
    console.warn(
      `[did-you-know] Failed to patch the content index: ${error instanceof Error ? error.message : String(error)}`,
    );
    return data;
  }
}
