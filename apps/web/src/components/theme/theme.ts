/**
 * Day and night mode. The page's theme is the `data-theme` attribute on <html> ("light" or "dark"),
 * which the colour roles in @virkum/ui read. The visitor's choice is kept in localStorage; until they
 * choose, the site follows the system setting.
 */
export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "virkum-theme";
const DARK_QUERY = "(prefers-color-scheme: dark)";
const CHANGE_EVENT = "virkum:theme";

/**
 * Runs in <head> while the HTML is parsed, so the first paint already has the right colours.
 * It must pick the same theme as `resolveTheme`.
 */
export const THEME_SCRIPT = `(function(){var t;try{t=localStorage.getItem("${THEME_STORAGE_KEY}")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("${DARK_QUERY}").matches?"dark":"light";document.documentElement.setAttribute("data-theme",t)})()`;

const isTheme = (value: unknown): value is Theme => value === "light" || value === "dark";

/** A choice made while storage is blocked (private browsing, strict settings) lasts until the tab closes. */
let unsavedChoice: Theme | null = null;

/** The visitor's choice, if they made one. */
export function storedTheme(): Theme | null {
  try {
    const value = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isTheme(value) ? value : unsavedChoice;
  } catch {
    return unsavedChoice;
  }
}

export const systemTheme = (): Theme => (window.matchMedia(DARK_QUERY).matches ? "dark" : "light");

/** The visitor's choice, or else the system setting. */
export const resolveTheme = (): Theme => storedTheme() ?? systemTheme();

/** The theme the page shows now. */
export const currentTheme = (): Theme =>
  document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";

/** Shows a theme and tells subscribers (the switch, 3D scenes with day and night colours). */
export function applyTheme(theme: Theme): void {
  const root = document.documentElement;
  if (root.getAttribute("data-theme") !== theme) root.setAttribute("data-theme", theme);
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

/** The visitor picked a mode: remember it and show it. */
export function chooseTheme(theme: Theme): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    unsavedChoice = theme;
  }
  applyTheme(theme);
}

export function subscribeToTheme(onChange: () => void): () => void {
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => window.removeEventListener(CHANGE_EVENT, onChange);
}

export function subscribeToSystemTheme(onChange: () => void): () => void {
  const query = window.matchMedia(DARK_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}
