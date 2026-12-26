import { useSyncExternalStore } from "react";

/** Pausa das animações decorativas, compartilhada pela Navbar e pela Hero. */
let paused = false;
const listeners = new Set<() => void>();

export function setPaused(value: boolean) {
  paused = value;
  listeners.forEach((listener) => listener());
}

export function subscribePaused(listener: () => void) {
  listeners.add(listener);
  return () => void listeners.delete(listener);
}

export const isPaused = () => paused;

export const usePaused = () => useSyncExternalStore(subscribePaused, isPaused, () => false);
