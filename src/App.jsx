import { useEffect, useRef } from "react";
import { Link, Outlet, ScrollRestoration, useLocation } from "react-router";

const email = "erenseyyidakbulut@gmail.com";

export default function App() {
  const { pathname, hash } = useLocation();
  const menu = useRef(null);
  const trigger = useRef(null);
  const isProjects = pathname === "/projects";

  function closeMenu() {
    if (menu.current?.matches(":popover-open")) {
      menu.current.hidePopover();
      trigger.current.focus({ preventScroll: true });
    }
  }

  useEffect(() => {
    document.title = isProjects
      ? "Projects · Eren Akbulut"
      : "Eren Akbulut · Design & Web Development";
    closeMenu();
  }, [isProjects, hash]);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="page-width header-inner">
          <button className="menu-trigger" popoverTarget="main-menu" ref={trigger} aria-label="Main menu">
            <img src={`${import.meta.env.BASE_URL}eren-logo-small.svg`} alt="" width="45" height="25" />
            <span className="menu-glyph" aria-hidden="true" />
          </button>
          <nav id="main-menu" className="menu-panel" aria-label="Main menu" ref={menu} popover="auto">
            <Link to="/" onClick={closeMenu}>Home</Link>
            <Link to="/projects" onClick={closeMenu}>Projects</Link>
            <Link to="/#about" onClick={closeMenu}>About me</Link>
            <a href={`mailto:${email}`} onClick={closeMenu}>Email me</a>
          </nav>
          <nav className="header-links" aria-label="Quick links">
            <Link to="/projects" aria-current={isProjects ? "page" : undefined}>Projects</Link>
            <Link to="/#about" aria-current={!isProjects && hash === "#about" ? "location" : undefined}>About</Link>
          </nav>
        </div>
      </header>
      <Outlet />
      <footer className="site-footer">
        <div className="page-width footer-inner">
          <div>
            <h2>Get in touch<span>.</span></h2>
            <a className="contact-email" href={`mailto:${email}`}>{email}</a>
          </div>
          <a className="text-link" href="https://github.com/Mesmedure">GitHub</a>
        </div>
      </footer>
      <ScrollRestoration />
    </>
  );
}

