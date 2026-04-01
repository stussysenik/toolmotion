import { describe, expect, it } from "vitest";

import { patterns } from "../../src/index.js";
import {
  getPlayablePatternNames,
  getStoryByPattern,
  resolveStoryMotionMode,
  storyCatalog
} from "../../demo/lib/story-catalog";

describe("storyCatalog", () => {
  it("covers every exported core pattern", () => {
    expect(getPlayablePatternNames()).toEqual(Object.keys(patterns));
  });

  it("provides metadata and a preview scene for every story", () => {
    for (const name of getPlayablePatternNames()) {
      const story = getStoryByPattern(name);

      expect(story.patternName).toBe(name);
      expect(story.title.length).toBeGreaterThan(3);
      expect(story.summary.length).toBeGreaterThan(12);
      expect(story.surfaceLabel.length).toBeGreaterThan(3);
      expect(story.preview.kind.length).toBeGreaterThan(3);
      expect(story.preview.accentTone.length).toBeGreaterThan(3);
      expect(story.preview.notes.length).toBeGreaterThan(12);
    }
  });

  it("resolves reduced-motion previews without changing the selected story", () => {
    const story = storyCatalog.commandMenu;

    expect(resolveStoryMotionMode(story, false).mode).toBe("default");
    expect(resolveStoryMotionMode(story, true).mode).toBe("reduced");
    expect(resolveStoryMotionMode(story, true).pattern.animate).toEqual(
      story.pattern.reducedMotion?.animate
    );
  });
});
