"use client";

import { useSyncExternalStore } from "react";
import { saveSetting, subscribeToSettings } from "@/lib/theme";
import styles from "./ThemeToggle.module.scss";

type Theme = "light" | "dark";

const getTheme = (): Theme =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light";

export default function ThemeToggle() {
  // The server doesn't know the theme; render nothing until the client reads it.
  const theme = useSyncExternalStore<Theme | null>(subscribeToSettings, getTheme, () => null);

  const toggle = () => saveSetting("theme", theme === "dark" ? "light" : "dark");

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={toggle}
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
    >
      {theme === null ? null : theme === "dark" ? (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4.5" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
        </svg>
      )}
    </button>
  );
}
