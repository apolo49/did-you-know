export interface TextSegment {
  kind: "text";
  value: string;
}

export interface LinkSegment {
  kind: "link";
  /** Page target without any `#anchor`. */
  slug: string;
  /** Fragment kept on the rendered href, removed when building graph edges. */
  anchor?: string;
  /** Explicit label after the `|`, omitted when the author used `[[slug]]`. */
  label?: string;
}

export type MarkupSegment = TextSegment | LinkSegment;

/**
 * Parse the subset of Wikilink markup this plugin supports:
 *
 * - `[[slug]]`
 * - `[[slug|label]]`
 * - `[[slug#heading]]`
 * - `[[slug#heading|label]]`
 *
 * An unclosed `[[` (no closing `]]`) is plain text, as is an empty target
 * (`[[]]`, `[[#heading]]`). Parsing never resolves targets or builds DOM; the
 * renderer and graph patch do that against the content index.
 */
export function parseWikilinks(text: string): readonly MarkupSegment[] {
  const segments: MarkupSegment[] = [];
  let buffer = "";
  let index = 0;

  const flush = (): void => {
    if (buffer.length > 0) {
      segments.push({ kind: "text", value: buffer });
      buffer = "";
    }
  };

  while (index < text.length) {
    if (text.startsWith("[[", index)) {
      const close = text.indexOf("]]", index + 2);
      if (close === -1) {
        // Unclosed wikilink: treat everything from here as literal text.
        buffer += text.slice(index);
        index = text.length;
        break;
      }

      const parsed = parseLinkInner(text.slice(index + 2, close));
      if (parsed === null) {
        // Not a valid link (e.g. empty target); keep the literal source text.
        buffer += text.slice(index, close + 2);
        index = close + 2;
        continue;
      }

      flush();
      segments.push(parsed);
      index = close + 2;
      continue;
    }

    buffer += text.charAt(index);
    index++;
  }

  flush();
  return segments;
}

function parseLinkInner(inner: string): LinkSegment | null {
  const pipeIndex = inner.indexOf("|");
  const targetPart = pipeIndex === -1 ? inner : inner.slice(0, pipeIndex);
  const rawLabel = pipeIndex === -1 ? undefined : inner.slice(pipeIndex + 1);

  const hashIndex = targetPart.indexOf("#");
  const slugPart = hashIndex === -1 ? targetPart : targetPart.slice(0, hashIndex);
  const rawAnchor = hashIndex === -1 ? undefined : targetPart.slice(hashIndex + 1);

  const slug = slugPart.trim();
  if (slug.length === 0) return null;

  const label = rawLabel === undefined ? undefined : rawLabel.trim();
  const anchor = rawAnchor === undefined ? undefined : rawAnchor.trim();

  return {
    kind: "link",
    slug,
    // With exactOptionalPropertyTypes, only add optional keys when defined.
    ...(anchor !== undefined && anchor.length > 0 ? { anchor } : {}),
    ...(label !== undefined && label.length > 0 ? { label } : {}),
  };
}
