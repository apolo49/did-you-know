export { DidYouKnow, DidYouKnowComponentOptions } from './components/index.js';
import { DidYouKnowOptions, PreparedFact, GraphData, ResolvedDidYouKnowOptions } from './types.js';
export { Fact, GraphEntry, defaultDidYouKnowOptions, resolveDidYouKnowOptions } from './types.js';
export { PageGenerator, PageMatcher, QuartzComponent, QuartzComponentConstructor, QuartzComponentProps, QuartzEmitterPlugin, QuartzFilterPlugin, QuartzPageTypePlugin, QuartzPageTypePluginInstance, QuartzTransformerPlugin, StringResource, VirtualPage } from '@quartz-community/types';

/**
 * Quartz entry point for component-only plugins.
 *
 * Quartz merges the manifest defaults with the plugin's config `options` and
 * calls this with the result. Store the resolved options so the component can
 * use them even when it is constructed without arguments. Without this hook,
 * component-only plugin options can be dropped before the component runs.
 */
declare function init(options?: Partial<DidYouKnowOptions>): void;

interface SelectionInput {
    /** Validated facts (hidden/`from` may still be present; they are filtered here). */
    readonly facts: readonly PreparedFact[];
    /** "Today" — a Date or epoch milliseconds. The day is always computed in UTC. */
    readonly now: Date | number;
    /** Number of facts per day (validated by the plugin; > 0). */
    readonly factsPerDay: number;
    /** Optional string salt mixed into the deck seed. */
    readonly seedSalt?: string;
    /** False when every fact source failed to load; the graph patch must then skip. */
    readonly sourcesLoaded?: boolean;
    /** Optional per-page-lifetime memo keyed by (cycle, N, salt). */
    readonly deckCache?: Map<string, readonly PreparedFact[]>;
}
interface Selection {
    readonly day: number;
    readonly facts: readonly PreparedFact[];
    readonly eligibleCount: number;
    readonly perDay: number;
    readonly cycle: number;
    readonly slot: number;
    readonly daysPerCycle: number;
    readonly deck: readonly PreparedFact[];
    readonly sourcesLoaded: boolean;
}
/**
 * UTC day number for a timestamp: whole days since the epoch, never local time.
 *
 * Using `Math.floor(epochMs / 86_400_000)` (instead of `getDate`/`getDay`) is what
 * makes visitors in different time zones see the same facts at the same instant.
 */
declare function dayNumber(now: Date | number): number;
/**
 * Parse a UTC calendar date (`YYYY-MM-DD`) into a day number.
 *
 * Returns undefined for malformed or impossible dates (e.g. 2026-02-30) so callers
 * can reject bad data instead of silently shifting the day.
 */
declare function parseUtcDay(value: string): number | undefined;
/** FNV-1a 32-bit string hash. Cheap, stable, and independent of locale. */
declare function hashString32(value: string): number;
/**
 * Mix the cycle number into the salt hash to make each cycle's deck independent.
 *
 * The cycle is combined with `Math.imul` and folded twice so that cycle 0 and
 * cycle 1 (or any neighbouring cycles) do not produce correlated seeds. Never
 * seed with `cycle * constant`: small multiples of a constant collide badly.
 */
declare function mixSeed(cycle: number, salt: string): number;
/** mulberry32: small, fast, well-distributed 32-bit PRNG (https://github.com/mikolalysenko/mulberry32). */
declare function mulberry32(seed: number): () => number;
/** Fisher-Yates shuffle (new array; input is not mutated). */
declare function shuffle<T>(items: readonly T[], random: () => number): T[];
/** Locale-independent id order: plain string comparison, no `localeCompare`. */
declare function sortFactsById(facts: readonly PreparedFact[]): PreparedFact[];
/**
 * Build (or memoise) the deck for a cycle.
 *
 * `sortedFacts` must already be sorted by id (`sortFactsById`), because the cache
 * key does not include the contents. The client passes a fixed fact list per page
 * load, so this holds; pure callers that reuse a cache must do the same.
 */
declare function buildDeck(sortedFacts: readonly PreparedFact[], cycle: number, salt: string, cache: Map<string, readonly PreparedFact[]>): readonly PreparedFact[];
/**
 * Select today's facts with a deterministic shuffled deck.
 *
 * The sorted eligible facts are shuffled once per (cycle, N, salt). A day shows a
 * non-overlapping slice of that deck. When N is not a multiple of perDay, the
 * trailing `N % perDay` facts are skipped in that cycle and re-enter the deck in
 * the next cycle.
 */
declare function selectFacts(input: SelectionInput): Selection;

interface TextSegment {
    kind: "text";
    value: string;
}
interface LinkSegment {
    kind: "link";
    /** Page target without any `#anchor`. */
    slug: string;
    /** Fragment kept on the rendered href, removed when building graph edges. */
    anchor?: string;
    /** Explicit label after the `|`, omitted when the author used `[[slug]]`. */
    label?: string;
}
type MarkupSegment = TextSegment | LinkSegment;
/**
 * Parse the subset of Wikilink markup this plugin supports:
 *
 * - `[[slug]]`
 * - `[[slug|label]]`
 * - `[[slug#heading]]`
 * - `[[slug#heading|label]]`
 *
 * An unclosed `[[` (no closing `]]`) is plain text, as is an empty target
 * (`[[]]`, `[[#heading]]`). Parsing never resolves targets or builds DOM; the
 * renderer and graph patch do that against the content index.
 */
declare function parseWikilinks(text: string): readonly MarkupSegment[];

/**
 * Normalise a wikilink target to the same form Quartz uses for content slugs.
 *
 * Slugifies each segment with Quartz's `slugifyPath` (lower-case, spaces to
 * hyphens, the same punctuation handling), strips `.md`/`.html`, and mirrors
 * `slugifyFilePath`'s two special cases: a final `_index` segment becomes
 * `index`, and a trailing duplicate segment denotes a folder index (`foo/foo`
 * → `foo/index`). Leading/trailing slashes and a leading `./` are ignored.
 * `folder/index` intentionally stays `folder/index` so it matches the folder's
 * index entry rather than being collapsed to `folder`.
 */
declare function normaliseSlug(input: string): string;
/** Relative path from a page to the site root, Quartz-style ("." for index). */
declare function pathToRoot(slug: string): string;
/**
 * Simplify a slug the way Quartz does for hrefs: a home page or folder index
 * becomes a trailing-slash path ("index" → "/", "folder/index" → "folder/"),
 * otherwise only the leading slash is removed (Quartz preserves trailing slashes).
 */
declare function simplifySlug(slug: string): string;
/**
 * Build a link href relative to the current page (never an absolute "/..." path),
 * so GitHub Pages sub-path deployments work. Mirrors Quartz's `resolveRelative`.
 */
declare function relativeUrl(currentSlug: string, targetSlug: string): string;
/**
 * Resolve wikilink text against the content index using Quartz's own link
 * matcher.
 *
 * `transformLink` from @quartz-community/utils is the same utility crawl-links
 * uses. With strategy "shortest" it applies Quartz's filename/path resolution
 * (unique basename, folder/index, path suffix) and returns the href relative to
 * the current page. The content index is keyed by slug, so build an href -> key
 * map once per resolver.
 *
 * This intentionally does not use display titles, aliases, or permalinks: those
 * are not part of the runtime content index (aliases/permalinks are build-time
 * concepts), and fact links are filenames/partial paths. Ambiguous targets fall
 * back to a literal href in transformLink; if that href is not a content-index
 * key, the target remains unresolved.
 *
 * Unresolved targets become text segments (the caller renders them without a link)
 * and report the raw slug through `onUnresolved` so the client can warn once per
 * page load. Link targets with `#anchors` keep the anchor on the href but the
 * returned slug is the page key (edges are page-to-page).
 */
interface ResolvedTextSegment {
    kind: "text";
    value: string;
}
interface ResolvedLinkSegment {
    kind: "link";
    /** Actual content-index key (normalized to match). */
    slug: string;
    anchor?: string;
    label: string;
    href: string;
}
type ResolvedSegment = ResolvedTextSegment | ResolvedLinkSegment;
interface SlugResolver {
    resolve(text: string): readonly ResolvedSegment[];
}
declare function createSlugResolver(data: GraphData, currentSlug: string, onUnresolved?: (slug: string) => void): SlugResolver;
/** Resolved page keys (without anchors) for `text`; used for graph edges. */
declare function resolvedSlugs(resolver: SlugResolver, text: string): string[];
/** Relative URL of a static file from a page, resolved against the site root. */
declare function staticRelativePath(currentSlug: string, file: string): string;
/** Absolute URL for a static file, derived from the current page depth. */
declare function resolveStaticUrl(currentSlug: string, file: string, baseUrl: string | URL): string;
/**
 * The site root (origin + path with a trailing slash) from the URL Quartz uses
 * for contentIndex.json, e.g. .../repo/static/contentIndex.json -> .../repo/.
 */
declare function siteRootFromContentIndexUrl(contentIndexUrl: string | URL): string;
/**
 * Best-effort slug for the current URL, given the site root. Used by the very
 * early bootstrap, before <body> exists and thus before body[data-slug] can be
 * read. Only the depth matters for locating static files; the authoritative
 * slug (body[data-slug]) is used everywhere else.
 */
declare function slugFromUrl(currentUrl: string | URL, siteRootUrl: string | URL): string;
/** Facts URL for a contentIndex fetch, derived from the page depth and site root. */
declare function factsUrlForRequest(contentIndexUrl: string | URL, source: string, currentUrl: string | URL): string;

interface FactParseResult {
    readonly facts: readonly PreparedFact[];
    /** False when the file root is not an array (an empty-but-valid array is true). */
    readonly ok: boolean;
}
interface FactFileEntry {
    readonly source: string;
    readonly facts: readonly PreparedFact[];
}
declare function isRecord(value: unknown): value is Record<string, unknown>;
/**
 * Validate one parsed JSON document (unknown, per the I/O boundary) into facts.
 *
 * Invalid entries are skipped with a warning naming the index/id; they never
 * throw. Duplicate ids keep the first occurrence in the array order. The root
 * must be an array, otherwise the whole file is rejected (ok: false).
 */
declare function parseFactFile(raw: unknown, source: string): FactParseResult;
/**
 * Merge per-file facts in deterministic order (source order, then array order)
 * and keep the first fact for each id, warning about later duplicates.
 */
declare function mergeFactFiles(entries: readonly FactFileEntry[]): readonly PreparedFact[];

/**
 * Original links per content-index entry, recorded once.
 *
 * A WeakMap (not a property on the data) lets repeated patches — SPA
 * navigations, a double script execution — rebuild links from the original base
 * instead of appending synthetic edges forever.
 */
type BaseLinks = WeakMap<object, readonly string[]>;
declare const INDEX_SLUG = "index";
/** Type guard for the (untrusted at runtime) content index JSON. */
declare function isGraphData(value: unknown): value is GraphData;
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
declare function patchContentIndex(data: GraphData, selection: Selection, options: ResolvedDidYouKnowOptions, baseLinks: BaseLinks): GraphData;

interface FactLoadResult {
    readonly facts: readonly PreparedFact[];
    /** False only when no source could be read/parsed at all. */
    readonly ok: boolean;
}
type FactsUrlResolver = (source: string) => string | URL;
/** A source must be a single file name; paths would allow escaping static/. */
declare function isValidSourceName(source: string): boolean;
/**
 * Fetch all fact files in parallel and merge them. One failing file is warned
 * about and skipped; the others still load. `ok` is false only if every source
 * failed, which tells the graph patch to leave the content index untouched.
 *
 * A source whose URL cannot be constructed is skipped silently: there is no
 * useful request to make, and warning on every SPA navigation would be noise.
 */
declare function loadFacts(sources: readonly string[], urlForSource: FactsUrlResolver, fetchImpl?: typeof fetch): Promise<FactLoadResult>;

export { type BaseLinks, DidYouKnowOptions, type FactFileEntry, type FactLoadResult, type FactParseResult, type FactsUrlResolver, GraphData, INDEX_SLUG, type LinkSegment, type MarkupSegment, PreparedFact, ResolvedDidYouKnowOptions, type ResolvedSegment, type Selection, type SelectionInput, type SlugResolver, type TextSegment, buildDeck, createSlugResolver, dayNumber, factsUrlForRequest, hashString32, init, isGraphData, isRecord, isValidSourceName, loadFacts, mergeFactFiles, mixSeed, mulberry32, normaliseSlug, parseFactFile, parseUtcDay, parseWikilinks, patchContentIndex, pathToRoot, relativeUrl, resolveStaticUrl, resolvedSlugs, selectFacts, shuffle, simplifySlug, siteRootFromContentIndexUrl, slugFromUrl, sortFactsById, staticRelativePath };
