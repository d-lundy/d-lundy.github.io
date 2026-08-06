import { MoonIcon, SunIcon } from "@phosphor-icons/react";
import { useSyncExternalStore } from "react";

const STORAGE_KEY = "dl_theme";

/**
 * The theme is owned by the DOM: the inline script in base-layout.astro sets
 * the `light` class on <html> before first paint. React subscribes to it rather
 * than duplicating it in component state, so the button stays correct even if
 * the class is changed elsewhere.
 */
const subscribe = (onStoreChange: () => void) => {
  const observer = new MutationObserver(onStoreChange);
  observer.observe(document.documentElement, {
    attributeFilter: ["class"],
    attributes: true,
  });
  return () => {
    observer.disconnect();
  };
};

const getSnapshot = () => document.documentElement.classList.contains("light");

// Server render has no DOM; the pre-paint script corrects this before hydration.
const getServerSnapshot = () => false;

const ThemeToggle = () => {
  const isLight = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggle = () => {
    const nowLight = document.documentElement.classList.toggle("light");
    try {
      localStorage.setItem(STORAGE_KEY, nowLight ? "light" : "dark");
    } catch {
      /* localStorage unavailable (private mode) - theme still applies for this page. */
    }
  };

  return (
    <button
      aria-pressed={isLight}
      className="theme-toggle"
      id="theme-toggle"
      onClick={toggle}
      title={isLight ? "Switch to dark theme" : "Switch to light theme"}
      type="button"
    >
      <span className="sr-only">Toggle theme</span>
      {isLight ? <SunIcon size={17} /> : <MoonIcon size={17} />}
    </button>
  );
};

export default ThemeToggle;
