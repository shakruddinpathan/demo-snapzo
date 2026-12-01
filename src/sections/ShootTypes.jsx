import { link } from "../config";
import { shoots, startingPrice } from "../data/content";
import Icon from "../components/Icon";
import Photo from "../components/Photo";
import Shutter from "../components/Shutter";
import "./ShootTypes.css";

// Tiles that are shown wide in the bento grid get a larger image size hint.
const WIDE_TILES = ["event", "kids", "pre-wedding"];

const twoDigits = (n) => String(n).padStart(2, "0");

export default function ShootTypes() {
  return (
    <section className="section container">
      <div className="shoots-head">
        <h2 className="section-title" data-reveal>Choose your shoot</h2>
        <a href={link("/book")} className="shoots-all" data-reveal>
          <span className="shoots-all-text">
            <strong>All shoot types</strong>
            <span>Pick yours when you book</span>
          </span>
          <span className="shoots-all-icon" aria-hidden="true"><Icon name="arrowRight" size={20} /></span>
        </a>
      </div>

      {/* Bento grid: each tile is placed by its slug (grid-template-areas in ShootTypes.css). */}
      <div className="shoots-grid">
        {shoots.map((shoot, i) => (
          <a
            key={shoot.id}
            href={link(`/book?category=${shoot.id}`)}
            className={`shoot-tile has-shutter tile-${shoot.slug}`}
            data-reveal
            style={{ "--delay": `${i * 70}ms` }}
          >
            <Photo
              slug={shoot.slug}
              sizes={WIDE_TILES.includes(shoot.slug) ? "(max-width: 640px) 100vw, 600px" : "(max-width: 640px) 50vw, 300px"}
            />
            <span className="shoot-number" aria-hidden="true">{twoDigits(i + 1)}</span>
            <span className="shoot-info">
              <strong>{shoot.name}</strong>
              <span>from {startingPrice}</span>
            </span>
            <span className="shoot-arrow" aria-hidden="true"><Icon name="arrowRight" size={18} /></span>
            <Shutter />
          </a>
        ))}
      </div>
    </section>
  );
}
