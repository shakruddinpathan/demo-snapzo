import Header from "./components/Header";
import Footer from "./components/Footer";
import Hero from "./sections/Hero";
import ShootTypes from "./sections/ShootTypes";
import HowItWorks from "./sections/HowItWorks";
import Pricing from "./sections/Pricing";
import Testimonials from "./sections/Testimonials";
import { useRevealOnScroll } from "./hooks/useRevealOnScroll";

// The page, top to bottom. Each section is a self-contained component in src/sections/.
export default function App() {
  useRevealOnScroll();

  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <ShootTypes />
        <HowItWorks />
        <Pricing />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
