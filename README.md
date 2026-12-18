# Did You Know — Quartz v5 Community Plugin

A Quartz v5 community plugin that renders a deterministic, Wikipedia-style "Did you know" list on the
front page and adds synthetic graph edges from the `index` entry to the pages cited by today's facts.
Everything dynamic happens in the browser: facts are fetched from the site's `static/` folder, a
seeded daily deck is selected in UTC, and the content index is patched before Quartz's Graph component
reads it.

This repository was derived from the Quartz community plugin template; the `Example*` modules and
sections remain as reference for the template conventions.

## Highlights

- ✅ Deterministic daily selection (same facts for everyone on the same UTC day, no repeats until the deck cycles)
- ✅ Pure, testable TypeScript modules (selection, markup parsing, slug normalisation, graph patching)
- ✅ Client-rendered `<ul>`/`<li>` with safe DOM construction (`createElement`/`textContent`, no `innerHTML`)
- ✅ Synthetic, per-day graph edges on the front page, with optional fact clustering
- ✅ SPA-navigation aware (renders on `nav`, clears stale DOM, runs once per page load)
- ✅ TypeScript-first with exported types, `tsup` bundling + declarations, ESLint/Prettier
- ✅ Bun test (`bun:test`) suite incl. happy-dom DOM and fetch-interception tests
- ✅ Demonstrates CSS/JS resource injection and remark/rehype usage through the template examples

## Getting started

```bash
bun install
bun run build
```

> [!important]
> After building, the `dist/` directory should be committed to the repository. It is not gitignored, as Quartz uses it for pre-built distribution.

## Did You Know

### What it does

On `index` only, the plugin renders an empty `<div id="did-you-know">` that the client fills with a
`<ul>` of `<li>` facts. Each fact may contain wikilink-style markup (`[[slug]]`, `[[slug|label]]`,
`[[slug#heading]]`, `[[slug#heading|label]]`); targets that exist in the content index become real
relative links, and unresolved targets render as plain text with one warning per slug.

The same selection is used to add today's resolved page slugs to the `index` entry's `links` in the
content index, so the local and global graphs show daily-changing edges from the front page. With
`linkFactsTogether: true`, pages cited within the same fact are also linked to each other.

Targets are matched with Quartz's own link matcher (`transformLink` from
`@quartz-community/utils`, the same primitive crawl-links uses) against content-index keys, so
`[[Atiri]]` resolves to `characters/atiri`, partial paths and `.md` suffixes work, and a filename
resolves even when its display title differs from its slug. If several pages share a bare name and
there is no unique match, the target stays unresolved rather than guessing; those remain plain
text and are excluded from edges. Display titles, aliases, and permalinks are not used at runtime:
the content index does not contain them, and resolving them would require a build-time precompile.

`@quartz-community/obsidian-flavored-markdown` (OFM) and `@quartz-community/crawl-links` are
build-time Quartz transformers: they need the build context (files, aliases, permalinks) and cannot
resolve a runtime fact deck in the browser. This plugin therefore does not import them client-side;
it uses `@quartz-community/utils`'s `transformLink`, the same link matcher, so the daily deck can
change without a rebuild. Full alias/permalink resolution is a build-time concern (see below).

### Install

This package is a Quartz community plugin. Build it and install/register it the same way you would
any other community plugin (for a local checkout, point Quartz at the built package or copy `dist/`
into your site's plugin loading path):

```bash
bun install
bun run build
```

Then configure it (see next section). The example data file lives at
`quartz/static/did-you-know.json` in this repository; copy it (or your own) to
`quartz/static/` in your Quartz site.

### Configure

`quartz.config.ts` (or the equivalent YAML config) — options are optional and defaults are merged:

```ts
import { DidYouKnow } from "quartz-plugin-did-you-know";

export default {
  // ...existing Quartz config
  plugins: [
    // ...existing plugins
    DidYouKnow({
      sources: ["did-you-know.json"], // single file names, relative to quartz/static/
      factsPerDay: 5, // 1..100; invalid values fall back/clamp with a warning
      seedSalt: "", // change it to reshuffle all decks
      linkFactsTogether: false, // true links pages cited by the same fact
    }),
  ],
};
```

And add the component to your layout (it renders only when the page slug is `index`):

```tsx
// quartz.layout.ts
import * as Component from "./quartz/components";

export default sharedPageComponents +
  {
    // ...existing layout keys
    afterBody: [Component.DidYouKnow()],
  };
```

If your Quartz version exposes the plugin component through the plugin registry instead, use that
registry's component name (`DidYouKnow`); the component itself is the default export of
`src/components/DidYouKnow.tsx` and is re-exported from `src/components/index.ts`.

### Fact files and schema

- Place JSON arrays in `quartz/static/<file-name>.json`; Quartz copies `static/` to
  `<site-root>/static/` in the build output, next to `contentIndex.json`.
- `sources` is an array of single file names (default `["did-you-know.json"]`). All files are fetched
  in parallel and merged; a bad file is warned about and skipped, and all-failing leaves the graph
  untouched. Names must not contain `/`, `\`, NUL, or be `.`/`..` (they cannot escape `static/`).
- Each entry: `{ "id": string, "text": string, "from"?: "YYYY-MM-DD", "hidden"?: boolean }`.
  `id` must be non-empty and unique across files (first wins, warning); `text` must be non-empty;
  `from` is a UTC date (fact eligible on/after that day); `hidden` excludes the fact. Invalid
  entries are skipped with a warning naming the index/id, never thrown.
- Markup forms: `[[slug]]`, `[[slug|label]]`, `[[slug#heading]]`, `[[slug#heading|label]]`.
  Unclosed `[[` and empty targets are literal text. An optional `from`/`hidden` example and every
  markup form (including an unresolved link and a malformed marker) are in
  `quartz/static/did-you-know.json`.

### Options

| Option              | Type       | Default                 | Description                                                                         |
| ------------------- | ---------- | ----------------------- | ----------------------------------------------------------------------------------- |
| `sources`           | `string[]` | `["did-you-know.json"]` | Single JSON file names under `quartz/static/`, fetched in parallel and merged.      |
| `factsPerDay`       | `number`   | `5`                     | Facts per day; must be a positive integer, clamped to 100 with a warning otherwise. |
| `seedSalt`          | `string`   | `""`                    | Extra string mixed into the deck seed; change it to reshuffle cycles.               |
| `linkFactsTogether` | `boolean`  | `false`                 | When true, link pages cited within the same fact to each other in the graph.        |

### How selection works

1. Load and validate all sources; filter out `hidden` and facts whose `from` is after today.
2. Sort eligible facts by `id` with a locale-independent comparison (so file/merge order cannot matter).
3. Let `N` be the eligible count and `perDay = min(factsPerDay, N)`. If `N === 0`, render nothing
   and make no graph changes.
4. `daysPerCycle = floor(N / perDay)`, `cycle = floor(dayNumber / daysPerCycle)`,
   `slot = dayNumber % daysPerCycle`.
5. Build a Fisher–Yates deck for that cycle with mulberry32 seeded by a hash of `cycle` and
   `seedSalt`; today's facts are `deck.slice(slot * perDay, (slot + 1) * perDay)`.
6. The `N % perDay` leftover facts are not shown in that cycle and are reshuffled into the next one.

`dayNumber` is `floor(epochMs / 86_400_000)` (UTC), never local getters. Decks are memoised per
`(cycle, N, salt)` for the page load, and the selection is fetched/cached once and shared by the
list and the graph. Two browsers in different time zones at the same UTC instant see the same facts;
they change at 00:00 UTC.

### Graph integration and limitations

- The client intercepts the `contentIndex.json` fetch (or chains `window.fetchData`) and replaces the
  `index` entry's `links` with `original links + today's resolved fact slugs`, deduplicated. Only
  real index keys are added, anchors are stripped for edges, and the `index` self-link is not added.
  Original links are recorded once in a `WeakMap`, so re-patching (SPA navs, double execution)
  replaces rather than accumulates. Failures return the data untouched and warn.
- Only the Graph sees these synthetic links. Backlinks, the explorer, and search are generated at
  build time and are unaffected; do not expect today's facts to appear there.
- Facts and links are client-side: the JSON must be served by the site, and the graph must consume
  the patched index (Quartz's standard `fetchData`/contentIndex flow). If a consumer fetches the
  index independently and bypasses the plugin's patch, it will not see the edges.

### SPA behaviour

The client listens for Quartz's `nav` (re-render) and `prenav` (clear stale DOM) events, replaces the
container's children on every render, and guards with a `bound` flag so first load does not run the
logic twice. Listeners are intentionally persistent for the page load (Quartz clears
`window.addCleanup` per navigation and does not re-run body scripts); navigating away discards the
old DOM, and returning to `index` re-renders. There are no timers or inline handlers.

### Testing

```bash
bun install
bun test          # bun:test, incl. pure modules, happy-dom rendering, fetch interception
bun run typecheck
bun run lint
bun run format
bun run build
```

Selection tests inject the clock (`selectFacts` takes a `Date`), so CI does not depend on the real
date. Coverage includes determinism, day boundaries (23:59:59.999 vs 00:00:00.000 UTC), `N=0/1/<perDay`,
no repeats within a cycle, full-cycle coverage, file-order independence, duplicate ids, `from`/`hidden`,
markup forms/malformed input, unresolved slugs, anchor stripping, idempotent patching (twice, and
after manual accumulation), missing `index`, broken JSON, sub-path URLs, and render idempotence.

### Manual QA checklist

- [ ] Override the clock (or use a test/temporary build) for two consecutive UTC days: facts and graph edges change; within a cycle no fact repeats.
- [ ] Open the same UTC instant in two time zones: identical list.
- [ ] Deploy under a GitHub Pages sub-path (`/<repo>/`): facts load, links resolve, no `/static/...` root-relative URLs.
- [ ] Navigate away from `index` and back: no stale list, exactly one render per page load, graph edges do not accumulate.
- [ ] On `index`, the graph's index node shows the original links plus exactly today's fact pages (and clusters if enabled); other pages are unchanged.
- [ ] Add an unresolved link: it renders as text, warns once, and is absent from graph edges.
- [ ] Break one JSON file: the other still loads, a single warning appears, page/graph do not break.
- [ ] Make every fact file fail: graph/index links stay original, warning shown, no rejected promise.
- [ ] Set `factsPerDay` above the eligible count: all facts shown; set it to 0/negative/non-integer: warning and fallback/clamp.
- [ ] Hard-reload after editing facts: `cache: "no-cache"` fetches fresh JSON.

### Troubleshooting: options not applied

Component-only plugins receive config options through Quartz's `init(options)` hook. This plugin exports `init` and keeps the resolved options available to the component constructor, so it works whether Quartz passes options to the constructor or only to `init`. If the site still loads `did-you-know.json` with 5 facts:

- Rebuild and republish the plugin (`bun run build`), and make sure Quartz loads the new `dist/` (reinstall/update the plugin or clear the plugin cache). A stale published `dist/` still uses the defaults.
- Check the options are on the did-you-know entry and use the manifest names (`sources`, `factsPerDay`, `seedSalt`, `linkFactsTogether`).
- Look in the Network tab for the fact-file request. If it still requests `/static/did-you-know.json`, the running page is the old build/plugin.

### Known limitations

- Backlinks, explorer, and search are build-time artifacts and do not see client-side synthetic edges.
- The plugin patches the content index consumed by Quartz's graph; custom graph code that bypasses
  `fetchData`/the contentIndex fetch will not see the edges.
- The daily deck's leftover facts wait for the next cycle (documented above); facts with future `from`
  are simply ineligible until that day.
- Unresolved wikilinks render as text (no broken links) and are excluded from edges.
- Wikilink resolution uses Quartz's `transformLink` (from `@quartz-community/utils`) against
  content-index keys, so filenames, partial paths, `.md` suffixes, and the root fallback for an
  ambiguous bare name work. Display titles are not keys; aliases/permalinks that exist only in
  page frontmatter are not in the content index and cannot be resolved at runtime. For those,
  use Quartz's build-time link resolution or add the alias to the index.
- There is no server-side/SSR rendering; the list appears after the client script runs.

## Build and Distribution

The template is configured to bundle all dependencies by default via `noExternal: [/.*/]` in `tsup.config.ts`. This ensures that users don't need to install any dependencies when using your plugin.

- **Singleton Externals**: Certain packages (`preact`, `vfile`, `unified`, `@jackyzha0/quartz`) are kept external to ensure only one instance of them exists across all plugins.
- **Native Dependencies**: If your plugin uses native dependencies (like `sharp`, `@napi-rs/simple-git`, etc.), you must exclude them from bundling. Use a regex pattern in `noExternal` to exclude them, for example: `noExternal: [/^(?!sharp)/]`.
- **CI Verification**: The included CI workflow verifies that `dist/` is up to date on every push.

## Usage in Quartz

Install your plugin into a Quartz v5 site:

```bash
npx quartz plugin add github:quartz-community/plugin-template
```

Then register it in `quartz.config.yaml`:

```yaml
plugins:
  - source: github:quartz-community/plugin-template
    enabled: true
    options:
      highlightToken: "=="
```

If you need to use the plugin in `quartz.ts` for advanced overrides:

```ts
import * as ExternalPlugin from "./.quartz/plugins";

export default {
  plugins: {
    transformers: [ExternalPlugin.ExampleTransformer({ highlightToken: "==" })],
  },
};
```

## Plugin factory pattern (Astro-style)

Quartz plugins are factory functions that return an object with a `name` and hook implementations.
This mirrors Astro's integration pattern (a function returning an object of hooks), which makes
composition and configuration explicit and predictable.

```ts
import type { QuartzTransformerPlugin } from "@quartz-community/types";

export const MyTransformer: QuartzTransformerPlugin<{ enabled: boolean }> = (opts) => {
  return {
    name: "MyTransformer",
    markdownPlugins() {
      return [];
    },
  };
};
```

## Examples included

### Transformer

`ExampleTransformer` shows how to:

- apply a custom remark plugin
- run a rehype plugin
- inject CSS/JS resources
- perform a text transform hook

```ts
import { ExampleTransformer } from "@quartz-community/plugin-template";

ExampleTransformer({
  highlightToken: "==",
  headingClass: "example-plugin-heading",
  enableGfm: true,
  addHeadingSlugs: true,
});
```

The transformer uses a custom remark plugin to convert `==highlight==` into bold text and a rehype
plugin to attach a class to all headings. It also injects a small inline CSS/JS snippet.

### Filter

`ExampleFilter` demonstrates frontmatter-driven filtering:

```ts
ExampleFilter({
  allowDrafts: false,
  excludeTags: ["private", "wip"],
  excludePathPrefixes: ["_drafts/", "_private/"],
});
```

### Emitter

`ExampleEmitter` emits a JSON manifest of all pages:

```ts
ExampleEmitter({
  manifestSlug: "plugin-manifest",
  includeFrontmatter: true,
  metadata: { project: "My Garden" },
  transformManifest: (json) => json.replace("My Garden", "Quartz"),
});
```

## API reference

### `ExampleTransformer(options)`

| Option            | Type      | Default                    | Description                   |
| ----------------- | --------- | -------------------------- | ----------------------------- |
| `highlightToken`  | `string`  | `"=="`                     | Token used to highlight text. |
| `headingClass`    | `string`  | `"example-plugin-heading"` | Class added to headings.      |
| `enableGfm`       | `boolean` | `true`                     | Enables `remark-gfm`.         |
| `addHeadingSlugs` | `boolean` | `true`                     | Adds heading ids.             |

### `ExampleFilter(options)`

| Option                | Type       | Default                     | Description               |
| --------------------- | ---------- | --------------------------- | ------------------------- |
| `allowDrafts`         | `boolean`  | `false`                     | Publish draft pages.      |
| `excludeTags`         | `string[]` | `["private"]`               | Tags to exclude.          |
| `excludePathPrefixes` | `string[]` | `["_drafts/", "_private/"]` | Path prefixes to exclude. |

### `ExampleEmitter(options)`

| Option                | Type                       | Default                                   | Description                               |
| --------------------- | -------------------------- | ----------------------------------------- | ----------------------------------------- |
| `manifestSlug`        | `string`                   | `"plugin-manifest"`                       | Output filename (without extension).      |
| `includeFrontmatter`  | `boolean`                  | `true`                                    | Include frontmatter in output.            |
| `metadata`            | `Record<string, unknown>`  | `{ generator: "Quartz Plugin Template" }` | Extra metadata in manifest.               |
| `transformManifest`   | `(json: string) => string` | `undefined`                               | Custom transformer for emitted JSON.      |
| `manifestScriptClass` | `string`                   | `undefined`                               | Optional CSS class if rendered into HTML. |

## Testing

```bash
bun test
```

## Build and lint

```bash
bun run build
bun run lint
bun run format
```

## Publishing

This template uses [Changesets](https://github.com/changesets/changesets) for version management and publishing.

1. Make your changes and create a changeset:

   ```bash
   npx changeset
   ```

   Select the bump type (patch/minor/major) and describe the change.

2. Commit the changeset file along with your code changes.

3. When merged to `main`, the Changesets GitHub Action will open a "Version Package" PR that bumps the version and updates the changelog.

4. Merging the version PR automatically publishes to npm.

Ensure `NPM_TOKEN` is set in the repository secrets (or as a GitHub org-level secret).

## Component Plugins (UI Components)

In addition to transformer/filter/emitter plugins, you can create **component plugins** that provide
UI elements for Quartz layouts. See `src/components/ExampleComponent.tsx` for a reference.

### Component Pattern

```tsx
import type { QuartzComponent, QuartzComponentConstructor } from "@quartz-community/types";
import style from "./styles/example.scss";
import script from "./scripts/example.inline.ts";

export default ((opts?: MyComponentOptions) => {
  const Component: QuartzComponent = (props) => {
    return <div class="my-component">...</div>;
  };

  Component.css = style;
  Component.afterDOMLoaded = script;

  return Component;
}) satisfies QuartzComponentConstructor;
```

### Receiving YAML Options in Component-Only Plugins

Processing plugins (transformers, filters, emitters, page types) receive options automatically
through their factory function. **Component-only plugins** (those with `"category": ["component"]`)
are loaded via side-effect import and need an extra step to receive YAML options.

Export an `init` function from your plugin's entry point. Quartz's config-loader will call it with
the merged options from `package.json` `defaultOptions` and the user's `quartz.config.yaml`:

```ts
// src/index.ts
export function init(options?: Record<string, unknown>): void {
  // Use the options to configure your plugin
  const myOption = (options?.myOption as boolean) ?? false;
  // e.g. register a view, set global state, etc.
}
```

Then declare default values in your `package.json` manifest:

```json
{
  "quartz": {
    "category": ["component"],
    "defaultOptions": {
      "myOption": false
    }
  }
}
```

Users configure options in `quartz.config.yaml`:

```yaml
plugins:
  - source: github:your-username/my-component-plugin
    enabled: true
    options:
      myOption: true
```

Quartz merges `defaultOptions` with the user's `options` (user values take precedence) and passes
the result to `init()`. If no `init` export exists, the plugin is loaded via side-effect import as
before — no breaking change for existing plugins.

### Client-Side Scripts

Component scripts run in the browser and must handle Quartz's SPA navigation. Key patterns:

1. **Use `@ts-nocheck`** - Client scripts run in a different context than build-time code
2. **Listen to `nav` event** - Fires after each page navigation (including initial load)
3. **Listen to `prenav` event** - Fires before navigation, use for saving state
4. **Use `window.addCleanup()`** - Register cleanup functions for event listeners
5. **Use `fetchData` global** - Access page metadata via the `fetchData` promise (handles base path correctly)

See `src/components/scripts/example.inline.ts` for a complete example with all patterns.

### Common Helper Functions

These utilities are commonly needed in component plugins:

```js
function removeAllChildren(element) {
  while (element.firstChild) element.removeChild(element.firstChild);
}

function simplifySlug(slug) {
  return slug.endsWith("/index") ? slug.slice(0, -6) : slug;
}

function getCurrentSlug() {
  let slug = window.location.pathname;
  if (slug.startsWith("/")) slug = slug.slice(1);
  if (slug.endsWith("/")) slug = slug.slice(0, -1);
  return slug || "index";
}
```

### State Persistence

Use `localStorage` for persistent state (survives browser close) and `sessionStorage` for
temporary state (like scroll positions):

```js
localStorage.setItem("myPlugin-state", JSON.stringify(state));
sessionStorage.setItem("myPlugin-scrollTop", element.scrollTop.toString());
```

## Migration Guide (from Quartz v4)

When migrating a v4 component to a standalone plugin:

1. **Replace Quartz imports** with `@quartz-community/types`
2. **Copy utility functions** (path helpers, DOM utils) into your plugin
3. **Use `@ts-nocheck`** for inline scripts that can't be type-checked
4. **Use the `fetchData` global** to access `contentIndex.json` with the correct base path
5. **Test with both local and production builds**

## License

MIT
