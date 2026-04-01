import { startTransition, useMemo, useState } from "react";

import type { PatternName } from "../src/index.js";
import { PreviewScene } from "./components/PreviewScene";
import {
  getPlayablePatternNames,
  getStoryByPattern,
  resolveStoryMotionMode
} from "./lib/story-catalog";

const playablePatternNames = getPlayablePatternNames();

export function App() {
  const [selectedPatternName, setSelectedPatternName] = useState<PatternName>("commandMenu");
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  const activeStory = useMemo(
    () => getStoryByPattern(selectedPatternName),
    [selectedPatternName]
  );
  const activeMotionMode = useMemo(
    () => resolveStoryMotionMode(activeStory, prefersReducedMotion),
    [activeStory, prefersReducedMotion]
  );

  function selectStory(name: PatternName) {
    startTransition(() => {
      setSelectedPatternName(name);
      setReplayKey((current) => current + 1);
    });
  }

  function replayStory() {
    setReplayKey((current) => current + 1);
  }

  return (
    <main className="app-shell">
      <header className="hero-strip">
        <div>
          <p className="kicker">toolmotion playground</p>
          <h1>Motion for dense software, shown in working surfaces.</h1>
        </div>
        <p className="hero-copy">
          This workbench uses the core package directly, then stages each pattern inside a
          product-like scene so the semantics can be tested instead of merely described.
        </p>
      </header>

      <div className="workbench-layout">
        <aside className="pattern-rail" aria-label="Pattern navigation">
          <div className="rail-header">
            <span className="kicker">patterns</span>
            <p>Choose a semantic pattern. Each preview is intentionally grounded in a serious tool workflow.</p>
          </div>
          <div className="pattern-list">
            {playablePatternNames.map((name) => {
              const story = getStoryByPattern(name);
              const isActive = activeStory.patternName === name;

              return (
                <button
                  aria-pressed={isActive}
                  className={`pattern-button${isActive ? " active" : ""}`}
                  key={name}
                  onClick={() => selectStory(name)}
                  type="button"
                >
                  <span className="pattern-button-title">{story.title}</span>
                  <span className="pattern-button-copy">{story.surfaceLabel}</span>
                </button>
              );
            })}
          </div>
        </aside>

        <section className="preview-column">
          <div className="preview-toolbar">
            <div>
              <p className="kicker">active preview</p>
              <h2>{activeStory.title}</h2>
            </div>
            <div className="toolbar-actions">
              <button
                aria-checked={prefersReducedMotion}
                className={`switch-button${prefersReducedMotion ? " active" : ""}`}
                onClick={() => setPrefersReducedMotion((current) => !current)}
                role="switch"
                type="button"
              >
                Reduced motion
              </button>
              <button className="replay-button" onClick={replayStory} type="button">
                Replay sequence
              </button>
            </div>
          </div>

          <div className="preview-stage-shell">
            <PreviewScene
              motionSpec={activeMotionMode.pattern}
              replayKey={replayKey}
              story={activeStory}
            />
          </div>
        </section>

        <aside className="detail-panel">
          <div className="detail-card">
            <p className="kicker">preview mode</p>
            <strong>Preview mode: {activeMotionMode.mode}</strong>
            <p>{activeStory.summary}</p>
          </div>
          <div className="detail-card">
            <p className="kicker">why it exists</p>
            <p>{activeStory.useCase}</p>
          </div>
          <div className="detail-card">
            <p className="kicker">surface notes</p>
            <p>{activeStory.preview.notes}</p>
            <span className="accent-note">{activeStory.preview.accentTone}</span>
          </div>
          <div className="detail-card">
            <p className="kicker">motion cues</p>
            <div className="highlight-list">
              {activeStory.highlights.map((highlight) => (
                <span key={highlight}>{highlight}</span>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
