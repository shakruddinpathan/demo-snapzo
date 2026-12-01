// Light / dark switch. The sun icon morphs into a moon (animation in ThemeToggle.css).

import { useTheme } from "../hooks/useTheme";
import "./ThemeToggle.css";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
    >
      <svg className="sun-moon" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
        {/* The mask "bites" a circle out of the sun to make the crescent moon. */}
        <mask id="moon-bite">
          <rect x="-4" y="-4" width="32" height="32" fill="#fff" />
          <circle className="bite" cx="17" cy="7" r="5" fill="#000" />
        </mask>
        <circle className="core" cx="12" cy="12" r="5" fill="currentColor" mask="url(#moon-bite)" />
        <path
          className="rays"
          d="M12 1.5v2M12 20.5v2M1.5 12h2M20.5 12h2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M4.6 19.4 6 18M18 6l1.4-1.4"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}
