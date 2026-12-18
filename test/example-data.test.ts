import { describe, expect, it } from "bun:test";
import example from "../quartz/static/did-you-know.json";
import { parseFactFile } from "../src/validate";
import { parseUtcDay } from "../src/selection";

describe("example did-you-know data", () => {
  it("parses the shipped example without warnings", () => {
    const result = parseFactFile(example, "did-you-know.json");
    expect(result.ok).toBe(true);
    expect(result.facts.map((fact) => fact.id)).toEqual([
      "temple-rebuilt",
      "founding-oath",
      "great-fire",
      "wizard-spell",
      "missing-page",
      "future-fact",
      "hidden-fact",
      "two-links",
      "no-links",
      "malformed-markup",
    ]);
  });

  it("preserves hidden and from metadata", () => {
    const result = parseFactFile(example, "did-you-know.json");
    const hidden = result.facts.find((fact) => fact.id === "hidden-fact");
    const future = result.facts.find((fact) => fact.id === "future-fact");
    expect(hidden?.hidden).toBe(true);
    expect(future?.fromDay).toBe(parseUtcDay("2027-01-01"));
  });
});
