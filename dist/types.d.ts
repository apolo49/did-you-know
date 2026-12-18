export { BuildCtx, CSSResource, ChangeEvent, JSResource, PageGenerator, PageMatcher, ProcessedContent, QuartzEmitterPlugin, QuartzEmitterPluginInstance, QuartzFilterPlugin, QuartzFilterPluginInstance, QuartzPageTypePlugin, QuartzPageTypePluginInstance, QuartzPluginData, QuartzTransformerPlugin, QuartzTransformerPluginInstance, StaticResources, VirtualPage } from '@quartz-community/types';

interface ExampleTransformerOptions {
    /** Token used to highlight text, defaults to ==highlight== */
    highlightToken: string;
    /** Add a CSS class to all headings in the rendered HTML. */
    headingClass: string;
    /** Enable remark-gfm for tables/task lists. */
    enableGfm: boolean;
    /** Enable adding slug IDs to headings. */
    addHeadingSlugs: boolean;
}
interface ExampleFilterOptions {
    /** Allow pages marked draft: true to publish. */
    allowDrafts: boolean;
    /** Exclude pages that contain any of these frontmatter tags. */
    excludeTags: string[];
    /** Exclude paths that start with any of these prefixes (relative to content root). */
    excludePathPrefixes: string[];
}
interface ExampleEmitterOptions {
    /** Filename to emit at the site root. */
    manifestSlug: string;
    /** Whether to include the frontmatter block in the manifest. */
    includeFrontmatter: boolean;
    /** Extra metadata to write at the top level of the manifest. */
    metadata: Record<string, unknown>;
    /** Optional hook to transform the emitted manifest JSON string. */
    transformManifest?: (json: string) => string;
    /** Add a custom class to the emitted manifest <script> tag if used in HTML. */
    manifestScriptClass?: string;
}
interface ExampleComponentOptions {
    /** Text to prefix before the title */
    prefix?: string;
    /** Text to suffix after the title */
    suffix?: string;
    /** CSS class name to apply */
    className?: string;
}
/** Options for the Did You Know component. All fields have defaults in `resolveDidYouKnowOptions`. */
interface DidYouKnowOptions {
    /** JSON fact file names in the site's static folder (relative to the site root). */
    sources: readonly string[];
    /** Facts shown per UTC day (default 5). */
    factsPerDay: number;
    /** Extra salt mixed into the deck seed; change it to reshuffle all days. */
    seedSalt: string;
    /** Also link pages cited in the same fact together, forming small clusters. */
    linkFactsTogether: boolean;
}
/** Fully resolved options (defaults applied, values validated). */
type ResolvedDidYouKnowOptions = DidYouKnowOptions;
interface Fact {
    /** Stable, unique identifier used for the deck ordering. */
    id: string;
    /** Plain text containing zero or more `[[wikilinks]]`. */
    text: string;
    /** Earliest UTC day (YYYY-MM-DD) this fact is eligible. */
    from?: string;
    /** Exclude the fact entirely. */
    hidden?: boolean;
}
/** A validated fact: `from` is converted to a UTC day number once. */
interface PreparedFact {
    id: string;
    text: string;
    hidden?: boolean;
    /** UTC day number for the optional `from` date. */
    fromDay?: number;
}
/** One entry of Quartz's content index, as consumed by the graph. */
interface GraphEntry {
    slug: string;
    title: string;
    links: string[];
    tags?: string[];
    [key: string]: unknown;
}
/** The parsed content index: keyed by full slug. */
type GraphData = Record<string, GraphEntry>;
declare const defaultDidYouKnowOptions: ResolvedDidYouKnowOptions;
/**
 * Merge user options with defaults and validate them.
 *
 * `factsPerDay` must be a positive integer: values above the sanity maximum are
 * clamped to that maximum, while non-numeric/non-positive values fall back to
 * the default of 5 (with a warning). `sources` entries must be bare file names.
 */
declare function resolveDidYouKnowOptions(userOptions?: Partial<DidYouKnowOptions>): ResolvedDidYouKnowOptions;

export { type DidYouKnowOptions, type ExampleComponentOptions, type ExampleEmitterOptions, type ExampleFilterOptions, type ExampleTransformerOptions, type Fact, type GraphData, type GraphEntry, type PreparedFact, type ResolvedDidYouKnowOptions, defaultDidYouKnowOptions, resolveDidYouKnowOptions };
