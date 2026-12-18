/* eslint-disable no-restricted-syntax -- The nav listener is intentionally persistent for the page load: Quartz clears window.addCleanup callbacks per navigation and does not re-run body scripts, so a cleanup-registered listener would stop working after the first SPA navigation. The `bound` guard prevents duplicate registration. See ARCHITECTURE.md. */
import {
  ensurePatchedData,
  ensureSelection,
  installFetchDataPatch,
  installFetchInterceptor,
} from "./client-fetch";
import { currentPageSlug, getOptions, getState } from "./client-state";
import { renderFacts } from "./render";

const CONTAINER_ID = "did-you-know";

function removeAllChildren(container: HTMLElement): void {
  while (container.firstChild !== null) container.removeChild(container.firstChild);
}

function clearContainerIfPresent(): void {
  const container = document.getElementById(CONTAINER_ID);
  if (container !== null) removeAllChildren(container);
}

/**
 * Install the client for the current page load.
 *
 * The nav listener is intentionally persistent for the page load: Quartz 5.5
 * clears every window.addCleanup callback on each navigation and does not re-run
 * body scripts, so removing the listener there would disable SPA updates. The
 * `bound` guard makes a duplicate execution (the historical double-run bug)
 * a no-op instead of registering a second listener/fetch. `prenav` clears any
 * stale list so navigating away never leaves the previous day's facts behind.
 */
export function startClient(): void {
  const options = getOptions();
  const state = getState();

  installFetchInterceptor(options, state);
  installFetchDataPatch(options, state);

  if (state.bound) return;
  state.bound = true;

  const onNav = (): void => {
    void refresh();
  };
  const onPrenav = (): void => {
    clearContainerIfPresent();
  };

  // The listeners are intentionally persistent for the page load: Quartz clears
  // window.addCleanup callbacks on every navigation and does not re-run body
  // scripts, so a cleanup-registered listener would stop working after the
  // first SPA navigation. The `bound` guard prevents duplicate registration.
  document.addEventListener("nav", onNav);
  document.addEventListener("prenav", onPrenav);
  state.onNav = onNav;
  state.onPrenav = onPrenav;

  void refresh();
}

let refreshToken = 0;

async function refresh(): Promise<void> {
  const token = ++refreshToken;
  const options = getOptions();
  const state = getState();
  const slug = currentPageSlug();
  const container = document.getElementById(CONTAINER_ID);

  if (slug !== "index" || container === null) {
    if (container !== null) removeAllChildren(container);
    return;
  }

  const data = await ensurePatchedData(options, state);
  if (token !== refreshToken) return;
  if (data === null) {
    if (container !== null) removeAllChildren(container);
    return;
  }

  const selection = await ensureSelection(options, state);
  if (token !== refreshToken) return;

  renderFacts(container, selection.facts, data, slug, (factSlug) =>
    warnUnresolved(state, factSlug),
  );
}

function warnUnresolved(state: ReturnType<typeof getState>, slug: string): void {
  if (state.warnedSlugs.has(slug)) return;
  state.warnedSlugs.add(slug);
  console.warn(
    `[did-you-know] Unresolved wikilink "${slug}"; rendered it as plain text and omitted it from the graph.`,
  );
}
