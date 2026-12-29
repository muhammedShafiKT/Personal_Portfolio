"use client";

import { profile } from "@/lib/data";
import { useReducedMotion } from "@/lib/hooks";

export default function Footer() {
  const year = new Date().getFullYear();
  const reducedMotion = useReducedMotion();

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  }

  return (
    <footer>
      <div className="wrap footer-flex">
        <div className="footer-left">
          <span>
            Designed &amp; engineered by <b>{profile.name}</b> · © {year}
          </span>
          <div style={{ color: "var(--text-muted)", fontSize: 11.5, marginTop: 4 }}>
            Full Stack Developer (MERN) · Calicut, Kerala, India
          </div>
        </div>

        <div className="footer-links">
          <a href={`mailto:${profile.email}`}>Email</a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={profile.resumePath} target="_blank" rel="noopener noreferrer">
            Resume PDF
          </a>
          <button
            type="button"
            className="footer-top-btn"
            onClick={scrollToTop}
            aria-label="Scroll back to top"
          >
            Back to Top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
