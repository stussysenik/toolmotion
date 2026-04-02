import { useSyncExternalStore } from "react";
import type { MotionProps } from "motion/react";

import { getPattern, type PatternName, type PatternSpec } from "./patterns.js";

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export type PatternMotionInput = PatternName | PatternSpec;
export type PatternMotionMode = "default" | "reduced";

export interface ResolvePatternMotionOptions {
  reducedMotion?: boolean;
}

export interface ToolmotionMotionProps {
  initial: MotionProps["initial"];
  animate: MotionProps["animate"];
  exit?: MotionProps["exit"];
  transition?: MotionProps["transition"];
}

export interface ResolvedPatternMotion {
  mode: PatternMotionMode;
  pattern: PatternSpec;
  props: ToolmotionMotionProps;
}

function toPatternSpec(input: PatternMotionInput): PatternSpec {
  return typeof input === "string" ? getPattern(input) : input;
}

function toMotionProps(pattern: PatternSpec): ToolmotionMotionProps {
  return {
    initial: pattern.initial as MotionProps["initial"],
    animate: pattern.animate as MotionProps["animate"],
    exit: pattern.exit as MotionProps["exit"],
    transition: pattern.transition as MotionProps["transition"]
  };
}

function getServerMotionPreference(): boolean {
  return false;
}

function getSystemReducedMotionPreference(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return getServerMotionPreference();
  }

  return window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function subscribeToReducedMotionPreference(onStoreChange: () => void): () => void {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return () => {};
  }

  const mediaQueryList = window.matchMedia(REDUCED_MOTION_QUERY);
  const listener = () => onStoreChange();

  if (typeof mediaQueryList.addEventListener === "function") {
    mediaQueryList.addEventListener("change", listener);

    return () => mediaQueryList.removeEventListener("change", listener);
  }

  mediaQueryList.addListener(listener);

  return () => mediaQueryList.removeListener(listener);
}

export function resolvePatternMotion(
  input: PatternMotionInput,
  options: ResolvePatternMotionOptions = {}
): ResolvedPatternMotion {
  const basePattern = toPatternSpec(input);
  const useReducedMotion = Boolean(options.reducedMotion && basePattern.reducedMotion);
  const resolvedPattern = useReducedMotion
    ? {
        ...basePattern,
        ...basePattern.reducedMotion
      }
    : basePattern;

  return {
    mode: useReducedMotion ? "reduced" : "default",
    pattern: resolvedPattern,
    props: toMotionProps(resolvedPattern)
  };
}

export function usePatternMotion(
  input: PatternMotionInput,
  options: ResolvePatternMotionOptions = {}
): ResolvedPatternMotion {
  const systemReducedMotion = useSyncExternalStore(
    subscribeToReducedMotionPreference,
    getSystemReducedMotionPreference,
    getServerMotionPreference
  );

  return resolvePatternMotion(input, {
    reducedMotion: options.reducedMotion ?? systemReducedMotion
  });
}
