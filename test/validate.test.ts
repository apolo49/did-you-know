import { afterEach, describe, expect, it, spyOn } from "bun:test";
import { parseUtcDay } from "../src/selection";
import { mergeFactFiles, parseFactFile } from "../src/validate";

const warn = spyOn(console, "warn").mockImplementation(() => {});

afterEach(() => {
  warn.mockClear();
});

describe("parseFactFile", () => {
  it("parses valid facts, including hidden and from", () => {
    const result = parseFactFile(
      [
        { id: "a", text: "One [[Places/X|the X]]" },
        { id: " padded ", text: "Two", hidden: true, from: "2026-01-02" },
      ],
      "facts.json",
    );

    expect(result.ok).toBe(true);
    expect(result.facts.map((fact) => fact.id)).toEqual(["a", "padded"]);
    const expectedFrom = parseUtcDay("2026-01-02") ?? 0;
    expect(result.facts[1]).toEqual({
      id: "padded",
      text: "Two",
      hidden: true,
      fromDay: expectedFrom,
    });
  });

  it("skips invalid entries with warnings that name the index/id", () => {
    const result = parseFactFile(
      [
        { id: "ok", text: "ok" },
        { id: "", text: "empty id" },
        { id: "notext", text: "" },
        { id: "badhidden", text: "x", hidden: "yes" },
        { id: "badfrom", text: "x", from: "2026-02-30" },
        { id: "numericfrom", text: "x", from: 20260101 },
        "not an object",
        null,
      ],
      "facts.json",
    );

    expect(result.ok).toBe(true);
    expect(result.facts.map((fact) => fact.id)).toEqual(["ok"]);
    expect(warn).toHaveBeenCalledTimes(7);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining("facts.json#1"));
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('(id "notext")'));
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('(id "badhidden")'));
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('(id "badfrom")'));
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('(id "numericfrom")'));
    expect(warn).toHaveBeenCalledWith(expect.stringContaining("facts.json#5"));
    expect(warn).toHaveBeenCalledWith(expect.stringContaining("facts.json#6"));
  });

  it("keeps the first duplicate id within a file and warns", () => {
    const result = parseFactFile(
      [
        { id: "dup", text: "first" },
        { id: "dup", text: "second" },
      ],
      "facts.json",
    );

    expect(result.facts.map((fact) => fact.text)).toEqual(["first"]);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining("duplicate id"));
  });

  it("rejects a non-array root and warns", () => {
    const result = parseFactFile({ facts: [] }, "facts.json");
    expect(result.ok).toBe(false);
    expect(result.facts).toEqual([]);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining("expected a JSON array"));
  });

  it("accepts an empty array", () => {
    const result = parseFactFile([], "facts.json");
    expect(result.ok).toBe(true);
    expect(result.facts).toEqual([]);
  });
});

describe("mergeFactFiles", () => {
  it("keeps the first fact for duplicate ids across files and warns", () => {
    const merged = mergeFactFiles([
      {
        source: "a.json",
        facts: [
          { id: "x", text: "A" },
          { id: "y", text: "Y" },
        ],
      },
      {
        source: "b.json",
        facts: [
          { id: "x", text: "B" },
          { id: "z", text: "Z" },
        ],
      },
    ]);

    expect(merged.map((fact) => fact.id)).toEqual(["x", "y", "z"]);
    expect(merged.find((fact) => fact.id === "x")?.text).toBe("A");
    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining('keeping the first entry from "a.json"'),
    );
  });
});
