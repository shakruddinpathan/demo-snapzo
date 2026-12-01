import { useEffect } from "react";

// Fades in every element marked `data-reveal` the first time it enters the screen
// (styles in src/styles/motion.css). IntersectionObserver does the watching, so there
// is no scroll listener and no work while the page is idle.
export function useRevealOnScroll() {
  useEffect(() => {
    const elements = document.querySelectorAll("[data-reveal]");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target); // reveal once, then stop watching
        }
      },
      { rootMargin: "0px 0px -10% 0px" } // start a little before the element is fully in view
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}
