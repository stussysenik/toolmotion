import {
  getPattern,
  patterns,
  type PatternName,
  type PatternSpec
} from "../../src/index.js";

export type PreviewKind =
  | "anchored-panel"
  | "command-menu"
  | "inspector"
  | "toast-stack"
  | "modal-review"
  | "row-insert"
  | "inline-validation"
  | "progress-swap";

export interface StoryPreview {
  kind: PreviewKind;
  accentTone: string;
  notes: string;
}

export interface StoryCatalogEntry {
  patternName: PatternName;
  pattern: PatternSpec;
  title: string;
  summary: string;
  surfaceLabel: string;
  useCase: string;
  preview: StoryPreview;
  highlights: string[];
}

export interface ResolvedStoryMotionMode {
  mode: "default" | "reduced";
  pattern: PatternSpec;
}

export const storyCatalog = {
  panel: {
    patternName: "panel",
    pattern: getPattern("panel"),
    title: "Panel",
    summary: "Anchored side panels that slide into dense workspaces without stealing the whole screen.",
    surfaceLabel: "Asset review lane",
    useCase: "A secondary detail surface opening from the right edge of an operations workspace.",
    preview: {
      kind: "anchored-panel",
      accentTone: "amber dock",
      notes: "Shows the panel as a supportive surface that keeps the primary table visible."
    },
    highlights: ["anchored edge", "quieter exit", "selection continuity"]
  },
  commandMenu: {
    patternName: "commandMenu",
    pattern: getPattern("commandMenu"),
    title: "Command Menu",
    summary: "A keyboard-first overlay for fast action search, switching, and interruption-friendly command flow.",
    surfaceLabel: "Operator command deck",
    useCase: "A command launcher over an AI tool workspace with quick filters and recent actions.",
    preview: {
      kind: "command-menu",
      accentTone: "signal cyan",
      notes: "The menu feels immediate, centered, and easy to dismiss while preserving surrounding context."
    },
    highlights: ["keyboard speed", "overlay restraint", "focus redirection"]
  },
  inspector: {
    patternName: "inspector",
    pattern: getPattern("inspector"),
    title: "Inspector",
    summary: "Calmer detail panes for selection-driven interfaces where the main canvas should remain stable.",
    surfaceLabel: "Run metadata inspector",
    useCase: "A detail inspector that updates with selection changes in a deployment run list.",
    preview: {
      kind: "inspector",
      accentTone: "mint trace",
      notes: "The detail pane is more reserved than a modal and stays clearly attached to selection."
    },
    highlights: ["anchored selection", "continuity", "low-drama reveal"]
  },
  toast: {
    patternName: "toast",
    pattern: getPattern("toast"),
    title: "Toast",
    summary: "Status toasts that inform the operator without becoming celebratory or noisy.",
    surfaceLabel: "Background sync notices",
    useCase: "Short-lived notices appearing over a live sync dashboard.",
    preview: {
      kind: "toast-stack",
      accentTone: "rose ember",
      notes: "The stack shows how ephemeral feedback can still feel polished and legible."
    },
    highlights: ["quiet notification", "fast settle", "low bounce"]
  },
  modal: {
    patternName: "modal",
    pattern: getPattern("modal"),
    title: "Modal",
    summary: "Decisive blocking moments for destructive review, approvals, or dangerous state changes.",
    surfaceLabel: "Destructive approval gate",
    useCase: "A review modal confirming a risky rollback in a production control room.",
    preview: {
      kind: "modal-review",
      accentTone: "copper alert",
      notes: "The modal reads as weighty, but still exits faster and quieter than it enters."
    },
    highlights: ["clear hierarchy", "decisive focus", "quiet exit"]
  },
  rowInsert: {
    patternName: "rowInsert",
    pattern: getPattern("rowInsert"),
    title: "Row Insert",
    summary: "Continuity-friendly row addition for tables, feeds, and activity logs where structure matters.",
    surfaceLabel: "Live issue queue",
    useCase: "A new high-priority incident arriving at the top of an active queue.",
    preview: {
      kind: "row-insert",
      accentTone: "voltage lime",
      notes: "The inserted row arrives with structural continuity instead of a flashy pop."
    },
    highlights: ["layout continuity", "structural motion", "dense list safety"]
  },
  inlineValidation: {
    patternName: "inlineValidation",
    pattern: getPattern("inlineValidation"),
    title: "Inline Validation",
    summary: "Local, quiet validation feedback that helps without turning routine form work into theater.",
    surfaceLabel: "Runbook field feedback",
    useCase: "A parameter form that reveals inline guidance while an operator edits critical values.",
    preview: {
      kind: "inline-validation",
      accentTone: "warning ochre",
      notes: "The message stays close to the field and avoids exaggerated error choreography."
    },
    highlights: ["local feedback", "minimal travel", "form restraint"]
  },
  progressSwap: {
    patternName: "progressSwap",
    pattern: getPattern("progressSwap"),
    title: "Progress Swap",
    summary: "Status handoffs for jobs and saves that acknowledge change without calling attention to themselves.",
    surfaceLabel: "Batch job state lane",
    useCase: "A pipeline tile swapping from running to verifying to complete states.",
    preview: {
      kind: "progress-swap",
      accentTone: "frost blue",
      notes: "The state chip transitions communicate progress while the surrounding card remains steady."
    },
    highlights: ["status handoff", "small emphasis", "steady container"]
  }
} satisfies Record<PatternName, StoryCatalogEntry>;

const playablePatternNames = Object.keys(patterns) as PatternName[];

export function getPlayablePatternNames(): PatternName[] {
  return playablePatternNames;
}

export function getStoryByPattern(name: PatternName): StoryCatalogEntry {
  return storyCatalog[name];
}

export function resolveStoryMotionMode(
  story: StoryCatalogEntry,
  prefersReducedMotion: boolean
): ResolvedStoryMotionMode {
  if (!prefersReducedMotion || !story.pattern.reducedMotion) {
    return {
      mode: "default",
      pattern: story.pattern
    };
  }

  return {
    mode: "reduced",
    pattern: {
      ...story.pattern,
      ...story.pattern.reducedMotion
    }
  };
}
