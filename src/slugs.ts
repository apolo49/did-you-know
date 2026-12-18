import { slugifyPath } from "@quartz-community/utils";
import { parseWikilinks } from "./markup";
import type { GraphData } from "./types";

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
export function normaliseSlug(input: string): string {
  const withoutDot = input.trim().replace(/^\.\/+/, "");
  const withoutExtension = withoutDot.replace(/\.(md|html)$/i, "");
  const segments = withoutExtension
    .split("/")
    .filter((segment) => segment.length > 0)
    .map((segment) => slugifyPath(segment));

  const last = segments.length - 1;
  if (last >= 0 && segments[last] === "_index") segments[last] = "index";
  if (last >= 1 && segments[last] === segments[last - 1]) segments[last] = "index";

  return segments.join("/");
}

/** Relative path from a page to the site root, Quartz-style ("." for index). */
export function pathToRoot(slug: string): string {
  const segments = slug.split("/").filter((segment) => segment.length > 0);
  const parents = segments.length - 1;
  return parents <= 0 ? "." : Array(parents).fill("..").join("/");
}

/**
 * Simplify a slug the way Quartz does for hrefs: a home page or folder index
 * becomes a trailing-slash path ("index" → "/", "folder/index" → "folder/"),
 * otherwise only the leading slash is removed (Quartz preserves trailing slashes).
 */
export function simplifySlug(slug: string): string {
  const value = slug.trim();
  if (value === "index") return "/";
  if (value.endsWith("/index")) return `${value.slice(0, -"/index".length)}/`;
  const withoutLeading = value.replace(/^\/+/, "");
  return withoutLeading === "" ? "/" : withoutLeading;
}

/**
 * Build a link href relative to the current page (never an absolute "/..." path),
 * so GitHub Pages sub-path deployments work. Mirrors Quartz's `resolveRelative`.
 */
export function relativeUrl(currentSlug: string, targetSlug: string): string {
  const root = pathToRoot(currentSlug);
  const target = simplifySlug(targetSlug);
  if (target === "/") return root === "." ? "./" : `${root}/`;
  const prefix = root === "." ? "./" : `${root}/`;
  return `${prefix}${target}`;
}

/** Last path segment with hyphens turned into spaces (used when no title exists). */
export function fallbackLabel(slug: string): string {
  const withoutAnchor = slug.split("#")[0] ?? slug;
  const segments = withoutAnchor.split("/").filter((segment) => segment.length > 0);
  const last = segments.at(-1) ?? withoutAnchor;
  return last.replace(/-/g, " ");
}

/**
 * Resolve wikilink text against the content index.
 *
 * Matching is exact after normalising both the link target and each index key.
 * Unresolved targets become text segments (the caller renders them without a link)
 * and report the raw slug through `onUnresolved` so the client can warn once per
 * page load. Link targets with `#anchors` keep the anchor on the href but the
 * returned slug is the page key (edges are page-to-page).
 */
export interface ResolvedTextSegment {
  kind: "text";
  value: string;
}

export interface ResolvedLinkSegment {
  kind: "link";
  /** Actual content-index key (normalized to match). */
  slug: string;
  anchor?: string;
  label: string;
  href: string;
}

export type ResolvedSegment = ResolvedTextSegment | ResolvedLinkSegment;

export interface SlugResolver {
  resolve(text: string): readonly ResolvedSegment[];
}

export function createSlugResolver(
  data: GraphData,
  currentSlug: string,
  onUnresolved?: (slug: string) => void,
): SlugResolver {
  const keyByNormalised = new Map<string, string>();
  for (const key of Object.keys(data)) {
    const normalised = normaliseSlug(key);
    if (!keyByNormalised.has(normalised)) keyByNormalised.set(normalised, key);
  }

  return {
    resolve(text) {
      const resolved: ResolvedSegment[] = [];
      for (const segment of parseWikilinks(text)) {
        if (segment.kind === "text") {
          resolved.push({ kind: "text", value: segment.value });
          continue;
        }

        const actual = keyByNormalised.get(normaliseSlug(segment.slug));
        if (actual === undefined) {
          onUnresolved?.(segment.slug);
          resolved.push({
            kind: "text",
            value: segment.label ?? fallbackLabel(segment.slug),
          });
          continue;
        }

        const title = data[actual]?.title;
        const label =
          segment.label ??
          (title !== undefined && title.length > 0 ? title : fallbackLabel(segment.slug));
        const href = `${relativeUrl(currentSlug, actual)}${segment.anchor ? `#${segment.anchor}` : ""}`;

        resolved.push({
          kind: "link",
          slug: actual,
          ...(segment.anchor !== undefined ? { anchor: segment.anchor } : {}),
          label,
          href,
        });
      }
      return resolved;
    },
  };
}

/** Resolved page keys (without anchors) for `text`; used for graph edges. */
export function resolvedSlugs(resolver: SlugResolver, text: string): string[] {
  const slugs: string[] = [];
  for (const segment of resolver.resolve(text)) {
    if (segment.kind === "link") slugs.push(segment.slug);
  }
  return slugs;
}

/** Relative URL of a static file from a page, resolved against the site root. */
export function staticRelativePath(currentSlug: string, file: string): string {
  const root = pathToRoot(currentSlug);
  const prefix = root === "." ? "./" : `${root}/`;
  return `${prefix}static/${encodeURIComponent(file)}`;
}

/** Absolute URL for a static file, derived from the current page depth. */
export function resolveStaticUrl(currentSlug: string, file: string, baseUrl: string | URL): string {
  return new URL(staticRelativePath(currentSlug, file), baseUrl).href;
}

/**
 * The site root (origin + path with a trailing slash) from the URL Quartz uses
 * for contentIndex.json, e.g. .../repo/static/contentIndex.json -> .../repo/.
 */
export function siteRootFromContentIndexUrl(contentIndexUrl: string | URL): string {
  const url = new URL(contentIndexUrl.toString());
  const staticDirectory = new URL(".", url); // .../static/
  return new URL("..", staticDirectory).href; // .../ (site root, one level up)
}

/**
 * Best-effort slug for the current URL, given the site root. Used by the very
 * early bootstrap, before <body> exists and thus before body[data-slug] can be
 * read. Only the depth matters for locating static files; the authoritative
 * slug (body[data-slug]) is used everywhere else.
 */
export function slugFromUrl(currentUrl: string | URL, siteRootUrl: string | URL): string {
  const current = new URL(currentUrl.toString());
  const root = new URL(siteRootUrl.toString());
  const rootPath = root.pathname.endsWith("/") ? root.pathname : `${root.pathname}/`;
  const currentPath = current.pathname;
  if (!currentPath.startsWith(rootPath)) return "";

  let rest = currentPath.slice(rootPath.length);
  if (rest.endsWith("/index.html")) rest = rest.slice(0, -"index.html".length);
  if (rest.endsWith("/")) rest = rest.slice(0, -1);
  if (rest === "") return "index";

  try {
    rest = decodeURI(rest);
  } catch {
    // Keep the encoded form; it still identifies the depth.
  }
  if (rest.endsWith(".html")) rest = rest.slice(0, -".html".length);
  if (rest.endsWith("/index")) rest = `${rest.slice(0, -"/index".length)}index`;
  return rest;
}

/** Facts URL for a contentIndex fetch, derived from the page depth and site root. */
export function factsUrlForRequest(
  contentIndexUrl: string | URL,
  source: string,
  currentUrl: string | URL,
): string {
  const siteRoot = siteRootFromContentIndexUrl(contentIndexUrl);
  const slug = slugFromUrl(currentUrl, siteRoot) || "index";
  return resolveStaticUrl(slug, source, currentUrl);
}
