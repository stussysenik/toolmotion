import { blur, distances, durations, easings, opacity, scale } from "./tokens.js";
import { springs } from "./springs.js";

type MotionValue = number | string | readonly number[];
type MotionState = Record<string, MotionValue>;
type MotionTransition = Record<string, MotionValue | Record<string, MotionValue>>;

export interface PatternSpec {
  initial: MotionState;
  animate: MotionState;
  exit?: MotionState;
  transition?: MotionTransition;
  reducedMotion?: {
    initial?: MotionState;
    animate?: MotionState;
    exit?: MotionState;
    transition?: MotionTransition;
  };
  notes: string;
  useFor: string[];
}

export const patterns = {
  panel: {
    initial: { opacity: opacity.hidden, x: distances.medium, scale: scale.panel },
    animate: { opacity: opacity.visible, x: 0, scale: 1 },
    exit: { opacity: opacity.hidden, x: distances.small, scale: scale.panel },
    transition: {
      ...springs.panel,
      opacity: { duration: durations.fast, ease: easings.standard }
    },
    reducedMotion: {
      initial: { opacity: opacity.hidden },
      animate: { opacity: opacity.visible },
      exit: { opacity: opacity.hidden },
      transition: { duration: durations.micro, ease: easings.standard }
    },
    notes: "Use for inspectors, side panels, and secondary surfaces entering from an anchored edge.",
    useFor: ["inspector", "side panel", "split-view detail"]
  },
  commandMenu: {
    initial: {
      opacity: opacity.hidden,
      y: distances.small,
      scale: scale.dialog,
      filter: `blur(${blur.enter}px)`
    },
    animate: {
      opacity: opacity.visible,
      y: 0,
      scale: 1,
      filter: "blur(0px)"
    },
    exit: {
      opacity: opacity.hidden,
      y: distances.micro,
      scale: 0.985,
      filter: `blur(${blur.exit}px)`
    },
    transition: {
      ...springs.overlay,
      opacity: { duration: durations.fast, ease: easings.standard },
      filter: { duration: durations.base, ease: easings.enter }
    },
    reducedMotion: {
      initial: { opacity: opacity.hidden },
      animate: { opacity: opacity.visible },
      exit: { opacity: opacity.hidden },
      transition: { duration: durations.micro, ease: easings.standard }
    },
    notes: "Optimized for keyboard-opened overlays that must feel immediate and interruptible.",
    useFor: ["command palette", "quick switcher", "spotlight menu"]
  },
  inspector: {
    initial: { opacity: opacity.hidden, x: distances.large },
    animate: { opacity: opacity.visible, x: 0 },
    exit: { opacity: opacity.hidden, x: distances.medium },
    transition: {
      ...springs.panel,
      opacity: { duration: durations.fast, ease: easings.standard }
    },
    reducedMotion: {
      initial: { opacity: opacity.hidden },
      animate: { opacity: opacity.visible },
      exit: { opacity: opacity.hidden },
      transition: { duration: durations.micro, ease: easings.standard }
    },
    notes: "A calmer variant for detail panes that should feel anchored to selection changes.",
    useFor: ["selection detail", "properties panel", "metadata drawer"]
  },
  toast: {
    initial: { opacity: opacity.hidden, y: distances.small, scale: scale.subtle },
    animate: { opacity: opacity.visible, y: 0, scale: 1 },
    exit: { opacity: opacity.hidden, y: distances.micro, scale: scale.subtle },
    transition: {
      ...springs.productive,
      opacity: { duration: durations.fast, ease: easings.standard }
    },
    reducedMotion: {
      initial: { opacity: opacity.hidden },
      animate: { opacity: opacity.visible },
      exit: { opacity: opacity.hidden },
      transition: { duration: durations.micro, ease: easings.standard }
    },
    notes: "Notification motion should feel informative, not celebratory.",
    useFor: ["toast", "banner", "ephemeral success state"]
  },
  modal: {
    initial: {
      opacity: opacity.hidden,
      y: distances.medium,
      scale: scale.dialog,
      filter: `blur(${blur.enter}px)`
    },
    animate: { opacity: opacity.visible, y: 0, scale: 1, filter: "blur(0px)" },
    exit: {
      opacity: opacity.hidden,
      y: distances.small,
      scale: scale.dialog,
      filter: `blur(${blur.exit}px)`
    },
    transition: {
      ...springs.overlay,
      opacity: { duration: durations.fast, ease: easings.standard }
    },
    reducedMotion: {
      initial: { opacity: opacity.hidden },
      animate: { opacity: opacity.visible },
      exit: { opacity: opacity.hidden },
      transition: { duration: durations.micro, ease: easings.standard }
    },
    notes: "For decisive blocking moments. Keep exits quieter than enters.",
    useFor: ["dialog", "confirmation modal", "destructive action review"]
  },
  rowInsert: {
    initial: { opacity: opacity.hidden, y: distances.small, height: 0 },
    animate: { opacity: opacity.visible, y: 0, height: "auto" },
    exit: { opacity: opacity.hidden, y: distances.micro, height: 0 },
    transition: {
      duration: durations.base,
      ease: easings.enter,
      opacity: { duration: durations.fast, ease: easings.standard }
    },
    reducedMotion: {
      initial: { opacity: opacity.hidden },
      animate: { opacity: opacity.visible },
      exit: { opacity: opacity.hidden },
      transition: { duration: durations.micro, ease: easings.standard }
    },
    notes: "Useful for tables, list results, and activity feeds where continuity matters.",
    useFor: ["table row insert", "feed item add", "list filter result"]
  },
  inlineValidation: {
    initial: { opacity: opacity.hidden, y: distances.micro },
    animate: { opacity: opacity.visible, y: 0 },
    exit: { opacity: opacity.hidden, y: distances.micro },
    transition: {
      duration: durations.fast,
      ease: easings.standard
    },
    reducedMotion: {
      initial: { opacity: opacity.hidden },
      animate: { opacity: opacity.visible },
      exit: { opacity: opacity.hidden },
      transition: { duration: durations.micro, ease: easings.standard }
    },
    notes: "Validation should feel local and quiet. Avoid theatrical error motion in dense forms.",
    useFor: ["field help", "inline error", "assistive form text"]
  },
  progressSwap: {
    initial: { opacity: opacity.hidden, scale: scale.subtle },
    animate: { opacity: opacity.visible, scale: 1 },
    exit: { opacity: opacity.hidden, scale: scale.subtle },
    transition: {
      duration: durations.fast,
      ease: easings.standard
    },
    reducedMotion: {
      initial: { opacity: opacity.hidden },
      animate: { opacity: opacity.visible },
      exit: { opacity: opacity.hidden },
      transition: { duration: durations.micro, ease: easings.standard }
    },
    notes: "For status handoffs like idle -> running -> complete without drawing too much attention.",
    useFor: ["job status", "run state", "save state"]
  }
} satisfies Record<string, PatternSpec>;

export type PatternName = keyof typeof patterns;

export function getPattern(name: PatternName): PatternSpec {
  return patterns[name];
}
