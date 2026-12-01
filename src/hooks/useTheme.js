import { useSyncExternalStore } from "react";

const STORAGE_KEY = "snapzo-theme";

// The single source of truth for the theme is the `data-theme` attribute on <html>.
// A tiny script in index.html sets it from localStorage before the first paint (no flash).
// useSyncExternalStore lets React read that attribute and re-render when it changes.

const readTheme = () => document.documentElement.dataset.theme || "light";
const readThemeOnServer = () => "light"; // the pre-rendered HTML is always light

function subscribe(onChange) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, readTheme, readThemeOnServer);

  function toggleTheme() {
    const next = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;

    root.classList.add("theme-switching"); // enables the colour cross-fade in motion.css
    root.dataset.theme = next;
    setTimeout(() => root.classList.remove("theme-switching"), 500);

    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Storage can be blocked (e.g. private mode); the theme still works for this visit.
    }
  }

  return { theme, toggleTheme };
}
