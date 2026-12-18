import type { PreparedFact } from "./types";

const MILLIS_PER_DAY = 86_400_000;

export interface SelectionInput {
  /** Validated facts (hidden/`from` may still be present; they are filtered here). */
  readonly facts: readonly PreparedFact[];
  /** "Today" — a Date or epoch milliseconds. The day is always computed in UTC. */
  readonly now: Date | number;
  /** Number of facts per day (validated by the plugin; > 0). */
  readonly factsPerDay: number;
  /** Optional string salt mixed into the deck seed. */
  readonly seedSalt?: string;
  /** False when every fact source failed to load; the graph patch must then skip. */
  readonly sourcesLoaded?: boolean;
  /** Optional per-page-lifetime memo keyed by (cycle, N, salt). */
  readonly deckCache?: Map<string, readonly PreparedFact[]>;
}

export interface Selection {
  readonly day: number;
  readonly facts: readonly PreparedFact[];
  readonly eligibleCount: number;
  readonly perDay: number;
  readonly cycle: number;
  readonly slot: number;
  readonly daysPerCycle: number;
  readonly deck: readonly PreparedFact[];
  readonly sourcesLoaded: boolean;
}

/**
 * UTC day number for a timestamp: whole days since the epoch, never local time.
 *
 * Using `Math.floor(epochMs / 86_400_000)` (instead of `getDate`/`getDay`) is what
 * makes visitors in different time zones see the same facts at the same instant.
 */
export function dayNumber(now: Date | number): number {
  const epochMs = typeof now === "number" ? now : now.getTime();
  return Math.floor(epochMs / MILLIS_PER_DAY);
}

/**
 * Parse a UTC calendar date (`YYYY-MM-DD`) into a day number.
 *
 * Returns undefined for malformed or impossible dates (e.g. 2026-02-30) so callers
 * can reject bad data instead of silently shifting the day.
 */
export function parseUtcDay(value: string): number | undefined {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
  const ms = Date.parse(`${value}T00:00:00.000Z`);
  if (Number.isNaN(ms)) return undefined;
  const date = new Date(ms);
  // Round-trip catches normalised impossible dates such as 2026-02-30.
  if (date.toISOString().slice(0, 10) !== value) return undefined;
  return Math.floor(ms / MILLIS_PER_DAY);
}

/** FNV-1a 32-bit string hash. Cheap, stable, and independent of locale. */
export function hashString32(value: string): number {
  let hash = 0x811c9dc5;
  for (let index = 0; index < value.length; index++) {
    hash ^= value.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

/**
 * Mix the cycle number into the salt hash to make each cycle's deck independent.
 *
 * The cycle is combined with `Math.imul` and folded twice so that cycle 0 and
 * cycle 1 (or any neighbouring cycles) do not produce correlated seeds. Never
 * seed with `cycle * constant`: small multiples of a constant collide badly.
 */
export function mixSeed(cycle: number, salt: string): number {
  let hash = hashString32(salt);
  hash = Math.imul(hash ^ cycle, 0x85ebca6b) >>> 0;
  hash = Math.imul(hash ^ (hash >>> 16), 0xc2b2ae35) >>> 0;
  return (hash ^ (hash >>> 13)) >>> 0;
}

/** mulberry32: small, fast, well-distributed 32-bit PRNG (https://github.com/mikolalysenko/mulberry32). */
export function mulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return (): number => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

const swap = <T>(array: T[], leftIndex: number, rightIndex: number): void => {
  const left = array[leftIndex];
  const right = array[rightIndex];
  if (left === undefined || right === undefined) {
    // The loop bounds guarantee both indices exist; failing loudly beats a silent
    // undefined entry in a deck that is used for rendering and graph edges.
    throw new Error(`Fisher-Yates index out of bounds: ${leftIndex}, ${rightIndex}`);
  }
  array[leftIndex] = left;
  array[rightIndex] = right;
};

/** Fisher-Yates shuffle (new array; input is not mutated). */
export function shuffle<T>(items: readonly T[], random: () => number): T[] {
  const result = items.slice();
  for (let index = result.length - 1; index > 0; index--) {
    const pick = Math.floor(random() * (index + 1));
    swap(result, index, pick);
  }
  return result;
}

/** Locale-independent id order: plain string comparison, no `localeCompare`. */
export function sortFactsById(facts: readonly PreparedFact[]): PreparedFact[] {
  return [...facts].sort((left, right) => {
    if (left.id < right.id) return -1;
    if (left.id > right.id) return 1;
    return 0;
  });
}

export function deckCacheKey(cycle: number, count: number, salt: string): string {
  return `${cycle}:${count}:${salt}`;
}

/**
 * Build (or memoise) the deck for a cycle.
 *
 * `sortedFacts` must already be sorted by id (`sortFactsById`), because the cache
 * key does not include the contents. The client passes a fixed fact list per page
 * load, so this holds; pure callers that reuse a cache must do the same.
 */
export function buildDeck(
  sortedFacts: readonly PreparedFact[],
  cycle: number,
  salt: string,
  cache: Map<string, readonly PreparedFact[]>,
): readonly PreparedFact[] {
  const key = deckCacheKey(cycle, sortedFacts.length, salt);
  const cached = cache.get(key);
  if (cached !== undefined) return cached;

  const deck = shuffle(sortedFacts, mulberry32(mixSeed(cycle, salt)));
  cache.set(key, deck);
  return deck;
}

/**
 * Select today's facts with a deterministic shuffled deck.
 *
 * The sorted eligible facts are shuffled once per (cycle, N, salt). A day shows a
 * non-overlapping slice of that deck. When N is not a multiple of perDay, the
 * trailing `N % perDay` facts are skipped in that cycle and re-enter the deck in
 * the next cycle.
 */
export function selectFacts(input: SelectionInput): Selection {
  const day = dayNumber(input.now);
  const sourcesLoaded = input.sourcesLoaded ?? true;

  const eligible = sortFactsById(
    input.facts.filter(
      (fact) => !fact.hidden && (fact.fromDay === undefined || day >= fact.fromDay),
    ),
  );

  const eligibleCount = eligible.length;
  if (eligibleCount === 0) {
    return {
      day,
      facts: [],
      eligibleCount: 0,
      perDay: 0,
      cycle: 0,
      slot: 0,
      daysPerCycle: 0,
      deck: [],
      sourcesLoaded,
    };
  }

  const perDay = Math.min(input.factsPerDay, eligibleCount);
  const daysPerCycle = Math.floor(eligibleCount / perDay);
  const cycle = Math.floor(day / daysPerCycle);
  // JS `%` is negative for negative days; normalise so pre-1970 days still map
  // to a valid slot.
  const slot = ((day % daysPerCycle) + daysPerCycle) % daysPerCycle;

  const cache = input.deckCache ?? new Map<string, readonly PreparedFact[]>();
  const deck = buildDeck(eligible, cycle, input.seedSalt ?? "", cache);
  const facts = deck.slice(slot * perDay, (slot + 1) * perDay);

  return {
    day,
    facts,
    eligibleCount,
    perDay,
    cycle,
    slot,
    daysPerCycle,
    deck,
    sourcesLoaded,
  };
}
