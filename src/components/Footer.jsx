import { link } from "../config";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <img src="/images/logo.webp" alt="Snapzo" width="107" height="26" loading="lazy" />
        <nav aria-label="Footer">
          <a href={link("/faq/")}>FAQ</a>
          <a href={link("/terms/")}>Terms and conditions</a>
          <a href={link("/privacy/")}>Privacy policy</a>
        </nav>
        <span>© 2026 Snapzo</span>
      </div>
    </footer>
  );
}
