export const springs = {
  productive: {
    type: "spring",
    stiffness: 460,
    damping: 36,
    mass: 0.9
  },
  panel: {
    type: "spring",
    stiffness: 420,
    damping: 34,
    mass: 0.95
  },
  overlay: {
    type: "spring",
    stiffness: 380,
    damping: 32,
    mass: 1
  },
  dragRelease: {
    type: "spring",
    stiffness: 520,
    damping: 28,
    mass: 0.85
  },
  emphasis: {
    type: "spring",
    stiffness: 560,
    damping: 30,
    mass: 0.8
  }
} as const;

