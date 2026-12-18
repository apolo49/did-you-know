import type {
  QuartzComponent,
  QuartzComponentConstructor,
  QuartzComponentProps,
} from "@quartz-community/types";
import style from "./styles/did-you-know.scss";
// @ts-expect-error - inline script import handled by Quartz bundler
import bootstrapScript from "./scripts/bootstrap.inline.ts";
// @ts-expect-error - inline script import handled by Quartz bundler
import clientScript from "./scripts/client.inline.ts";
import { type DidYouKnowOptions, type ResolvedDidYouKnowOptions } from "../types";
import { getBuildOptions, resolveComponentOptions } from "../build-options";

export type DidYouKnowComponentOptions = Partial<DidYouKnowOptions>;

/**
 * Embed the resolved options in the client script. The scripts are separate
 * bundles (prescript/postscript) and share no module scope, so the options must
 * travel through a global set before either runs. Escaping "<" keeps a salt or
 * file name containing "</script>" from breaking the HTML script element.
 */
const withOptions = (script: string, options: ResolvedDidYouKnowOptions): string =>
  `window.__didYouKnowOptions = ${JSON.stringify(options).replace(/</g, "\\u003c")};\n${script}`;

/**
 * Front-page "Did you know" component.
 *
 * Renders an empty container only on the home page; the inline script fills it.
 * The component-level slug gate is Quartz's conditional rendering here because
 * core's ConditionalRender is not part of the plugin type surface; the client
 * additionally guards on body[data-slug] and the presence of the container.
 */
const DidYouKnow = ((userOptions?: Partial<DidYouKnowOptions>) => {
  const options = resolveComponentOptions(userOptions, getBuildOptions());

  const Component: QuartzComponent = (props: QuartzComponentProps) => {
    if (props.fileData.slug !== "index") return null;
    return <div id="did-you-know" />;
  };

  Component.css = style;
  Component.beforeDOMLoaded = withOptions(bootstrapScript, options);
  Component.afterDOMLoaded = withOptions(clientScript, options);

  return Component;
}) satisfies QuartzComponentConstructor<Partial<DidYouKnowOptions>>;

export default DidYouKnow;
export { DidYouKnow };
