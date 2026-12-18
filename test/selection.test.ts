import { describe, expect, it } from "bun:test";
import {
  buildDeck,
  dayNumber,
  mixSeed,
  mulberry32,
  parseUtcDay,
  selectFacts,
  shuffle,
  sortFactsById,
} from "../src/selection";
import type { PreparedFact } from "../src/types";

const facts = (...ids: string[]): PreparedFact[] =>
  ids.map((id) => ({ id, text: `Text about ${id}` }));

const ids = (items: readonly PreparedFact[]): string[] => items.map((item) => item.id);

const sortedIds = (items: readonly PreparedFact[]): string[] => ids(items).sort();

const sortedStrings = (items: readonly string[]): string[] => [...items].sort();

const pool = facts("a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l");

describe("dayNumber", () => {
  it("uses UTC days, not local-time getters", () => {
    const utcEnd = new Date("2026-12-18T23:59:59.999Z");
    const nextUtcStart = new Date("2026-12-19T00:00:00.000Z");
    expect(dayNumber(utcEnd)).toBe(dayNumber(new Date("2026-12-18T00:00:00.000Z")));
    expect(dayNumber(nextUtcStart)).toBe(dayNumber(utcEnd) + 1);

    // 2026-12-18T23:59:59.999-05:00 is already 2026-12-19T04:59:59.999Z.
    const localEvening = new Date("2026-12-18T23:59:59.999-05:00");
    expect(dayNumber(localEvening)).toBe(dayNumber(nextUtcStart));
  });

  it("accepts epoch milliseconds and matches Date", () => {
    const date = new Date("2026-12-18T12:34:56.000Z");
    expect(dayNumber(date)).toBe(dayNumber(date.getTime()));
    expect(dayNumber(0)).toBe(0);
  });
});

describe("parseUtcDay", () => {
  it("parses valid UTC dates and rejects impossible ones", () => {
    expect(parseUtcDay("2026-12-18")).toBe(dayNumber(new Date("2026-12-18T00:00:00.000Z")));
    expect(parseUtcDay("2026-02-30")).toBeUndefined();
    expect(parseUtcDay("18-12-2026")).toBeUndefined();
    expect(parseUtcDay("2026-13-01")).toBeUndefined();
  });
});

describe("selection determinism and deck invariants", () => {
  const pool = facts("a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l");

  it("returns the same result for the same input", () => {
    const input = { facts: pool, now: new Date("2026-12-18T12:00:00.000Z"), factsPerDay: 5 };
    expect(ids(selectFacts(input).facts)).toEqual(ids(selectFacts(input).facts));
  });

  it("sorts by id so file order does not matter", () => {
    const reversed = [...pool].reverse();
    const now = new Date("2026-12-18T12:00:00.000Z");
    expect(ids(selectFacts({ facts: reversed, now, factsPerDay: 5 }).facts)).toEqual(
      ids(selectFacts({ facts: pool, now, factsPerDay: 5 }).facts),
    );
  });

  it("gives different days different slices within a cycle", () => {
    const now = (day: number) => new Date(day * 86_400_000);
    const day0 = selectFacts({ facts: pool, now: now(0), factsPerDay: 5 });
    const day1 = selectFacts({ facts: pool, now: now(1), factsPerDay: 5 });
    expect(day0.slot).not.toBe(day1.slot);
    expect(ids(day0.facts)).not.toEqual(ids(day1.facts));
  });

  it("never repeats a fact within one cycle", () => {
    const first = selectFacts({ facts: pool, now: new Date(0), factsPerDay: 5 });
    const cycleStart = first.cycle * first.daysPerCycle;
    const seen: string[] = [];
    for (let slot = 0; slot < first.daysPerCycle; slot++) {
      const selection = selectFacts({
        facts: pool,
        now: new Date((cycleStart + slot) * 86_400_000),
        factsPerDay: 5,
      });
      expect(selection.cycle).toBe(first.cycle);
      expect(selection.slot).toBe(slot);
      seen.push(...ids(selection.facts));
    }
    expect(new Set(seen).size).toBe(seen.length);
  });

  it("covers the first daysPerCycle * perDay deck facts exactly once across a cycle", () => {
    const first = selectFacts({ facts: pool, now: new Date(0), factsPerDay: 5 });
    const cycleStart = first.cycle * first.daysPerCycle;
    const expected = sortedIds(first.deck.slice(0, first.daysPerCycle * first.perDay));
    const seen: string[] = [];
    for (let slot = 0; slot < first.daysPerCycle; slot++) {
      const selection = selectFacts({
        facts: pool,
        now: new Date((cycleStart + slot) * 86_400_000),
        factsPerDay: 5,
      });
      seen.push(...ids(selection.facts));
    }
    expect(sortedStrings(seen)).toEqual(expected);
    expect(seen.length).toBe(expected.length);
  });

  it("uses all facts when N < factsPerDay", () => {
    const small = facts("a", "b", "c");
    const day0 = selectFacts({ facts: small, now: new Date(0), factsPerDay: 5 });
    const day1 = selectFacts({ facts: small, now: new Date(86_400_000), factsPerDay: 5 });
    expect(day0.perDay).toBe(3);
    expect(day0.daysPerCycle).toBe(1);
    expect(ids(day0.facts)).toEqual(["a", "b", "c"]);
    expect(ids(day1.facts)).toEqual(["a", "b", "c"]);
  });

  it("handles N = 1", () => {
    const one = facts("only");
    const selection = selectFacts({ facts: one, now: new Date(12345), factsPerDay: 5 });
    expect(selection.perDay).toBe(1);
    expect(selection.daysPerCycle).toBe(1);
    expect(ids(selection.facts)).toEqual(["only"]);
  });

  it("handles N = 0 without throwing", () => {
    const selection = selectFacts({ facts: [], now: new Date(0), factsPerDay: 5 });
    expect(selection.facts).toEqual([]);
    expect(selection.eligibleCount).toBe(0);
    expect(selection.perDay).toBe(0);
    expect(selection.deck).toEqual([]);
    expect(selection.sourcesLoaded).toBe(true);
  });

  it("filters hidden facts and facts before their from day", () => {
    const today = parseUtcDay("2026-12-18") ?? 0;
    const mixed: PreparedFact[] = [
      { id: "old", text: "old" },
      { id: "future", text: "future", fromDay: today + 10 },
      { id: "today", text: "today", fromDay: today },
      { id: "hidden", text: "hidden", hidden: true },
    ];
    const before = selectFacts({
      facts: mixed,
      now: new Date("2026-12-17T23:59:59.999Z"),
      factsPerDay: 10,
    });
    expect(ids(before.facts)).toEqual(["old"]);
    const after = selectFacts({
      facts: mixed,
      now: new Date("2026-12-18T00:00:00.000Z"),
      factsPerDay: 10,
    });
    expect(ids(after.facts).sort()).toEqual(["old", "today"]);
  });

  it("marks sources as not loaded when the caller says so", () => {
    const selection = selectFacts({
      facts: [],
      now: 0,
      factsPerDay: 5,
      sourcesLoaded: false,
    });
    expect(selection.sourcesLoaded).toBe(false);
  });
});

describe("deck memoisation and PRNG", () => {
  it("memoises decks per (cycle, N, salt)", () => {
    const cache = new Map<string, readonly PreparedFact[]>();
    const sorted = sortFactsById(pool);
    const first = buildDeck(sorted, 3, "salt", cache);
    const second = buildDeck(sorted, 3, "salt", cache);
    expect(second).toBe(first);
    expect(cache.size).toBe(1);
  });

  it("produces deterministic mulberry32 output in [0, 1)", () => {
    const a = mulberry32(12345);
    const b = mulberry32(12345);
    for (let index = 0; index < 100; index++) {
      const value = a();
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThan(1);
      expect(value).toBe(b());
    }
  });

  it("mixes the cycle into the seed so cycles differ", () => {
    expect(mixSeed(0, "")).not.toBe(mixSeed(1, ""));
    expect(mixSeed(0, "a")).not.toBe(mixSeed(0, "b"));
  });

  it("shuffle does not mutate its input and preserves the multiset", () => {
    const input = [...pool];
    const shuffled = shuffle(input, mulberry32(7));
    expect(input).toEqual(pool);
    expect([...shuffled].sort()).toEqual([...pool].sort());
  });
});
