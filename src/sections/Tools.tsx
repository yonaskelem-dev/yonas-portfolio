import React from "react";
import { useCallback, useRef } from "react";
import { tools } from "@/data/tools";
import ToolCard from "@/components/ToolCard";
import { clamp, smoothstep, useScrollLinked } from "@/hooks/useScrollLinked";

/**
 * Tools section – the 3D pinned scene from the reference.
 * It contains:
 *   • a sticky stage (full‑height viewport) with perspective
 *   • a grid SVG background (styled via CSS variables in index.css)
 *   • a centered heading with gradient text (c1‑c4 classes)
 *   • the seven ToolCard components positioned with CSS custom properties
 *   • an "Explore" pill button (class .dots)
 */
const Tools: React.FC = () => {
  const scene = useRef<HTMLDivElement>(null);
  const cards = useRef<Array<HTMLDivElement | null>>([]);
  const getTarget = useCallback(() => {
    const vh = window.innerHeight;
    return clamp(
      (vh * 0.5 - scene.current!.getBoundingClientRect().top) / (vh * 0.9),
    );
  }, []);
  const apply = useCallback((sp: number) => {
    cards.current.forEach((el, i) => {
      if (el)
        el.style.setProperty(
          "--k",
          (1 - smoothstep(clamp(sp * 1.4 - i * 0.05))).toFixed(4),
        );
    });
  }, []);
  useScrollLinked(getTarget, apply, 0.09);

  return (
    <section className="tools" id="tools">
      <div className="stage" ref={scene}>
        <div className="tools-grid-wrap" aria-hidden="true">
          <svg className="tools-grid">
            <defs>
              <pattern
                id="g"
                width="136"
                height="130"
                patternUnits="userSpaceOnUse"
              >
                <rect
                  x="3"
                  y="3"
                  width="130"
                  height="124"
                  rx="30"
                  fill="none"
                  stroke="currentColor"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#g)" />
          </svg>
        </div>
        <h2 className="tt">
          <span className="c1">Languages,</span>{" "}
          <span className="c2">Frameworks</span>
          <br />
          <span className="c3">&amp; other</span>{" "}
          <span className="c4">Tools</span>
        </h2>
        <div className="center">
          <p>I’m passionate about programming,</p>
          <p>I enjoy solving complex problems,</p>
          <p>Let’s work together.</p>
          <a className="dots" href="#projects" aria-label="See my projects">
            <svg viewBox="0 0 24 24">
              <circle cx="6" cy="6" r="1.8" />
              <circle cx="12" cy="6" r="1.8" />
              <circle cx="18" cy="6" r="1.8" />
              <circle cx="6" cy="12" r="1.8" />
              <circle cx="12" cy="12" r="1.8" />
              <circle cx="18" cy="12" r="1.8" />
              <circle cx="6" cy="18" r="1.8" />
              <circle cx="12" cy="18" r="1.8" />
              <circle cx="18" cy="18" r="1.8" />
            </svg>
          </a>
        </div>
        <div className="tools-card-clip" aria-hidden="true">
          {tools.map((tool, idx) => (
            <ToolCard
              key={tool.name}
              tool={tool}
              index={idx}
              cardRef={(el) => {
                cards.current[idx] = el;
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Tools;
