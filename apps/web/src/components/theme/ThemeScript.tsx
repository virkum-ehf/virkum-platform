"use client";

import { THEME_SCRIPT } from "./theme";

/**
 * Put in <head>: sets day or night mode on <html> while the HTML is parsed, before the first paint
 * (Next.js guide "Preventing flash before hydration"). On the client it renders as text/plain, since
 * React never runs a script it inserts; ThemeSync covers the cases where React rebuilds <html>.
 */
export function ThemeScript() {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }}
    />
  );
}
