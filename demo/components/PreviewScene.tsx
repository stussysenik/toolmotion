import { AnimatePresence, motion } from "motion/react";

import type { PatternSpec } from "../../src/index.js";
import type { StoryCatalogEntry } from "../lib/story-catalog";

interface PreviewSceneProps {
  motionSpec: PatternSpec;
  replayKey: number;
  story: StoryCatalogEntry;
}

type MotionElementProps = {
  spec: PatternSpec;
  className?: string;
  children: React.ReactNode;
};

function MotionElement({ spec, className, children }: MotionElementProps) {
  return (
    <motion.div
      animate={spec.animate as never}
      className={className}
      exit={spec.exit as never}
      initial={spec.initial as never}
      transition={spec.transition as never}
    >
      {children}
    </motion.div>
  );
}

function PanelScene({ story, motionSpec }: PreviewSceneProps) {
  return (
    <div className="scene scene-panel">
      <div className="scene-topbar">
        <span>workflow board</span>
        <span>{story.surfaceLabel}</span>
      </div>
      <div className="scene-split">
        <div className="scene-board">
          <div className="scene-board-card strong">
            <span className="eyebrow">Pinned run</span>
            <strong>Deploy 18.42</strong>
            <p>Latency recovered after cache warmup.</p>
          </div>
          <div className="scene-board-card">
            <span className="eyebrow">Open tasks</span>
            <ul className="mini-list">
              <li>Verify token rollout</li>
              <li>Review canary traffic</li>
              <li>Publish incident note</li>
            </ul>
          </div>
        </div>
        <AnimatePresence initial={false} mode="wait">
          <MotionElement className="floating-panel" key={`panel-${story.patternName}`} spec={motionSpec}>
            <span className="eyebrow">Context</span>
            <h3>{story.surfaceLabel}</h3>
            <p>{story.preview.notes}</p>
            <div className="token-grid">
              {story.highlights.map((highlight) => (
                <span key={highlight}>{highlight}</span>
              ))}
            </div>
          </MotionElement>
        </AnimatePresence>
      </div>
    </div>
  );
}

function CommandMenuScene({ story, motionSpec }: PreviewSceneProps) {
  return (
    <div className="scene scene-overlay">
      <div className="scene-topbar">
        <span>agent workspace</span>
        <span>⌘K</span>
      </div>
      <div className="scene-overlay-background">
        <div className="overlay-columns">
          <div className="scene-board-card strong">
            <span className="eyebrow">Active draft</span>
            <strong>Spec sync rehearsal</strong>
            <p>12 open checkpoints across release and adapter work.</p>
          </div>
          <div className="scene-log">
            <span className="eyebrow">Recent actions</span>
            <ul className="mini-list">
              <li>Continue latest change</li>
              <li>Run visual pass</li>
              <li>Inspect reduced motion</li>
            </ul>
          </div>
        </div>
        <AnimatePresence initial={false} mode="wait">
          <MotionElement className="command-deck" key={`command-${story.patternName}`} spec={motionSpec}>
            <div className="command-header">
              <span className="command-chip">actions</span>
              <span className="command-hint">jump anywhere</span>
            </div>
            <strong className="command-title">Search commands, surfaces, and operators</strong>
            <div className="command-list">
              <div className="command-item selected">
                <span>Rollback production shard</span>
                <kbd>↩</kbd>
              </div>
              <div className="command-item">
                <span>Open job log</span>
                <kbd>G L</kbd>
              </div>
              <div className="command-item">
                <span>Toggle reduced motion</span>
                <kbd>⌥ R</kbd>
              </div>
            </div>
          </MotionElement>
        </AnimatePresence>
      </div>
    </div>
  );
}

function ToastScene({ story, motionSpec }: PreviewSceneProps) {
  return (
    <div className="scene scene-toast">
      <div className="scene-topbar">
        <span>sync monitor</span>
        <span>{story.surfaceLabel}</span>
      </div>
      <div className="scene-toast-grid">
        <div className="scene-board-card strong">
          <span className="eyebrow">Replication</span>
          <strong>92.4%</strong>
          <p>Background sync is processing 24 queued updates.</p>
        </div>
        <div className="toast-stack">
          <div className="toast-shell">
            <span className="eyebrow">previous</span>
            <strong>Audit snapshot exported</strong>
          </div>
          <AnimatePresence initial={false} mode="wait">
            <MotionElement className="toast-shell active" key={`toast-${story.patternName}`} spec={motionSpec}>
              <span className="eyebrow">current</span>
              <strong>Workspace snapshot refreshed</strong>
              <p>{story.preview.notes}</p>
            </MotionElement>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function ModalScene({ story, motionSpec }: PreviewSceneProps) {
  return (
    <div className="scene scene-modal">
      <div className="scene-topbar">
        <span>rollback control</span>
        <span>review required</span>
      </div>
      <div className="scene-overlay-background">
        <div className="scene-board-card strong muted">
          <span className="eyebrow">Pending action</span>
          <strong>Rollback edge cache cluster</strong>
          <p>This action will interrupt live sessions in three regions.</p>
        </div>
        <AnimatePresence initial={false} mode="wait">
          <MotionElement className="modal-card" key={`modal-${story.patternName}`} spec={motionSpec}>
            <span className="eyebrow">Final confirmation</span>
            <h3>Confirm rollback</h3>
            <p>{story.preview.notes}</p>
            <div className="modal-actions">
              <button className="ghost-button" type="button">
                Cancel
              </button>
              <button className="danger-button" type="button">
                Confirm rollback
              </button>
            </div>
          </MotionElement>
        </AnimatePresence>
      </div>
    </div>
  );
}

function RowInsertScene({ story, motionSpec }: PreviewSceneProps) {
  return (
    <div className="scene scene-rows">
      <div className="scene-topbar">
        <span>incident queue</span>
        <span>live feed</span>
      </div>
      <div className="table-shell">
        <div className="table-row muted">
          <span>SEV-3</span>
          <span>Auth retries spiking</span>
          <span>triaged</span>
        </div>
        <AnimatePresence initial={false} mode="wait">
          <MotionElement className="table-row hot" key={`row-${story.patternName}`} spec={motionSpec}>
            <span>SEV-1</span>
            <span>Payment token refresh failing</span>
            <span>new</span>
          </MotionElement>
        </AnimatePresence>
        <div className="table-row muted">
          <span>SEV-4</span>
          <span>Webhook backlog clearing</span>
          <span>stable</span>
        </div>
      </div>
      <p className="scene-caption">{story.preview.notes}</p>
    </div>
  );
}

function ValidationScene({ story, motionSpec }: PreviewSceneProps) {
  return (
    <div className="scene scene-form">
      <div className="scene-topbar">
        <span>runbook editor</span>
        <span>parameter safety</span>
      </div>
      <div className="form-shell">
        <label className="field-shell">
          <span className="field-label">Concurrency ceiling</span>
          <input defaultValue="4800" name="concurrency" readOnly />
        </label>
        <AnimatePresence initial={false} mode="wait">
          <MotionElement className="validation-card" key={`validation-${story.patternName}`} spec={motionSpec}>
            <strong>Value exceeds safe threshold</strong>
            <p>{story.preview.notes}</p>
          </MotionElement>
        </AnimatePresence>
      </div>
    </div>
  );
}

function ProgressScene({ story, motionSpec }: PreviewSceneProps) {
  return (
    <div className="scene scene-progress">
      <div className="scene-topbar">
        <span>batch orchestrator</span>
        <span>handoff lane</span>
      </div>
      <div className="progress-card">
        <span className="eyebrow">Current run</span>
        <h3>Rebuild vector index</h3>
        <p>{story.useCase}</p>
        <div className="status-lane">
          <span className="status-chip muted">running</span>
          <AnimatePresence initial={false} mode="wait">
            <MotionElement className="status-chip live" key={`progress-${story.patternName}`} spec={motionSpec}>
              verifying
            </MotionElement>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export function PreviewScene({ motionSpec, replayKey, story }: PreviewSceneProps) {
  const keyedProps = {
    motionSpec,
    replayKey,
    story
  };

  return (
    <div className="preview-frame" key={`${story.patternName}-${replayKey}`}>
      {story.preview.kind === "anchored-panel" && <PanelScene {...keyedProps} />}
      {story.preview.kind === "command-menu" && <CommandMenuScene {...keyedProps} />}
      {story.preview.kind === "inspector" && <PanelScene {...keyedProps} />}
      {story.preview.kind === "toast-stack" && <ToastScene {...keyedProps} />}
      {story.preview.kind === "modal-review" && <ModalScene {...keyedProps} />}
      {story.preview.kind === "row-insert" && <RowInsertScene {...keyedProps} />}
      {story.preview.kind === "inline-validation" && <ValidationScene {...keyedProps} />}
      {story.preview.kind === "progress-swap" && <ProgressScene {...keyedProps} />}
    </div>
  );
}
