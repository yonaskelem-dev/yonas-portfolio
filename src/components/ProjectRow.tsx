import React from "react";
import { useCallback, useRef } from "react";
import Button from "@/components/Button";
import ProjectMockup from "@/components/ProjectMockup";
import type { Project } from "@/types/project";
import { clamp, smoothstep, useScrollLinked } from "@/hooks/useScrollLinked";

/**
 * Layout for a single project row – matches the reference design.
 * On wide screens the text is left‑aligned and the mockup is on the right.
 * On narrow screens the columns stack, with the mockup below the text.
 */
const ProjectRow: React.FC<{ project: Project }> = ({ project }) => {
  const row = useRef<HTMLElement>(null);
  const getTarget = useCallback(() => {
    const vh = window.innerHeight;
    return clamp((vh - row.current!.getBoundingClientRect().top) / (vh * 0.75));
  }, []);
  const apply = useCallback((value: number) => {
    row.current!.style.setProperty("--k", (1 - smoothstep(value)).toFixed(4));
  }, []);
  useScrollLinked(getTarget, apply, 0.1);

  return (
    <article className="row" ref={row}>
      <div className="text">
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="btns">
          {project.liveUrl && <Button href={project.liveUrl} target="_blank" rel="noopener noreferrer">View Project</Button>}
          {project.repoUrl && <Button href={project.repoUrl} target="_blank" rel="noopener noreferrer">GitHub</Button>}
        </div>
      </div>
      <div className={`shot${project.image !== undefined ? " real-shot" : ""}`}>
        {project.image !== undefined ? (
          <img src={project.image} alt={`${project.title} screenshot`} />
        ) : (
          <ProjectMockup
            title={project.title}
            heading={project.mockupHeading}
            menu={project.mockupMenu}
          />
        )}
      </div>
    </article>
  );
};

export default ProjectRow;
