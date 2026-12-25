"use client";

import { useSyncExternalStore } from "react";
import { accents, saveSetting, subscribeToSettings } from "@/lib/theme";
import styles from "./ThemePicker.module.scss";

const getAccent = () => document.documentElement.dataset.accent ?? "violet";
const getMotion = () => document.documentElement.dataset.motion !== "off";

export default function ThemePicker() {
  const accent = useSyncExternalStore<string | null>(subscribeToSettings, getAccent, () => null);
  const motion = useSyncExternalStore(subscribeToSettings, getMotion, () => true);

  return (
    <>
      <button type="button" className={styles.trigger} popoverTarget="theme-picker" aria-label="Theme colour">
        <span className={styles.dot} />
      </button>
      <div id="theme-picker" popover="auto" className={styles.panel}>
        <fieldset>
          <legend>Theme colour</legend>
          {accents.map((a) => (
            <label key={a.id} data-accent={a.id} title={a.label}>
              <input
                type="radio"
                name="accent"
                value={a.id}
                checked={accent === a.id}
                onChange={() => saveSetting("accent", a.id)}
              />
              <span className={styles.dot} />
              <span className={styles.srOnly}>{a.label}</span>
            </label>
          ))}
        </fieldset>
        <label className={styles.motion}>
          <input
            type="checkbox"
            checked={motion}
            onChange={(e) => saveSetting("motion", e.target.checked ? "on" : "off")}
          />
          Animated background
        </label>
      </div>
    </>
  );
}
