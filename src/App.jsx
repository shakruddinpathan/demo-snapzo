import { IMG_BASE, categories, startingPrice, steps, pricingNotes } from "./data";

export default function App() {
  return (
    <>
      <header className="nav">
        <a href="/" className="logo">
          <img src={`${IMG_BASE}/logo.png`} alt="Snapzo" />
        </a>
        <div className="nav-actions">
          <a href="#" className="btn ghost">Sign in</a>
          <a href="#" className="btn">Book a shoot</a>
        </div>
      </header>

      <main>
        <section className="hero">
          <h1>A professional photographer, wherever you are</h1>
          <p>
            Choose your shoot type and time. The nearest free photographer comes to
            your location — and you pay after the shoot.
          </p>
          <a href="#" className="btn big">Book a shoot</a>
        </section>

        <section>
          <h2>Choose your shoot</h2>
          <div className="grid">
            {categories.map((c) => (
              <a href="#" className="cat" key={c.name}>
                <img src={IMG_BASE + c.img} alt={c.name} loading="lazy" />
                <div className="cat-info">
                  <strong>{c.name}</strong>
                  <span>From {startingPrice}</span>
                </div>
              </a>
            ))}
            <a href="#" className="cat all">All shoot types →</a>
          </div>
        </section>

        <section>
          <h2>How it works</h2>
          <ol className="steps">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="num">{i + 1}</span>
                <strong>{s.title}</strong>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="pricing">
          <h2>Pricing</h2>
          <ul>
            {pricingNotes.map((n) => <li key={n}>{n}</li>)}
          </ul>
        </section>
      </main>

      <footer className="footer">
        <span>© 2026 Snapzo</span>
        <nav>
          <a href="#">FAQ</a>
          <a href="#">Terms</a>
          <a href="#">Privacy</a>
        </nav>
      </footer>
    </>
  );
}
