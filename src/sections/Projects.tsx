import React from "react";
import { projects } from "@/data/projects";
import ProjectRow from "@/components/ProjectRow";
import WorkDoneTitle from "@/components/WorkDoneTitle";
import Gem from "@/components/Gem";

/**
 * Projects section – matches the reference layout.
 * Includes the "WORK DONE" outlined SVG title, a description, an "Explore All"
 * button opening the focused projects view, and a list of ProjectRow components.
 */
const Projects: React.FC = () => {
  return (
    <section className="projects wrap" id="projects">
      <div className="workhead">
        <div>
          <div className="wrow">
            <h2 className="wt">
              <WorkDoneTitle />
            </h2>
            <Gem />
          </div>
          <p className="wsub">
            A selection of projects I’ve designed and built.
          </p>
        </div>
        <a className="explore btn glow" href="?view=projects#projects">
          Explore All
        </a>
      </div>
      {/* Project rows */}
      {projects.map((proj, index) => (
        <ProjectRow key={proj.title} project={proj} reverse={index % 2 === 1} />
      ))}
    </section>
  );
};

export default Projects;
