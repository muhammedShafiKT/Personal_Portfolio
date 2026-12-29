import type { ArchitectureDiagram as ArchitectureDiagramType } from "@/lib/data";

export default function ArchitectureDiagram({
  diagram,
}: {
  diagram: ArchitectureDiagramType;
}) {
  return (
    <div className="arch-diagram-shell" role="region" aria-label="System architecture diagram">
      <div className="arch-diagram-head">
        <div className="arch-diagram-heading">
          <span className="arch-diagram-eyebrow">System Architecture</span>
          <p className="arch-diagram-summary">{diagram.summary}</p>
        </div>
        <div className="arch-diagram-legend" aria-hidden="true">
          <span className="legend-item">
            <span className="legend-dot legend-default" />
            Client / Data
          </span>
          <span className="legend-item">
            <span className="legend-dot legend-accent" />
            Gateway / Service
          </span>
          <span className="legend-item">
            <span className="legend-dot legend-async" />
            Async Queue
          </span>
        </div>
      </div>

      <div className="arch-lanes">
        {diagram.lanes.map((lane) => {
          const isAsync = lane.id === "notification-path";
          return (
            <div
              className={`arch-lane ${isAsync ? "arch-lane-async" : "arch-lane-sync"}`}
              key={lane.id}
            >
              <div className="arch-lane-meta">
                <span className="arch-lane-badge">{lane.label}</span>
              </div>

              <ol className="arch-lane-flow">
                {lane.nodes.map((node, idx) => {
                  const toneClass =
                    node.tone === "accent"
                      ? "arch-node-accent"
                      : node.tone === "async"
                      ? "arch-node-async"
                      : "arch-node-default";

                  return (
                    <li className="arch-step-item" key={`${lane.id}-${idx}-${node.label}`}>
                      <div className={`arch-node ${toneClass}`}>
                        <span className="arch-node-step">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="arch-node-label">{node.label}</span>
                        {node.sub && (
                          <span className="arch-node-sub">{node.sub}</span>
                        )}
                      </div>
                      {idx < lane.nodes.length - 1 && (
                        <span className="arch-connector" aria-hidden="true">
                          <svg
                            className="arch-arrow-desktop"
                            width="22"
                            height="12"
                            viewBox="0 0 22 12"
                            fill="none"
                          >
                            <path
                              d="M0 6H20M20 6L15 1M20 6L15 11"
                              stroke="currentColor"
                              strokeWidth="1.6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                          <svg
                            className="arch-arrow-mobile"
                            width="12"
                            height="18"
                            viewBox="0 0 12 18"
                            fill="none"
                          >
                            <path
                              d="M6 0V16M6 16L1 11M6 16L11 11"
                              stroke="currentColor"
                              strokeWidth="1.6"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </span>
                      )}
                    </li>
                  );
                })}
              </ol>
            </div>
          );
        })}
      </div>
    </div>
  );
}
