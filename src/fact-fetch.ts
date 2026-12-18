import { factsUrlForRequest, resolveStaticUrl } from "./slugs";
import { mergeFactFiles, parseFactFile } from "./validate";
import type { PreparedFact } from "./types";

export interface FactLoadResult {
  readonly facts: readonly PreparedFact[];
  /** False only when no source could be read/parsed at all. */
  readonly ok: boolean;
}

export interface FactFileEntry {
  readonly source: string;
  readonly facts: readonly PreparedFact[];
}

export type FactsUrlResolver = (source: string) => string | URL;

/** A source must be a single file name; paths would allow escaping static/. */
export function isValidSourceName(source: string): boolean {
  return (
    source.length > 0 &&
    source !== "." &&
    source !== ".." &&
    !source.includes("/") &&
    !source.includes("\\") &&
    !source.includes("\0")
  );
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function isInvalidUrlError(error: unknown): boolean {
  return errorMessage(error).includes("Failed to construct 'URL'");
}

/**
 * Fetch all fact files in parallel and merge them. One failing file is warned
 * about and skipped; the others still load. `ok` is false only if every source
 * failed, which tells the graph patch to leave the content index untouched.
 *
 * A source whose URL cannot be constructed is skipped silently: there is no
 * useful request to make, and warning on every SPA navigation would be noise.
 */
export async function loadFacts(
  sources: readonly string[],
  urlForSource: FactsUrlResolver,
  fetchImpl: typeof fetch = fetch,
): Promise<FactLoadResult> {
  const results = await Promise.all(
    sources.map(async (source) => {
      if (!isValidSourceName(source)) {
        console.warn(
          `[did-you-know] Ignoring invalid source name "${source}" (use a single file name without paths)`,
        );
        return { source, facts: [] as readonly PreparedFact[], ok: false };
      }

      let url: string | URL;
      try {
        url = urlForSource(source);
      } catch {
        // The URL resolver could not build a request URL (e.g. a relative or
        // otherwise invalid base). Skip this source rather than warn/fail.
        return { source, facts: [] as readonly PreparedFact[], ok: false };
      }

      try {
        const response = await fetchImpl(url, { cache: "no-cache" });
        if (!response.ok) {
          throw new Error(
            `HTTP ${response.status}${response.statusText ? ` ${response.statusText}` : ""}`,
          );
        }
        const raw: unknown = await response.json();
        const parsed = parseFactFile(raw, source);
        return { source, facts: parsed.facts, ok: parsed.ok };
      } catch (error) {
        if (isInvalidUrlError(error)) {
          return { source, facts: [] as readonly PreparedFact[], ok: false };
        }
        console.warn(
          `[did-you-know] Could not load facts from "${source}": ${errorMessage(error)}`,
        );
        return { source, facts: [] as readonly PreparedFact[], ok: false };
      }
    }),
  );

  const ok = results.some((result) => result.ok);
  const facts = mergeFactFiles(
    results.map((result) => ({ source: result.source, facts: result.facts })),
  );
  return { facts, ok };
}

/** URL resolver used when the page slug is known (main client logic). */
export function slugUrlResolver(currentSlug: string, baseUrl: string | URL): FactsUrlResolver {
  return (source) => resolveStaticUrl(currentSlug, source, baseUrl);
}

/** URL resolver used before <body> exists, from the contentIndex request URL. */
export function requestUrlResolver(
  contentIndexUrl: string | URL,
  currentUrl: string | URL,
): FactsUrlResolver {
  return (source) => factsUrlForRequest(contentIndexUrl, source, currentUrl);
}
