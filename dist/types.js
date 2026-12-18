import { createRequire } from 'module';

createRequire(import.meta.url);

// src/types.ts
var defaultDidYouKnowOptions = {
  sources: ["did-you-know.json"],
  factsPerDay: 5,
  seedSalt: "",
  linkFactsTogether: false
};
var MAX_FACTS_PER_DAY = 100;
function resolveDidYouKnowOptions(userOptions = {}) {
  const options = {
    ...defaultDidYouKnowOptions,
    ...userOptions
  };
  if (userOptions.sources !== void 0) {
    if (!Array.isArray(userOptions.sources) || userOptions.sources.some((source) => typeof source !== "string" || source.trim() === "")) {
      console.warn(
        "[did-you-know] `sources` must be an array of non-empty file names; using the default."
      );
      options.sources = [...defaultDidYouKnowOptions.sources];
    } else {
      options.sources = [...userOptions.sources];
    }
  }
  if (userOptions.factsPerDay !== void 0) {
    const value = userOptions.factsPerDay;
    if (!Number.isFinite(value) || !Number.isInteger(value) || value < 1) {
      console.warn(
        `[did-you-know] Invalid factsPerDay ${String(value)}; expected a positive integer. Using ${defaultDidYouKnowOptions.factsPerDay}.`
      );
      options.factsPerDay = defaultDidYouKnowOptions.factsPerDay;
    } else if (value > MAX_FACTS_PER_DAY) {
      console.warn(
        `[did-you-know] factsPerDay ${value} exceeds the maximum of ${MAX_FACTS_PER_DAY}; clamping.`
      );
      options.factsPerDay = MAX_FACTS_PER_DAY;
    }
  }
  if (userOptions.seedSalt !== void 0 && typeof userOptions.seedSalt !== "string") {
    console.warn('[did-you-know] `seedSalt` must be a string; using the default ("").');
    options.seedSalt = defaultDidYouKnowOptions.seedSalt;
  }
  if (userOptions.linkFactsTogether !== void 0 && typeof userOptions.linkFactsTogether !== "boolean") {
    console.warn("[did-you-know] `linkFactsTogether` must be a boolean; using false.");
    options.linkFactsTogether = false;
  }
  return options;
}

export { defaultDidYouKnowOptions, resolveDidYouKnowOptions };
//# sourceMappingURL=types.js.map
//# sourceMappingURL=types.js.map