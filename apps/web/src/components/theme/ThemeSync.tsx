"use client";

import { useLayoutEffect } from "react";

import { applyTheme, resolveTheme, storedTheme, subscribeToSystemTheme, systemTheme, THEME_STORAGE_KEY } from "./theme";

/**
 * Keeps <html data-theme> right after the first paint:
 * - React resets the attributes of <html> when it rebuilds the root layout (switching language, and
 *   once in development under Strict Mode), so the theme is applied again on mount, before paint;
 * - until the visitor picks a mode, the site follows the system setting as it changes;
 * - a choice made in another tab applies here too.
 */
export function ThemeSync() {
  useLayoutEffect(() => {
    applyTheme(resolveTheme());
    const stopFollowingSystem = subscribeToSystemTheme(() => {
      if (!storedTheme()) applyTheme(systemTheme());
    });
    const onStorage = (event: StorageEvent) => {
      if (event.key === THEME_STORAGE_KEY) applyTheme(resolveTheme());
    };
    window.addEventListener("storage", onStorage);
    return () => {
      stopFollowingSystem();
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  return null;
}
