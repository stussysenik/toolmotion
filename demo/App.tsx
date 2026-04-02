import { startTransition, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

import type { PatternName } from "../src/index.js";
import { usePatternMotion } from "../src/react.js";
import { PreviewScene } from "./components/PreviewScene";
import {
  getPlayablePatternNames,
  getStoryByPattern
} from "./lib/story-catalog";

const playablePatternNames = getPlayablePatternNames();

/* Jakub Krehel enter recipe: opacity + translateY + blur */
const fadeUp = {
  hidden: { opacity: 0, y: 8, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { type: "spring", duration: 0.45, bounce: 0 }
  }
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } }
};

export function App() {
  const [selectedPatternName, setSelectedPatternName] = useState<PatternName>("commandMenu");
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  const activeStory = useMemo(
    () => getStoryByPattern(selectedPatternName),
    [selectedPatternName]
  );
  const activeMotion = usePatternMotion(activeStory.patternName, {
    reducedMotion: prefersReducedMotion
  });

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
    <motion.main
      className="app-shell"
      initial="hidden"
      animate="show"
      variants={stagger}
    >
      <motion.header className="hero-strip" variants={fadeUp}>
        <div>
          <p className="kicker">toolmotion</p>
          <h1>Motion for dense software.</h1>
        </div>
        <p className="hero-copy">
          Semantic patterns staged in working surfaces — test the motion,
          not just read about it.
        </p>
      </motion.header>

      <motion.div className="workbench-layout" variants={stagger}>
        <motion.aside
          className="pattern-rail"
          aria-label="Pattern navigation"
          variants={fadeUp}
        >
          <div className="rail-header">
            <span className="kicker">patterns</span>
            <p>Each preview is grounded in a real tool workflow.</p>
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
        </motion.aside>

        <motion.section className="preview-column" variants={fadeUp}>
          <div className="preview-toolbar">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeStory.patternName}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
              >
                <p className="kicker">active preview</p>
                <h2>{activeStory.title}</h2>
              </motion.div>
            </AnimatePresence>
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
              motionProps={activeMotion.props}
              replayKey={replayKey}
              story={activeStory}
            />
          </div>
        </motion.section>

        <AnimatePresence mode="wait">
          <motion.aside
            className="detail-panel"
            key={selectedPatternName}
            initial={{ opacity: 0, y: 6, filter: "blur(4px)" }}
            animate={{
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              transition: { type: "spring", duration: 0.35, bounce: 0 }
            }}
            exit={{
              opacity: 0,
              y: -4,
              filter: "blur(4px)",
              transition: { duration: 0.15 }
            }}
          >
            <div className="detail-card">
              <p className="kicker">preview mode</p>
              <strong>Preview mode: {activeMotion.mode}</strong>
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
          </motion.aside>
        </AnimatePresence>
      </motion.div>
    </motion.main>
  );
}
