// Display settings live as data attributes on <html> and are saved in localStorage.
// The colours for each accent are in src/app/globals.scss.
export const accents = [
  { id: "violet", label: "Violet" },
  { id: "ocean", label: "Ocean" },
  { id: "emerald", label: "Emerald" },
  { id: "sunset", label: "Sunset" },
  { id: "rose", label: "Rose" },
] as const;

export type Setting = "theme" | "accent" | "motion";

// Runs before paint so saved settings (or the system theme) apply without a flash.
export const settingsScript = `(function(){var d=document.documentElement.dataset;try{["theme","accent","motion"].forEach(function(k){var v=localStorage.getItem(k);if(v)d[k]=v})}catch(e){}if(!d.theme)d.theme=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"})()`;

export function subscribeToSettings(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme", "data-accent", "data-motion"],
  });
  return () => observer.disconnect();
}

export function saveSetting(name: Setting, value: string) {
  document.documentElement.dataset[name] = value;
  try {
    localStorage.setItem(name, value);
  } catch {
    // Storage can be blocked; the setting still applies to this visit.
  }
}
