import { createSlugResolver } from "./slugs";
import type { GraphData, PreparedFact } from "./types";

function removeAllChildren(container: HTMLElement): void {
  while (container.firstChild !== null) container.removeChild(container.firstChild);
}

/**
 * Replace the container's children with a <ul> of <li>s for the given facts.
 *
 * Built entirely with createElement/textContent (no innerHTML): fact text and
 * labels are untrusted, and wikilinks become anchors only when the target
 * exists in the content index. Re-running replaces the list rather than
 * appending, so SPA re-renders are idempotent.
 */
export function renderFacts(
  container: HTMLElement,
  facts: readonly PreparedFact[],
  data: GraphData,
  currentSlug: string,
  warnUnresolved: (slug: string) => void,
): void {
  removeAllChildren(container);
  if (facts.length === 0) return;

  const resolver = createSlugResolver(data, currentSlug, warnUnresolved);
  const list = document.createElement("ul");

  for (const fact of facts) {
    const item = document.createElement("li");
    for (const segment of resolver.resolve(fact.text)) {
      if (segment.kind === "text") {
        item.appendChild(document.createTextNode(segment.value));
        continue;
      }

      const link = document.createElement("a");
      link.setAttribute("href", segment.href);
      link.className = "internal internal-link";
      link.setAttribute("data-slug", segment.slug);
      link.textContent = segment.label;
      item.appendChild(link);
    }
    list.appendChild(item);
  }

  container.appendChild(list);
}
