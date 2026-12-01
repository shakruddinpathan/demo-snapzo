import { useEffect, useRef, useState } from "react";
import { testimonials } from "../data/content";
import Icon from "../components/Icon";
import "./Testimonials.css";

const twoDigits = (n) => String(n).padStart(2, "0");

// Accessible tabs: customer names are the tabs, quotes are the panels.
// All quotes stay in the HTML (inactive ones are `hidden`) so search engines can read them.
export default function Testimonials() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);
  const tabListRef = useRef(null);
  const count = testimonials.length;

  // Wraps around: after the last quote comes the first.
  function show(index, { moveFocus = false } = {}) {
    const next = (index + count) % count;
    setActive(next);
    if (moveFocus) tabRefs.current[next]?.focus();
  }

  // Arrow keys move between tabs (standard keyboard pattern for tabs).
  function handleKeyDown(event) {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      show(active + 1, { moveFocus: true });
    }
    if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      show(active - 1, { moveFocus: true });
    }
  }

  // On phones the names are a sideways-scrolling row: keep the active one in view.
  // Only the row scrolls, never the page.
  useEffect(() => {
    const row = tabListRef.current;
    const tab = tabRefs.current[active];
    if (!row || !tab || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({ left: tab.offsetLeft - 20, behavior: "smooth" });
  }, [active]);

  return (
    <section className="section container">
      <div className="reviews" data-reveal>
        <div className="reviews-side">
          <h2 className="section-title">What customers say</h2>
          <div
            ref={tabListRef}
            className="reviews-names"
            role="tablist"
            aria-label="Customers"
            aria-orientation="vertical"
            onKeyDown={handleKeyDown}
          >
            {testimonials.map((review, i) => (
              <button
                key={review.name}
                ref={(el) => (tabRefs.current[i] = el)}
                type="button"
                role="tab"
                id={`review-tab-${i}`}
                aria-selected={i === active}
                aria-controls={`review-panel-${i}`}
                tabIndex={i === active ? 0 : -1} // only the active tab is in the Tab order
                className="reviews-name"
                onClick={() => show(i)}
              >
                {review.name}
              </button>
            ))}
          </div>
        </div>

        <div className="reviews-main">
          <div>
            {testimonials.map((review, i) => (
              <div
                key={review.name}
                id={`review-panel-${i}`}
                role="tabpanel"
                aria-labelledby={`review-tab-${i}`}
                className="review"
                hidden={i !== active}
              >
                <figure>
                  <span className="review-mark" aria-hidden="true">“</span>
                  <blockquote>{review.text}</blockquote>
                  <figcaption>
                    <span className="review-avatar" aria-hidden="true">{review.name[0]}</span>
                    {review.name}
                  </figcaption>
                </figure>
              </div>
            ))}
          </div>

          <div className="reviews-controls">
            <span className="reviews-count" aria-hidden="true">
              {twoDigits(active + 1)} <i>/</i> {twoDigits(count)}
            </span>
            <div className="reviews-arrows">
              <button type="button" className="reviews-arrow" aria-label="Previous testimonial" onClick={() => show(active - 1)}>
                <Icon name="arrowLeft" />
              </button>
              <button type="button" className="reviews-arrow" aria-label="Next testimonial" onClick={() => show(active + 1)}>
                <Icon name="arrowRight" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
