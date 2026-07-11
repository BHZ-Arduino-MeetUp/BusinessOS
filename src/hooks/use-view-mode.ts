"use client";

import { useCallback, useSyncExternalStore } from "react";

export type ViewMode = "grid" | "list";

const STORAGE_KEY = "businessos:view-mode";
// Custom event so same-tab setters immediately notify this hook (the
// native `storage` event only fires in *other* tabs/windows).
const CHANGE_EVENT = "businessos:view-mode-change";

function isViewMode(value: string | null): value is ViewMode {
  return value === "grid" || value === "list";
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CHANGE_EVENT, callback);
  };
}

/**
 * Tracks the founder's preferred grid/list view and persists it to
 * `localStorage` so it's remembered across sections and reloads.
 *
 * Reads the external store via `useSyncExternalStore` rather than an
 * effect + `setState` (which the lint rules flag as cascading-render
 * prone) -- `getServerSnapshot` renders `defaultMode` during SSR/first
 * paint so there's no hydration mismatch.
 */
export function useViewMode(defaultMode: ViewMode = "grid") {
  const getSnapshot = useCallback(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isViewMode(stored) ? stored : defaultMode;
  }, [defaultMode]);

  const getServerSnapshot = useCallback(() => defaultMode, [defaultMode]);

  const mode = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setMode = useCallback((next: ViewMode) => {
    window.localStorage.setItem(STORAGE_KEY, next);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }, []);

  return [mode, setMode] as const;
}
