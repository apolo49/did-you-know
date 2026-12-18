import { parseUtcDay } from "./selection";
import type { PreparedFact } from "./types";

const PREFIX = "[did-you-know]";

function warn(message: string): void {
  console.warn(`${PREFIX} ${message}`);
}

export interface FactParseResult {
  readonly facts: readonly PreparedFact[];
  /** False when the file root is not an array (an empty-but-valid array is true). */
  readonly ok: boolean;
}

export interface FactFileEntry {
  readonly source: string;
  readonly facts: readonly PreparedFact[];
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function describeRaw(value: unknown): string {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  return typeof value;
}

/**
 * Validate one parsed JSON document (unknown, per the I/O boundary) into facts.
 *
 * Invalid entries are skipped with a warning naming the index/id; they never
 * throw. Duplicate ids keep the first occurrence in the array order. The root
 * must be an array, otherwise the whole file is rejected (ok: false).
 */
export function parseFactFile(raw: unknown, source: string): FactParseResult {
  if (!Array.isArray(raw)) {
    warn(`${source}: expected a JSON array of facts, got ${describeRaw(raw)}`);
    return { facts: [], ok: false };
  }

  const seen = new Set<string>();
  const facts: PreparedFact[] = [];

  raw.forEach((entry, index) => {
    const at = `${source}#${index}`;
    if (!isRecord(entry)) {
      warn(`${at}: skipping entry, expected an object`);
      return;
    }

    const id = entry.id;
    if (typeof id !== "string" || id.trim().length === 0) {
      warn(`${at}: skipping entry, "id" must be a non-empty string`);
      return;
    }
    // Trim the id so whitespace cannot create two ids that only differ by padding.
    const trimmedId = id.trim();

    const text = entry.text;
    if (typeof text !== "string" || text.trim().length === 0) {
      warn(`${at} (id "${trimmedId}"): skipping entry, "text" must be a non-empty string`);
      return;
    }

    if (entry.hidden !== undefined && typeof entry.hidden !== "boolean") {
      warn(`${at} (id "${trimmedId}"): skipping entry, "hidden" must be a boolean when present`);
      return;
    }

    let fromDay: number | undefined;
    if (entry.from !== undefined) {
      if (typeof entry.from !== "string") {
        warn(
          `${at} (id "${trimmedId}"): skipping entry, "from" must be an ISO date string YYYY-MM-DD`,
        );
        return;
      }
      const parsed = parseUtcDay(entry.from);
      if (parsed === undefined) {
        warn(
          `${at} (id "${trimmedId}"): skipping entry, "from" is not a valid UTC date (YYYY-MM-DD)`,
        );
        return;
      }
      fromDay = parsed;
    }

    if (seen.has(trimmedId)) {
      warn(`${at} (id "${trimmedId}"): duplicate id, keeping the first occurrence`);
      return;
    }
    seen.add(trimmedId);

    facts.push({
      id: trimmedId,
      text,
      ...(entry.hidden === undefined ? {} : { hidden: entry.hidden }),
      ...(fromDay === undefined ? {} : { fromDay }),
    });
  });

  return { facts, ok: true };
}

/**
 * Merge per-file facts in deterministic order (source order, then array order)
 * and keep the first fact for each id, warning about later duplicates.
 */
export function mergeFactFiles(entries: readonly FactFileEntry[]): readonly PreparedFact[] {
  const firstSeen = new Map<string, string>();
  const merged: PreparedFact[] = [];

  for (const entry of entries) {
    for (const fact of entry.facts) {
      const prior = firstSeen.get(fact.id);
      if (prior !== undefined) {
        warn(
          `duplicate id "${fact.id}": keeping the first entry from "${prior}", ignoring "${entry.source}"`,
        );
        continue;
      }
      firstSeen.set(fact.id, entry.source);
      merged.push(fact);
    }
  }

  return merged;
}
