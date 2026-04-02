import { renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { usePatternMotion } from "../../src/react";

function installMatchMedia(matches: boolean) {
  const mediaQueryList = {
    matches,
    media: "(prefers-reduced-motion: reduce)",
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn()
  };

  vi.stubGlobal("matchMedia", vi.fn(() => mediaQueryList));
}

describe("usePatternMotion", () => {
  beforeEach(() => {
    installMatchMedia(false);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("uses system reduced-motion preference by default", () => {
    installMatchMedia(true);

    const { result } = renderHook(() => usePatternMotion("toast"));

    expect(result.current.mode).toBe("reduced");
    expect(result.current.props.animate).toEqual(result.current.pattern.animate);
  });

  it("honors explicit reduced-motion overrides over system preference", () => {
    installMatchMedia(true);

    const { result } = renderHook(() =>
      usePatternMotion("toast", {
        reducedMotion: false
      })
    );

    expect(result.current.mode).toBe("default");
  });
});
