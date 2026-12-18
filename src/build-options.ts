import { resolveDidYouKnowOptions } from "./types";
import type { DidYouKnowOptions, ResolvedDidYouKnowOptions } from "./types";

declare global {
  // eslint-disable-next-line no-var
  var __didYouKnowBuildOptions: ResolvedDidYouKnowOptions | undefined;
}

/**
 * Resolve the options a component should use.
 *
 * Quartz calls `init(options)` for component-only plugins with the manifest
 * defaults merged with the user's config, but the component constructor may be
 * invoked without arguments (depending on Quartz version/layout). Passing the
 * resolved options through globalThis lets the component fall back to the
 * configured values when it is constructed without options.
 *
 * This is build-time only: the browser receives its options through the
 * `window.__didYouKnowOptions` global injected by the component.
 */
export function resolveComponentOptions(
  userOptions: Partial<DidYouKnowOptions> | undefined,
  buildOptions: ResolvedDidYouKnowOptions | undefined,
): ResolvedDidYouKnowOptions {
  const effective =
    userOptions && Object.keys(userOptions).length > 0
      ? { ...buildOptions, ...userOptions }
      : buildOptions;
  return resolveDidYouKnowOptions(effective);
}

export function setBuildOptions(options: ResolvedDidYouKnowOptions): void {
  globalThis.__didYouKnowBuildOptions = options;
}

export function getBuildOptions(): ResolvedDidYouKnowOptions | undefined {
  return globalThis.__didYouKnowBuildOptions;
}
