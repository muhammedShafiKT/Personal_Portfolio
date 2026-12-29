"use client";

import { useEffect, useRef, useState } from "react";
import type { Project } from "@/lib/data";
import { useReducedMotion } from "@/lib/hooks";
import ArchitectureDiagram from "./ArchitectureDiagram";

function toSlug(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export default function ProjectCard({
  project,
  onOpenImage,
}: {
  project: Project;
  onOpenImage: (src: string, alt: string) => void;
}) {
  const stripRef = useRef<HTMLDivElement | null>(null);
  const shotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeShot, setActiveShot] = useState(0);
  const [activeRoleIndex, setActiveRoleIndex] = useState(0);
  const [activeRagIndex, setActiveRagIndex] = useState(0);
  const reducedMotion = useReducedMotion();

  const hasShots = Boolean(project.shots && project.shots.length > 0);
  const anchorId = `project-${toSlug(project.name)}`;

  useEffect(() => {
    if (!hasShots) return;
    const strip = stripRef.current;
    if (!strip) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = shotRefs.current.indexOf(entry.target as HTMLDivElement);
            if (idx !== -1) setActiveShot(idx);
          }
        });
      },
      { root: strip, threshold: 0.6 }
    );
    shotRefs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, [project, hasShots]);

  function scrollToShot(i: number) {
    shotRefs.current[i]?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      inline: "start",
      block: "nearest",
    });
  }

  const currentRole = project.roles ? project.roles[activeRoleIndex] : null;
  const currentRagStage = project.ragStages ? project.ragStages[activeRagIndex] : null;

  return (
    <article className="project-card-wrap" id={anchorId}>
      {/* Top Header */}
      <div className="proj-header">
        <div className="proj-meta-left">
          <div className="proj-tag-row">
            <span className="proj-index-code">{project.index}</span>
            {project.badge && (
              <span className="proj-badge-pill">{project.badge}</span>
            )}
            <span className="proj-index-code">· {project.year}</span>
          </div>
          <h3 className="proj-name">{project.name}</h3>
          <p className="proj-tagline">{project.tagline}</p>
        </div>

        <div className="proj-ctas">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              Live Application ↗
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost btn-sm"
            >
              GitHub Source ↗
            </a>
          )}
        </div>
      </div>

      {/* Metrics / Spec Bar */}
      {project.metrics && (
        <div className="proj-metrics-bar">
          {project.metrics.map((m) => (
            <div className="proj-metric-item" key={m.label}>
              <span className="proj-metric-val">{m.value}</span>
              <span className="proj-metric-lbl">{m.label}</span>
            </div>
          ))}
        </div>
      )}

      {/* Custom Distinct Visual Presentation */}
      {hasShots && project.shots ? (
        <div className="mock-win">
          <div className="mock-win-bar">
            <span className="term-circle r" aria-hidden="true" />
            <span className="term-circle y" aria-hidden="true" />
            <span className="term-circle g" aria-hidden="true" />
            <div className="mock-url-box">{project.shots[activeShot]?.url}</div>
          </div>
          <div className="screenshots-strip" ref={stripRef}>
            {project.shots.map((shot, i) => (
              <div
                className="shot-slide"
                key={shot.src}
                ref={(el) => {
                  shotRefs.current[i] = el;
                }}
              >
                <button
                  type="button"
                  onClick={() => onOpenImage(shot.src, shot.alt)}
                  aria-label={`Expand screenshot: ${shot.alt}`}
                  style={{ width: "100%", padding: 0 }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    width={shot.width}
                    height={shot.height}
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              </div>
            ))}
          </div>
          <div className="shot-navigation-dots" role="group" aria-label="Screenshot navigation">
            {project.shots.map((_, i) => (
              <button
                type="button"
                key={i}
                className={`nav-dot ${i === activeShot ? "active" : ""}`}
                aria-label={`Show screenshot ${i + 1}`}
                aria-pressed={i === activeShot}
                onClick={() => scrollToShot(i)}
              />
            ))}
          </div>
        </div>
      ) : project.roles ? (
        /* EventOS: Interactive Role-Based Console */
        <div className="mock-win">
          <div className="mock-win-bar">
            <span className="term-circle r" aria-hidden="true" />
            <span className="term-circle y" aria-hidden="true" />
            <span className="term-circle g" aria-hidden="true" />
            <div className="mock-url-box">
              eventos://rbac-governance/matrix-inspector
            </div>
          </div>
          <div className="role-console-box">
            <div className="role-tabs" role="tablist" aria-label="EventOS stakeholder roles">
              {project.roles.map((r, idx) => (
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeRoleIndex === idx}
                  key={r.slug}
                  className={`role-tab-btn ${activeRoleIndex === idx ? "active" : ""}`}
                  onClick={() => setActiveRoleIndex(idx)}
                >
                  {r.name}
                </button>
              ))}
            </div>

            {currentRole && (
              <div className="role-detail-card" role="tabpanel">
                <div>
                  <h4 className="role-detail-title">{currentRole.name}</h4>
                  <p className="role-detail-desc">{currentRole.desc}</p>
                </div>
                <div className="role-permissions-list">
                  <h5>Enforced Access Controls &amp; Capabilities</h5>
                  <ul>
                    {currentRole.access.map((acc) => (
                      <li key={acc}>{acc}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      ) : project.ragStages ? (
        /* KnowledgeHub: Interactive Document-to-RAG Simulator */
        <div className="mock-win">
          <div className="mock-win-bar">
            <span className="term-circle r" aria-hidden="true" />
            <span className="term-circle y" aria-hidden="true" />
            <span className="term-circle g" aria-hidden="true" />
            <div className="mock-url-box">
              rag-engine://pipeline/document-to-vector-simulation
            </div>
          </div>
          <div className="rag-simulator-box">
            <div className="rag-steps-nav" role="tablist" aria-label="KnowledgeHub RAG stages">
              {project.ragStages.map((s, idx) => (
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeRagIndex === idx}
                  key={s.step}
                  className={`rag-step-btn ${activeRagIndex === idx ? "active" : ""}`}
                  onClick={() => setActiveRagIndex(idx)}
                >
                  <span className="rag-step-num">STAGE {s.step}</span>
                  <span className="rag-step-name">{s.name}</span>
                </button>
              ))}
            </div>

            {currentRagStage && (
              <div className="rag-inspect-panel" role="tabpanel">
                <span className="rag-engine-badge">
                  ENGINE: {currentRagStage.engine}
                </span>
                <div className="rag-code-block">{currentRagStage.code}</div>
                <p className="rag-explain">{currentRagStage.detail}</p>
              </div>
            )}
          </div>
        </div>
      ) : project.architectureDiagram ? (
        <ArchitectureDiagram diagram={project.architectureDiagram} />
      ) : null}

      {/* Commerce Modules (Luxora existing data) */}
      {project.commerceModules && project.commerceModules.length > 0 && (
        <div className="modules-grid" aria-label="Core commerce modules">
          {project.commerceModules.map((mod) => (
            <div className="module-card" key={mod.name}>
              <h4>{mod.name}</h4>
              <p>{mod.detail}</p>
            </div>
          ))}
        </div>
      )}

      {/* Project Engineering Body */}
      <div className="proj-body">
        <div className="proj-grid-2col">
          <div>
            {project.overview ? (
              <>
                <h4 className="proj-section-title">Overview</h4>
                <p className="proj-body-p">{project.overview}</p>
              </>
            ) : (
              <>
                {project.problem && (
                  <>
                    <h4 className="proj-section-title">The Challenge</h4>
                    <p className="proj-body-p">{project.problem}</p>
                  </>
                )}
                {project.solution && (
                  <>
                    <h4 className="proj-section-title" style={{ marginTop: 24 }}>
                      Architectural Solution
                    </h4>
                    <p className="proj-body-p">{project.solution}</p>
                  </>
                )}
              </>
            )}

            {project.deploymentTitle && project.authDeployment && (
              <>
                <h4 className="proj-section-title" style={{ marginTop: 24 }}>
                  {project.deploymentTitle}
                </h4>
                <p className="proj-body-p">{project.authDeployment}</p>
              </>
            )}
          </div>

          <div>
            <h4 className="proj-section-title">Key Features</h4>
            <ul className="proj-feature-list">
              {project.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Architecture Flow Line (existing projects) */}
        {project.flow && project.flow.length > 0 && (
          <div className="arch-flow-wrap">
            <div className="arch-flow-label">ARCHITECTURE PIPELINE FLOW:</div>
            <div className="arch-flow-steps">
              {project.flow.map((step, i) => (
                <span key={step} style={{ display: "contents" }}>
                  <span className="flow-step-tag">{step}</span>
                  {i < project.flow!.length - 1 && (
                    <span className="flow-step-arrow" aria-hidden="true">→</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Tech Stack Table (Mini Billing System) */}
        {project.stackTable && project.stackTable.length > 0 && (
          <div className="stack-table-wrap">
            <table className="stack-table">
              <caption>Tech Stack Breakdown</caption>
              <thead>
                <tr>
                  <th scope="col">Area</th>
                  <th scope="col">Technologies</th>
                </tr>
              </thead>
              <tbody>
                {project.stackTable.map((row) => (
                  <tr key={row.area}>
                    <th scope="row">{row.area}</th>
                    <td>{row.technologies}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Engineering Decisions / Highlights & Deployment */}
        <div
          className="proj-grid-2col"
          style={{
            marginTop: 28,
            gridTemplateColumns: project.deploymentTitle ? "1fr" : undefined,
          }}
        >
          <div>
            <h4 className="proj-section-title">
              {project.decisionsTitle ?? "Critical Technical Decisions"}
            </h4>
            <ul className="proj-feature-list">
              {project.decisions.map((d) => (
                <li key={d.label}>
                  <b style={{ color: "var(--text-primary)" }}>{d.label}</b>:{" "}
                  {d.detail}
                </li>
              ))}
            </ul>
          </div>

          {!project.deploymentTitle && project.authDeployment && (
            <div>
              <h4 className="proj-section-title">Authentication &amp; Deployment</h4>
              <p className="proj-body-p">{project.authDeployment}</p>
            </div>
          )}
        </div>

        {/* Tech Stack Pills */}
        <div className="proj-stack-pills">
          {project.stack.map((tech) => (
            <span className="tech-chip" key={tech}>
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
