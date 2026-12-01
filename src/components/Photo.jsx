// A shoot photo, served as optimised WebP from public/images/shoots/.
//
// - `srcSet` + `sizes` let the browser download the smallest file that looks sharp.
// - Photos below the fold load lazily (`lazy`); hero photos load straight away.
// - `priority` marks the single most important photo, so the browser fetches it first.
// - Lazy photos fade in once loaded instead of popping in (`.photo-fade` in Photo.css).
//   Hero photos skip that fade: they must show without waiting for JavaScript.

import "./Photo.css";

const PHOTO_WIDTHS = [320, 480, 640]; // the sizes made by scripts/optimize-images.mjs

const fileFor = (slug, width) => `/images/shoots/${slug}-${width}.webp`;

const markLoaded = (img) => img.classList.add("is-loaded");

// For lazy photos: mark them loaded when the file arrives. The `ref` check covers
// photos that were already cached and finished loading before React attached onLoad.
const fadeInProps = {
  onLoad: (e) => markLoaded(e.currentTarget),
  ref: (img) => img?.complete && img.naturalWidth > 0 && markLoaded(img),
};

export default function Photo({ slug, sizes, lazy = true, priority = false }) {
  return (
    <img
      className={lazy ? "photo photo-fade" : "photo"}
      src={fileFor(slug, 640)}
      srcSet={PHOTO_WIDTHS.map((w) => `${fileFor(slug, w)} ${w}w`).join(", ")}
      sizes={sizes}
      width="640"
      height="480"
      alt="" // decorative: the shoot name is written next to every photo
      loading={lazy ? "lazy" : "eager"}
      fetchpriority={priority ? "high" : "auto"} // lowercase: React 18 passes it straight to HTML
      decoding="async"
      {...(lazy ? fadeInProps : {})}
    />
  );
}
