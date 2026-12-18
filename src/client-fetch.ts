import { loadFacts, requestUrlResolver, slugUrlResolver } from "./fact-fetch";
import { patchContentIndex, isGraphData } from "./graph-patch";
import { currentPageSlug, type ClientState } from "./client-state";
import { selectFacts, type Selection } from "./selection";
import type { GraphData, ResolvedDidYouKnowOptions } from "./types";

export function installFetchInterceptor(
  options: ResolvedDidYouKnowOptions,
  state: ClientState,
): void {
  if (state.interceptorInstalled) return;
  state.interceptorInstalled = true;

  const originalFetch = window.fetch.bind(window);

  // The wrapper mirrors only the fetch surface this plugin uses; the single
  // cast at this DOM boundary restores the full `typeof fetch` type.
  window.fetch = ((input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
    const url = requestUrl(input);
    if (!isContentIndexUrl(url)) return originalFetch(input, init);

    return originalFetch(input, init).then(async (response) => {
      if (!response.ok) return response;
      try {
        const raw: unknown = await response.clone().json();
        const patched = await patchRawJson(raw, options, state, url);
        if (patched === null) return response;
        return jsonResponse(response, patched);
      } catch (error) {
        console.warn(`[did-you-know] Could not patch the content index: ${errorMessage(error)}`);
        return response;
      }
    });
  }) as typeof fetch;
}

function requestUrl(input: RequestInfo | URL): string {
  if (typeof input === "string") return input;
  if (input instanceof URL) return input.href;
  return input.url;
}

function isContentIndexUrl(url: string): boolean {
  try {
    return new URL(url, window.location.href).pathname.endsWith("/static/contentIndex.json");
  } catch {
    return false;
  }
}

function jsonResponse(original: Response, data: GraphData): Response {
  const headers = new Headers(original.headers);
  headers.set("Content-Type", "application/json");
  // The body is freshly serialised; drop compression/length headers that no
  // longer describe it.
  headers.delete("Content-Encoding");
  headers.delete("Content-Length");
  return new Response(JSON.stringify(data), {
    status: original.status,
    statusText: original.statusText,
    headers,
  });
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

export function ensureSelection(
  options: ResolvedDidYouKnowOptions,
  state: ClientState,
  contentIndexUrl?: string,
): Promise<Selection> {
  if (state.selection !== null) return state.selection;

  const urlResolver =
    contentIndexUrl !== undefined
      ? requestUrlResolver(contentIndexUrl, window.location.href)
      : slugUrlResolver(currentPageSlug() || "index", window.location.href);

  const promise = loadFacts(options.sources, urlResolver, fetch).then((result) => {
    state.factsOk = result.ok;
    return selectFacts({
      facts: result.facts,
      now: Date.now(),
      factsPerDay: options.factsPerDay,
      seedSalt: options.seedSalt,
      sourcesLoaded: result.ok,
      deckCache: state.deckCache,
    });
  });

  state.selection = promise;
  return promise;
}

/**
 * Patch the content index (or the raw JSON from a fetch response) and store the
 * patched object. Returns null — leaving everything untouched — on any failure,
 * including when every fact source failed.
 */
export async function patchRawJson(
  raw: unknown,
  options: ResolvedDidYouKnowOptions,
  state: ClientState,
  contentIndexUrl?: string,
): Promise<GraphData | null> {
  try {
    if (!isGraphData(raw)) {
      console.warn(
        "[did-you-know] contentIndex.json has an unexpected shape; leaving it untouched",
      );
      return null;
    }
    const selection = await ensureSelection(options, state, contentIndexUrl);
    if (!selection.sourcesLoaded) return null;
    const patched = patchContentIndex(raw, selection, options, state.baseLinks);
    state.patchedData = patched;
    return patched;
  } catch (error) {
    console.warn(`[did-you-know] Could not patch the content index: ${errorMessage(error)}`);
    return null;
  }
}

async function readFetchData(): Promise<unknown | null> {
  try {
    const promise = window.fetchData ?? (typeof fetchData !== "undefined" ? fetchData : null);
    if (promise === null || promise === undefined) {
      console.warn("[did-you-know] fetchData is not available; skipping graph patching");
      return null;
    }
    return await promise;
  } catch (error) {
    console.warn(`[did-you-know] Could not read the content index: ${errorMessage(error)}`);
    return null;
  }
}

/** Ensure the promise(s) Quartz's graph awaits produce patched data. */
export function installFetchDataPatch(
  options: ResolvedDidYouKnowOptions,
  state: ClientState,
): void {
  const candidates: Promise<unknown>[] = [];
  if (window.fetchData !== undefined) candidates.push(window.fetchData);
  if (typeof fetchData !== "undefined") candidates.push(fetchData);

  for (const original of candidates) {
    if (original === null || original === undefined) continue;
    if (state.patchedPromises.has(original)) continue;
    state.patchedPromises.add(original);

    // Replace window.fetchData when it is the original so window consumers get
    // the patched value directly; the bare global (used by core Quartz) cannot
    // be reassigned, so the chained reaction also patches that object in place.
    const patched = original.then((data) => patchRawJson(data, options, state) ?? data);
    void patched;
    if (window.fetchData === original) window.fetchData = patched;
  }
}

export async function ensurePatchedData(
  options: ResolvedDidYouKnowOptions,
  state: ClientState,
): Promise<GraphData | null> {
  if (state.patchedData !== null) return state.patchedData;
  await ensureSelection(options, state);
  if (!state.factsOk) return null;
  const raw = await readFetchData();
  if (raw === null) return null;
  return patchRawJson(raw, options, state);
}
