export const motionAllowed = "(prefers-reduced-motion: no-preference)";

export const motionReduced = "(prefers-reduced-motion: reduce)";

export function prefersReducedMotion() {
  return window.matchMedia(motionReduced).matches;
}
