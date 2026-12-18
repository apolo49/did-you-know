export type {
  BuildCtx,
  ChangeEvent,
  CSSResource,
  JSResource,
  ProcessedContent,
  QuartzEmitterPlugin,
  QuartzEmitterPluginInstance,
  QuartzFilterPlugin,
  QuartzFilterPluginInstance,
  QuartzPluginData,
  QuartzTransformerPlugin,
  QuartzTransformerPluginInstance,
  StaticResources,
  PageMatcher,
  PageGenerator,
  VirtualPage,
  QuartzPageTypePlugin,
  QuartzPageTypePluginInstance,
} from "@quartz-community/types";

export interface ExampleTransformerOptions {
  /** Token used to highlight text, defaults to ==highlight== */
  highlightToken: string;
  /** Add a CSS class to all headings in the rendered HTML. */
  headingClass: string;
  /** Enable remark-gfm for tables/task lists. */
  enableGfm: boolean;
  /** Enable adding slug IDs to headings. */
  addHeadingSlugs: boolean;
}

export interface ExampleFilterOptions {
  /** Allow pages marked draft: true to publish. */
  allowDrafts: boolean;
  /** Exclude pages that contain any of these frontmatter tags. */
  excludeTags: string[];
  /** Exclude paths that start with any of these prefixes (relative to content root). */
  excludePathPrefixes: string[];
}

export interface ExampleEmitterOptions {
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

export interface ExampleComponentOptions {
  /** Text to prefix before the title */
  prefix?: string;
  /** Text to suffix after the title */
  suffix?: string;
  /** CSS class name to apply */
  className?: string;
}

// ===========================================================================
// Did You Know
// ===========================================================================

/** Options for the Did You Know component. All fields have defaults in `resolveDidYouKnowOptions`. */
export interface DidYouKnowOptions {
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
export type ResolvedDidYouKnowOptions = DidYouKnowOptions;

export interface Fact {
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
export interface PreparedFact {
  id: string;
  text: string;
  hidden?: boolean;
  /** UTC day number for the optional `from` date. */
  fromDay?: number;
}

/** One entry of Quartz's content index, as consumed by the graph. */
export interface GraphEntry {
  slug: string;
  title: string;
  links: string[];
  tags?: string[];
  [key: string]: unknown;
}

/** The parsed content index: keyed by full slug. */
export type GraphData = Record<string, GraphEntry>;

export const defaultDidYouKnowOptions: ResolvedDidYouKnowOptions = {
  sources: ["did-you-know.json"],
  factsPerDay: 5,
  seedSalt: "",
  linkFactsTogether: false,
};

const MAX_FACTS_PER_DAY = 100;

/**
 * Merge user options with defaults and validate them.
 *
 * `factsPerDay` must be a positive integer: values above the sanity maximum are
 * clamped to that maximum, while non-numeric/non-positive values fall back to
 * the default of 5 (with a warning). `sources` entries must be bare file names.
 */
export function resolveDidYouKnowOptions(
  userOptions: Partial<DidYouKnowOptions> = {},
): ResolvedDidYouKnowOptions {
  const options: ResolvedDidYouKnowOptions = {
    ...defaultDidYouKnowOptions,
    ...userOptions,
  };

  if (userOptions.sources !== undefined) {
    if (
      !Array.isArray(userOptions.sources) ||
      userOptions.sources.some((source) => typeof source !== "string" || source.trim() === "")
    ) {
      console.warn(
        "[did-you-know] `sources` must be an array of non-empty file names; using the default.",
      );
      options.sources = [...defaultDidYouKnowOptions.sources];
    } else {
      options.sources = [...userOptions.sources];
    }
  }

  if (userOptions.factsPerDay !== undefined) {
    const value = userOptions.factsPerDay;
    if (!Number.isFinite(value) || !Number.isInteger(value) || value < 1) {
      console.warn(
        `[did-you-know] Invalid factsPerDay ${String(value)}; expected a positive integer. Using ${defaultDidYouKnowOptions.factsPerDay}.`,
      );
      options.factsPerDay = defaultDidYouKnowOptions.factsPerDay;
    } else if (value > MAX_FACTS_PER_DAY) {
      console.warn(
        `[did-you-know] factsPerDay ${value} exceeds the maximum of ${MAX_FACTS_PER_DAY}; clamping.`,
      );
      options.factsPerDay = MAX_FACTS_PER_DAY;
    }
  }

  if (userOptions.seedSalt !== undefined && typeof userOptions.seedSalt !== "string") {
    console.warn('[did-you-know] `seedSalt` must be a string; using the default ("").');
    options.seedSalt = defaultDidYouKnowOptions.seedSalt;
  }

  if (
    userOptions.linkFactsTogether !== undefined &&
    typeof userOptions.linkFactsTogether !== "boolean"
  ) {
    console.warn("[did-you-know] `linkFactsTogether` must be a boolean; using false.");
    options.linkFactsTogether = false;
  }

  return options;
}
