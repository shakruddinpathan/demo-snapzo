# Snapzo — landing page

A fast, responsive landing page for **Snapzo**, an on-demand photographer booking service:
pick a shoot type and a time, and the nearest free photographer comes to you.

Built with **React 18 + Vite**, plain CSS, and no UI or animation libraries.

| Lighthouse (mobile) | Before | After |
|---|---|---|
| Performance | 68 | **95** |
| Accessibility | 100 | **100** |
| Best practices | 100 | **100** |
| SEO | 92 | **100** |
| Largest Contentful Paint | 7.0 s | **2.6 s** |
| Page weight | 982 KB | **459 KB** |
| JavaScript (gzipped) | 100 KB | **50 KB** |

Desktop scores **100 / 100 / 100 / 100** (LCP 0.5 s).
Measured with Lighthouse 12 on a local production build (`npm run build && npm run preview`).

---

## Getting started

```bash
npm install
npm run dev       # development server at http://localhost:5173
npm run build     # production build in dist/ (pre-rendered, see below)
npm run preview   # serve the production build locally
npm run lint      # check the code with ESLint
npm run images    # re-create the optimised photos (only needed if photos change)
```

Deploy: push to GitHub and import the repo on [Vercel](https://vercel.com). `vercel.json` already
sets the build command and cache headers.

---

## Folder structure

```
snapzo/
├── index.html                 HTML shell: meta tags, favicon, theme script
├── public/                    files served as-is
│   ├── images/shoots/         optimised WebP photos (320, 480, 640 px wide)
│   ├── images/logo.webp
│   ├── favicon.png, apple-touch-icon.png, robots.txt
├── scripts/
│   ├── optimize-images.mjs    downloads the original photos and makes WebP sizes
│   └── prerender.mjs          build step: pre-renders HTML and inlines the CSS
└── src/
    ├── main.jsx               entry point: fonts, global styles, mounts React
    ├── entry-server.jsx       renders the page to HTML at build time
    ├── App.jsx                the page: header, five sections, footer
    ├── config.js              where links point (SITE_URL)
    ├── data/content.js        ALL text on the page, in one place
    ├── hooks/                 small reusable logic
    │   ├── useRevealOnScroll.js   fade sections in as they appear
    │   ├── useScrolled.js         "has the page scrolled?" (compact header)
    │   └── useTheme.js            light / dark theme
    ├── components/            reusable building blocks (each with its own CSS)
    │   ├── Header, Footer, ThemeToggle
    │   ├── Photo                  responsive, lazy-loaded image
    │   ├── Shutter                camera "capture" hover effect
    │   └── Icon                   inline SVG icons
    ├── sections/              one component per page section (each with its own CSS)
    │   ├── Hero, ShootTypes, HowItWorks, Pricing, Testimonials
    └── styles/
        ├── tokens.css         colours, fonts, radii — light and dark values
        ├── base.css           reset, typography, container, buttons
        └── motion.css         scroll-reveal animation, reduced-motion support
```

**Rules of thumb used throughout:**

- **Content is separate from code.** Changing wording, prices or testimonials only means editing
  `src/data/content.js`.
- **Each component owns its CSS.** `Hero.jsx` imports `Hero.css`; class names are prefixed with the
  component name (`hero-…`, `shoots-…`, `reviews-…`), so styles never collide.
- **Design tokens.** Components use CSS variables (`var(--primary)`), never raw colours. The dark
  theme is just a second set of values for the same variables.

---

## How the main features work

### Pre-rendering (static site generation)
A normal React app sends an empty `<div id="root">` and the browser shows nothing until the
JavaScript has downloaded and run. Here, `npm run build` also renders the page to HTML
(`src/entry-server.jsx` → `scripts/prerender.mjs`) and puts it in `dist/index.html`.
The page paints immediately; React then **hydrates** it (attaches event handlers to the existing HTML)
with `hydrateRoot` in `main.jsx`.

### Light / dark theme
The theme lives in one place: the `data-theme` attribute on `<html>`.
- A tiny inline script in `index.html` reads the saved choice from `localStorage` **before the first
  paint**, so dark-mode visitors never see a white flash.
- `useTheme` reads the attribute with React's `useSyncExternalStore` (the recommended way to read
  state that lives outside React; it also handles the pre-rendered HTML correctly).
- CSS does the rest: `:root[data-theme="dark"]` swaps the token values.

### Animations — plain CSS, no library
- **Page load:** the headline rises line by line from behind a mask, the photo mosaic fades in
  (CSS `@keyframes` with staggered `animation-delay`).
- **On scroll:** elements marked `data-reveal` fade up when they enter the screen.
  `useRevealOnScroll` uses **IntersectionObserver**, so there is no scroll listener doing work.
- **Camera shutter on hover:** viewfinder corners, a lens iris that closes and reopens, and a flash.
  The iris is a `radial-gradient` whose radius is a registered CSS custom property (`@property`),
  which lets the browser animate it.
- **Accessibility:** everything is disabled for visitors with "reduce motion" turned on, and the
  hover effect only runs on devices with a mouse.

### Testimonials
Built as accessible **tabs** (`role="tablist"` / `tab` / `tabpanel`): arrow keys move between names,
only the active tab is in the Tab order, and screen readers announce the selection. All six quotes are
in the HTML (inactive ones are `hidden`) so search engines can read them.

### Responsive layout
- Mobile-first breakpoints at **1024 px** (tablet) and **640 px** (phone); checked at 18 widths
  from 320 px to 1920 px with no horizontal scrolling.
- The hero headline is sized with **container query units** (`cqi`): its size follows the width of its
  own column, so the longest line always fits — even before the web font loads.
- The shoot-type grid is a **bento layout** with `grid-template-areas`; the arrangement is redefined
  per breakpoint (4, 3 and 2 columns).

---

## Performance decisions

| What | Why |
|---|---|
| **Pre-rendered HTML** | Content shows before any JavaScript runs. |
| **CSS inlined into the HTML** | The stylesheet is ~9 KB gzipped; inlining removes a render-blocking request. |
| **No animation library** | Replacing GSAP with CSS + IntersectionObserver halved the JavaScript (100 KB → 50 KB gzipped). |
| **Self-hosted fonts** (Fontsource) | No render-blocking request to Google Fonts; `font-display: swap` shows text immediately. Fonts are split by character set and the browser only downloads the sets the page uses. |
| **₹ in the heading font** | The ₹ sign is outside the basic Latin set. Showing it in Manrope (15 KB extra file) instead of Inter (85 KB) avoids a large download for one character. |
| **WebP photos at 320 / 480 / 640 px** | 60% smaller than the original JPEGs; `srcset` + `sizes` let each device download only the size it needs. |
| **Lazy loading** | Photos below the fold load only when scrolled near (`loading="lazy"`). Hero photos load immediately and the first one gets `fetchpriority="high"`. |
| **`width` / `height` on images** | Space is reserved before images load: no layout shift (CLS 0). |
| **Long cache headers** (`vercel.json`) | Hashed files in `/assets` are cached for a year; photos for a week. |
| **`robots.txt`, meta description, Open Graph tags** | SEO and link previews. |

---

## Accessibility

- Semantic HTML: `header`, `main`, `section`, `nav`, `ol`, `figure`, `blockquote`, one `h1`, ordered headings.
- "Skip to content" link for keyboard users; visible focus outlines.
- Every button and link has an accessible name (e.g. the theme toggle says "Switch to dark mode").
- Decorative images and icons are hidden from screen readers (`alt=""`, `aria-hidden`).
- Lighthouse accessibility score: 100 (light theme, the default), including colour contrast.
- Touch targets are at least 44 × 44 px.

---

## Tech stack

- **React 18** — UI components
- **Vite 5** — dev server and build
- **Plain CSS** — custom properties, grid, container queries, `@property`
- **Fontsource** — self-hosted Inter, Manrope and Cormorant Garamond
- **sharp** (dev only) — image optimisation script
- **ESLint** with React Hooks rules — code quality
