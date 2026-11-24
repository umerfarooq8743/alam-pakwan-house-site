export type Theme = "light" | "dark";
export const THEME_STORAGE_KEY = "aph-theme";

/** Light is the default; only an explicit saved choice switches to dark. */
export function resolveTheme(saved: string | null | undefined): Theme {
  return saved === "dark" ? "dark" : "light";
}

export function readStoredTheme(): Theme {
  try {
    return resolveTheme(window.localStorage.getItem(THEME_STORAGE_KEY));
  } catch {
    return "light";
  }
}

export function applyTheme(theme: Theme, { persist = true, animate = true } = {}) {
  const root = document.documentElement;
  if (animate) {
    root.classList.add("theme-transition");
    window.setTimeout(() => root.classList.remove("theme-transition"), 400);
  }
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
  if (persist) {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      /* storage blocked: theme still applies for this page view */
    }
  }
}

/** Inline script run before first paint to avoid a flash of the wrong theme. */
export const THEME_INIT_SCRIPT = `(function(){document.documentElement.classList.add("js");try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="dark"){document.documentElement.classList.add("dark");document.documentElement.style.colorScheme="dark"}}catch(e){}})()`;
