import { link } from "../config";
import { pricingNote, startingPrice } from "../data/content";
import Icon from "../components/Icon";
import "./Pricing.css";

export default function Pricing() {
  return (
    <section className="section container">
      <div className="pricing" data-reveal>
        <div className="pricing-price">
          <span className="pricing-from">from</span>
          <span className="pricing-amount">{startingPrice}</span>
        </div>
        <div className="pricing-copy">
          <p>{pricingNote}</p>
          <a href={link("/book")} className="btn btn-primary btn-lg">
            Book a shoot <Icon name="arrowRight" size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
