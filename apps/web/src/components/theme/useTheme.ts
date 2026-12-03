"use client";

import { useSyncExternalStore } from "react";

import { currentTheme, subscribeToTheme, type Theme } from "./theme";

/** The theme the page shows; `null` on the server and while hydrating (the HTML has no theme yet). */
export function useTheme(): Theme | null {
  return useSyncExternalStore(subscribeToTheme, currentTheme, () => null);
}
