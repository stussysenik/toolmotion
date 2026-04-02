import { describe, expect, it } from "vitest";

import { getPattern } from "../../src/index.js";
import { resolvePatternMotion } from "../../src/react";

describe("resolvePatternMotion", () => {
  it("resolves default motion props from a pattern name", () => {
    const resolved = resolvePatternMotion("commandMenu");
    const pattern = getPattern("commandMenu");

    expect(resolved.mode).toBe("default");
    expect(resolved.pattern).toEqual(pattern);
    expect(resolved.props.animate).toEqual(pattern.animate);
    expect(resolved.props.exit).toEqual(pattern.exit);
  });

  it("resolves reduced-motion props from an explicit pattern spec", () => {
    const pattern = getPattern("panel");
    const resolved = resolvePatternMotion(pattern, { reducedMotion: true });

    expect(resolved.mode).toBe("reduced");
    expect(resolved.pattern.animate).toEqual(pattern.reducedMotion?.animate);
    expect(resolved.props.transition).toEqual(pattern.reducedMotion?.transition);
  });
});
