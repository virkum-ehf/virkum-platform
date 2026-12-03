/**
 * Night colours for the fields drawn on the navy panels (hero, steps, case study, quiz).
 *
 * By day the panels are navy and the fields use the defaults in field.ts. At night the panels take
 * the night panel colour (--color-panel in @virkum/ui tokens.css); the fog must be that same colour,
 * so the far columns fade into the panel instead of into navy.
 */
import type { FieldOptions } from "./field";

type PanelColours = Pick<FieldOptions, "fog" | "deep" | "bright" | "hemi" | "key" | "rim" | "glow" | "liftColor">;

/** Night palette for every panel field. */
export const NIGHT_PANEL = {
  fog: "#0B1233",
  deep: "#0B1340",
  bright: "#2742C9",
  hemi: 0.85,
  key: 1.35,
  rim: 1.35,
  glow: 5.5,
  liftColor: "#6F8DFF",
} as const satisfies PanelColours;

/** The quiz field is brighter than the others by day; it stays a step brighter at night. */
export const NIGHT_QUIZ = {
  deep: "#142070",
  bright: "#3F66F5",
} as const satisfies PanelColours;
