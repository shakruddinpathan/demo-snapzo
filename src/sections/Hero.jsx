import { link } from "../config";
import { heroColumns, shoots, startingPrice } from "../data/content";
import Icon from "../components/Icon";
import Photo from "../components/Photo";
import Shutter from "../components/Shutter";
import "./Hero.css";

const shootBySlug = Object.fromEntries(shoots.map((s) => [s.slug, s]));

export default function Hero() {
  return (
    <section className="hero container">
      <div className="hero-copy">
        {/* Each line sits in its own mask so it can rise into view on load (Hero.css). */}
        <h1 className="hero-title">
          <span className="hero-line" style={{ "--line": 0 }}><span>A professional</span></span>{" "}
          <span className="hero-line" style={{ "--line": 1 }}><span>photographer,</span></span>{" "}
          <span className="hero-line" style={{ "--line": 2 }}><em>wherever you are.</em></span>
        </h1>
        <p className="hero-lead">
          Pick the shoot and the time. We send the nearest free photographer to your door.
          You pay after the shoot.
        </p>
        <a href={link("/book")} className="btn btn-primary btn-lg hero-cta">
          Book a shoot <Icon name="arrowRight" size={18} />
        </a>
      </div>

      {/* Decorative photo mosaic: three columns, a spread of shoot types. */}
      <div className="hero-mosaic" aria-hidden="true">
        {heroColumns.map((column, col) => (
          <div className="hero-column" key={col}>
            {column.map((slug, row) => (
              <figure className="hero-tile has-shutter" key={slug} style={{ "--i": col * 2 + row }}>
                <Photo slug={slug} sizes="(max-width: 1024px) 31vw, 180px" lazy={false} priority={col === 0 && row === 0} />
                <figcaption>{shootBySlug[slug].name}</figcaption>
                <Shutter />
              </figure>
            ))}
          </div>
        ))}

        <div className="hero-price">
          <span className="hero-price-icon"><Icon name="camera" size={16} /></span>
          <span>from <strong>{startingPrice}</strong></span>
        </div>
      </div>
    </section>
  );
}
