"use client";

import { useEffect, useState } from "react";
import { navItems, profile } from "@/lib/data";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<string>("#about");

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 15);
    }
    document.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => document.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const sections = navItems
      .map((n) => document.getElementById(n.href.slice(1)))
      .filter((el): el is HTMLElement => !!el);

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive("#" + entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <header id="site-header" className={scrolled ? "scrolled" : ""}>
        <div className="wrap nav-container">
          <a href="#" className="logo" aria-label="MS shafi.dev — Muhammed Shafi KT home">
            <span className="logo-mark">MS</span>
            <span>
              shafi<span style={{ color: "var(--accent)" }}>.</span>dev
            </span>
          </a>

          <nav className="nav-links-wrap" aria-label="Primary navigation">
            <ul className="nav-links">
              {navItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={active === item.href ? "active" : ""}
                    aria-current={active === item.href ? "true" : undefined}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            <ThemeToggle />
            <a
              href={profile.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost btn-sm nav-resume-btn"
            >
              Resume PDF ↗
            </a>
            <a className="nav-cta" href="#contact">
              <span className="status-dot" aria-hidden="true" /> Available for hire
            </a>
            <button
              type="button"
              className="burger"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-navigation"
        className={`mobile-menu ${menuOpen ? "open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <button
          type="button"
          className="mobile-close"
          aria-label="Close navigation menu"
          onClick={() => setMenuOpen(false)}
          tabIndex={menuOpen ? 0 : -1}
        >
          ✕
        </button>
        <nav aria-label="Mobile navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="mobile-menu-link"
              onClick={() => setMenuOpen(false)}
              tabIndex={menuOpen ? 0 : -1}
            >
              <span>{item.label}</span>
              <span style={{ color: "var(--accent)" }} aria-hidden="true">→</span>
            </a>
          ))}
        </nav>
        <div style={{ marginTop: 28, display: "flex", gap: 12, alignItems: "center" }}>
          <ThemeToggle compact />
          <a
            href={profile.resumePath}
            download="Muhammed_Shafi_KT_Full_Stack_Developer.pdf"
            className="btn btn-primary"
            style={{ flex: 1, justifyContent: "center" }}
            onClick={() => setMenuOpen(false)}
            tabIndex={menuOpen ? 0 : -1}
          >
            Download Resume PDF ↓
          </a>
        </div>
      </div>
    </>
  );
}
