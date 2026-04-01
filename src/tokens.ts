export const durations = {
  instant: 0.08,
  micro: 0.12,
  fast: 0.16,
  base: 0.22,
  deliberate: 0.3,
  slow: 0.38
} as const;

export const easings = {
  standard: [0.2, 0, 0, 1],
  enter: [0.16, 1, 0.3, 1],
  exit: [0.4, 0, 1, 1],
  emphasize: [0.34, 1.2, 0.64, 1]
} as const;

export const distances = {
  micro: 4,
  small: 8,
  medium: 12,
  large: 18
} as const;

export const scale = {
  subtle: 0.985,
  panel: 0.99,
  dialog: 0.97
} as const;

export const blur = {
  enter: 6,
  exit: 4
} as const;

export const opacity = {
  hidden: 0,
  muted: 0.72,
  visible: 1
} as const;

