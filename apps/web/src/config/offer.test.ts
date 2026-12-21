import { describe, expect, it } from "vitest";

import { LEGACY_SOLUTION_REDIRECTS, PILLARS, SOLUTIONS, isSolutionSlug, solutionsOf } from "./offer";

describe("offer in three pillars", () => {
  it("files every offering under one of the three pillars", () => {
    expect(PILLARS.map((p) => p.numeral)).toEqual(["I", "II", "III"]);
    expect(solutionsOf("ai-solutions")).toHaveLength(3);
    expect(solutionsOf("saas")).toHaveLength(2);
    expect(solutionsOf("academy")).toHaveLength(2);
    expect(SOLUTIONS).toHaveLength(7);
  });

  it("redirects every former solution to an existing offering", () => {
    for (const target of Object.values(LEGACY_SOLUTION_REDIRECTS)) {
      expect(isSolutionSlug(target)).toBe(true);
    }
  });
});
