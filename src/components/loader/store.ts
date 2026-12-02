import { useSyncExternalStore } from "react";

/** Lets the loading screen and the 3D hero tell each other where they are. */
const state = { sceneReady: false, revealed: false };
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function mark(key: keyof typeof state) {
  state[key] = true;
  listeners.forEach((listener) => listener());
}

export const markSceneReady = () => mark("sceneReady");
export const markRevealed = () => mark("revealed");
export const isSceneReady = () => state.sceneReady;

/** True once the loading screen starts to lift. */
export function useRevealed() {
  return useSyncExternalStore(
    subscribe,
    () => state.revealed,
    () => false,
  );
}
