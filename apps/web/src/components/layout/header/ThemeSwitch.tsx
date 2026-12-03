"use client";

import { cn } from "@virkum/ui";
import { useTranslations } from "next-intl";

import { chooseTheme, currentTheme } from "@/components/theme/theme";
import { useTheme } from "@/components/theme/useTheme";

import styles from "./Header.module.css";

/** Night mode on or off. The visitor's choice is remembered on this device. */
export function ThemeSwitch({ className }: { className?: string }) {
  const t = useTranslations("header");
  const theme = useTheme();

  return (
    <button
      type="button"
      className={cn(styles.theme, className)}
      aria-pressed={theme ? theme === "dark" : undefined}
      aria-label={t("nightMode")}
      title={t("nightMode")}
      onClick={() => chooseTheme(currentTheme() === "dark" ? "light" : "dark")}
    >
      <MoonIcon />
      <SunIcon />
    </button>
  );
}

function MoonIcon() {
  return (
    <svg
      className={styles.moon}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 14.6A8.2 8.2 0 0 1 9.4 4 8.2 8.2 0 1 0 20 14.6Z" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg
      className={styles.sun}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.75v2M12 19.25v2M2.75 12h2M19.25 12h2M5.46 5.46l1.41 1.41M17.13 17.13l1.41 1.41M5.46 18.54l1.41-1.41M17.13 6.87l1.41-1.41" />
    </svg>
  );
}
