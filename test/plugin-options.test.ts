import { beforeEach, describe, expect, it } from "bun:test";
import { getBuildOptions, resolveComponentOptions } from "../src/build-options";
import { init } from "../src/plugin-options";

/**
 * Component-only plugins receive their config options through Quartz's init
 * hook. Depending on Quartz version/layout, the component constructor may be
 * called without arguments, so it must fall back to the resolved build options.
 * These tests cover that handoff without rendering.
 */
describe("component-only plugin options", () => {
  beforeEach(() => {
    init(undefined);
  });

  it("init stores merged and validated options", () => {
    init({ sources: ["campaign-2-facts.json"], factsPerDay: 10 });

    expect(getBuildOptions()).toMatchObject({
      sources: ["campaign-2-facts.json"],
      factsPerDay: 10,
    });
  });

  it("uses build options when the component is constructed without options", () => {
    init({ sources: ["campaign-2-facts.json"], factsPerDay: 10 });

    expect(resolveComponentOptions(undefined, getBuildOptions()).sources).toEqual([
      "campaign-2-facts.json",
    ]);
    expect(resolveComponentOptions({}, getBuildOptions()).sources).toEqual([
      "campaign-2-facts.json",
    ]);
  });

  it("prefers explicit component options and fills the rest from build options", () => {
    init({ sources: ["campaign-2-facts.json"], factsPerDay: 10 });

    expect(resolveComponentOptions({ sources: ["other.json"] }, getBuildOptions()).sources).toEqual(
      ["other.json"],
    );
    expect(resolveComponentOptions({ factsPerDay: 3 }, getBuildOptions()).factsPerDay).toBe(3);
    expect(resolveComponentOptions({ factsPerDay: 3 }, getBuildOptions()).sources).toEqual([
      "campaign-2-facts.json",
    ]);
  });

  it("falls back to defaults when init is not given options", () => {
    init(undefined);

    expect(getBuildOptions()).toMatchObject({
      sources: ["did-you-know.json"],
      factsPerDay: 5,
    });
    expect(resolveComponentOptions(undefined, getBuildOptions()).factsPerDay).toBe(5);
  });
});
