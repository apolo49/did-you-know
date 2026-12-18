export { ExampleTransformer } from "./transformer";
export { ExampleFilter } from "./filter";
export { ExampleEmitter } from "./emitter";
export { default as ExampleComponent } from "./components/ExampleComponent";

export { DidYouKnow } from "./components/DidYouKnow";
export type { DidYouKnowComponentOptions } from "./components/DidYouKnow";

export type {
  ExampleTransformerOptions,
  ExampleFilterOptions,
  ExampleEmitterOptions,
} from "./types";

export type { ExampleComponentOptions } from "./components/ExampleComponent";

export { defaultDidYouKnowOptions, resolveDidYouKnowOptions } from "./types";
export type {
  DidYouKnowOptions,
  ResolvedDidYouKnowOptions,
  Fact,
  PreparedFact,
  GraphEntry,
  GraphData,
} from "./types";

export {
  buildDeck,
  dayNumber,
  hashString32,
  mixSeed,
  mulberry32,
  parseUtcDay,
  selectFacts,
  shuffle,
  sortFactsById,
} from "./selection";
export type { Selection, SelectionInput } from "./selection";

export { parseWikilinks } from "./markup";
export type { LinkSegment, MarkupSegment, TextSegment } from "./markup";

export {
  createSlugResolver,
  factsUrlForRequest,
  normaliseSlug,
  pathToRoot,
  relativeUrl,
  resolveStaticUrl,
  simplifySlug,
  siteRootFromContentIndexUrl,
  slugFromUrl,
  staticRelativePath,
} from "./slugs";
export type { ResolvedSegment, SlugResolver } from "./slugs";
export { resolvedSlugs } from "./slugs";

export { isRecord, mergeFactFiles, parseFactFile } from "./validate";
export type { FactFileEntry, FactParseResult } from "./validate";

export { INDEX_SLUG, isGraphData, patchContentIndex } from "./graph-patch";
export type { BaseLinks } from "./graph-patch";

export { isValidSourceName, loadFacts } from "./fact-fetch";
export type { FactLoadResult, FactsUrlResolver } from "./fact-fetch";

// Re-export shared types from @quartz-community/types
export type {
  QuartzComponent,
  QuartzComponentProps,
  QuartzComponentConstructor,
  StringResource,
  QuartzTransformerPlugin,
  QuartzFilterPlugin,
  QuartzEmitterPlugin,
  QuartzPageTypePlugin,
  QuartzPageTypePluginInstance,
  PageMatcher,
  PageGenerator,
  VirtualPage,
} from "@quartz-community/types";
