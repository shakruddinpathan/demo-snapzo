import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";

// Fonts are bundled with the site (no request to Google Fonts, which would block rendering).
// Each package only downloads the character sets the page actually uses.
import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import "@fontsource/cormorant-garamond/latin-500.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";

// Global styles: design tokens → base → motion. Each component imports its own CSS.
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/motion.css";

import App from "./App";

const root = document.getElementById("root");
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// In production the HTML is already pre-rendered (scripts/prerender.mjs), so React
// only attaches to it ("hydrate"). In `npm run dev` the page is empty and React renders it.
if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
