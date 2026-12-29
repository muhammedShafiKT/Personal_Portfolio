"use client";

import { stackMarquee } from "@/lib/data";
import { useReducedMotion } from "@/lib/hooks";

export default function StackMarquee() {
  const reducedMotion = useReducedMotion();
  const items = reducedMotion ? stackMarquee : [...stackMarquee, ...stackMarquee];

  return (
    <div className="marquee-section" aria-label="Core Technical Stack Overview">
      <div
        className="marquee-track"
        style={
          reducedMotion
            ? {
                animation: "none",
                width: "auto",
                flexWrap: "wrap",
                justifyContent: "center",
                gap: "12px 24px",
                padding: "0 24px",
              }
            : undefined
        }
      >
        {items.map((item, i) => (
          <span
            className="marquee-item"
            key={`${item}-${i}`}
            aria-hidden={!reducedMotion && i >= stackMarquee.length ? true : undefined}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
