import type { Viewport } from "next";

/** Browser chrome (address bar, overscroll) matches the page by day and at night. */
export const themeViewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0F131A" },
  ],
  colorScheme: "light dark",
};
