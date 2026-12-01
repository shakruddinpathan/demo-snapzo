import { link } from "../config";
import { useScrolled } from "../hooks/useScrolled";
import Icon from "./Icon";
import ThemeToggle from "./ThemeToggle";
import "./Header.css";

// Sticky top bar. It becomes slightly shorter, with a border, once the page is scrolled.
export default function Header() {
  const scrolled = useScrolled();

  return (
    <header className={scrolled ? "header is-scrolled" : "header"}>
      <div className="container header-inner">
        <a href="/" className="header-logo">
          <img src="/images/logo.webp" alt="Snapzo" width="132" height="32" />
        </a>

        <div className="header-actions">
          <ThemeToggle />
          <span className="header-divider" aria-hidden="true" />
          <a href={link("/signin")} className="header-signin">
            <Icon name="user" size={18} />
            <span className="header-signin-text">Sign in</span>
          </a>
          <a href={link("/book")} className="btn btn-primary">Book a shoot</a>
        </div>
      </div>
    </header>
  );
}
