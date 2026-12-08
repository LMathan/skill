"use client";

import { useSyncExternalStore } from "react";

export type LoadingPhase =
  | "IDLE"
  | "PREPARING"
  | "DOWNLOADING"
  | "DECODING"
  | "PARSING"
  | "INITIALIZING"
  | "COMPILING"
  | "RENDERING"
  | "READY"
  | "ERROR";

export interface LoadingSnapshot {
  phase: LoadingPhase;
  progress: number;
  message: string;
  assetsLoaded: number;
  assetsTotal: number;
  error: string | null;
  sceneObjectCount: number;
  firstFrameRendered: boolean;
}

const INITIAL_SNAPSHOT: LoadingSnapshot = {
  phase: "IDLE",
  progress: 0,
  message: "Preparing 3D campus...",
  assetsLoaded: 0,
  assetsTotal: 0,
  error: null,
  sceneObjectCount: 0,
  firstFrameRendered: false,
};

let snapshot: LoadingSnapshot = { ...INITIAL_SNAPSHOT };
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) {
    listener();
  }
}

export const loadingStateManager = {
  getSnapshot(): LoadingSnapshot {
    return snapshot;
  },

  subscribe(listener: () => void): () => void {
    listeners.add(listener);
    return () => listeners.delete(listener);
  },

  reset(): void {
    snapshot = { ...INITIAL_SNAPSHOT };
    emit();
  },

  setPhase(
    phase: LoadingPhase,
    progress: number,
    message?: string,
    extra?: Partial<LoadingSnapshot>
  ): void {
    const clamped = Math.max(0, Math.min(100, Math.round(progress)));
    // Never move backward unless resetting or entering ERROR
    const nextProgress =
      phase === "ERROR" ? snapshot.progress : Math.max(snapshot.progress, clamped);

    snapshot = {
      ...snapshot,
      ...extra,
      phase,
      progress: phase === "READY" ? 100 : Math.min(99, nextProgress),
      message: message ?? snapshot.message,
    };
    emit();
  },

  setError(error: string): void {
    snapshot = {
      ...snapshot,
      phase: "ERROR",
      error,
      message: "Failed to load 3D campus environment.",
    };
    emit();
  },
};

export function useLoadingState(): LoadingSnapshot {
  return useSyncExternalStore(
    loadingStateManager.subscribe,
    loadingStateManager.getSnapshot,
    () => INITIAL_SNAPSHOT
  );
}
