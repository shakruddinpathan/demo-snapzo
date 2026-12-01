import { steps } from "../data/content";
import Icon from "../components/Icon";
import "./HowItWorks.css";

export default function HowItWorks() {
  return (
    <section className="how">
      <div className="container section">
        <h2 className="section-title center" data-reveal>How a booking works</h2>

        {/* A gold line that draws across when the steps come into view. */}
        <div className="how-line" data-reveal aria-hidden="true"><span /></div>

        <ol className="how-steps">
          {steps.map((step, i) => (
            <li key={step.title} data-reveal style={{ "--delay": `${i * 120}ms` }}>
              <div className="how-step-top">
                <span className="how-step-icon"><Icon name={step.icon} size={22} /></span>
                <span className="how-step-number" aria-hidden="true">0{i + 1}</span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
