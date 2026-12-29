import { profile, projects } from "@/lib/data";
import Terminal from "./Terminal";

function toSlug(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-grid">
          <div className="hero-left">
            <div className="hero-avail">
              <span className="status-dot" aria-hidden="true" />
              <span>{profile.location} · Open to Full Stack / MERN Roles</span>
            </div>

            <h1 className="hero-title">
              Muhammed
              <br />
              Shafi<span className="accent-dot"> KT.</span>
            </h1>

            <p className="hero-role-lead">
              <b>{profile.title}</b> — Architecting scalable full-stack web applications, resilient backend microservices, and production AI pipelines.
            </p>

            <p className="hero-bio">
              1 year of hands-on experience engineering production systems with <b>React.js, Next.js, Node.js, Express.js, MongoDB, and TypeScript</b>. Experienced in Docker containerization, Redis job queues, and AWS cloud hosting, with deep focus on AI capabilities including <b>RAG pipelines, vector embeddings, pgvector, and LLM integrations</b>. Currently a Full Stack Developer Intern at <b>Bridgeon Solutions</b>.
            </p>

            <div className="hero-hud">
              <div className="hud-pill">
                <span className="hud-val">1 Year</span>
                <span className="hud-lbl">Hands-on Experience</span>
              </div>
              <div className="hud-pill">
                <span className="hud-val">{projects.length} Systems</span>
                <span className="hud-lbl">Featured Projects</span>
              </div>
              <div className="hud-pill">
                <span className="hud-val">MERN + Py</span>
                <span className="hud-lbl">Core Engineering</span>
              </div>
              <div className="hud-pill">
                <span className="hud-val">RAG / Vectors</span>
                <span className="hud-lbl">AI Architecture</span>
              </div>
            </div>

            <div className="hero-ctas">
              <a href="#work" className="btn btn-primary">
                Explore Projects →
              </a>
              <a
                href={profile.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                Download CV (PDF) ↗
              </a>
              <a href="#contact" className="btn btn-ghost">
                Initialize Contact
              </a>
            </div>

            <div className="hero-socials">
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                GitHub ↗
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn ↗
              </a>
              <a href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
            </div>
          </div>

          <div className="hero-right">
            <Terminal />

            <nav className="hero-index-card" aria-label="Featured case studies index">
              <div className="hero-index-title">
                <span>Featured Case Studies</span>
                <span>01 — 0{projects.length}</span>
              </div>
              <ul className="hero-index-list">
                {projects.map((p, idx) => (
                  <li key={p.name}>
                    <a
                      href={`#project-${toSlug(p.name)}`}
                      className="hero-index-link"
                    >
                      <span className="hero-index-left">
                        <span className="hero-index-num">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="hero-index-name">{p.name}</span>
                      </span>
                      <span className="hero-index-tag">
                        {p.badge ?? p.year}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
