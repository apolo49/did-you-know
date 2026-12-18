import { setBuildOptions } from "./build-options";
import { resolveDidYouKnowOptions, type DidYouKnowOptions } from "./types";

/**
 * Quartz entry point for component-only plugins.
 *
 * Quartz merges the manifest defaults with the plugin's config `options` and
 * calls this with the result. Store the resolved options so the component can
 * use them even when it is constructed without arguments. Without this hook,
 * component-only plugin options can be dropped before the component runs.
 */
export function init(options?: Partial<DidYouKnowOptions>): void {
  setBuildOptions(resolveDidYouKnowOptions(options));
}
