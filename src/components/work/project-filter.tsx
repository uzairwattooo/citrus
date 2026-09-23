"use client";

import { useState } from "react";
import { categories, projects } from "@/lib/data/projects";
import { ProjectCard } from "./project-card";

export function ProjectFilter() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const shown =
    active === "All"
      ? projects
      : projects.filter((project) => project.category === active);
  return (
    <>
      <div
        className="filter-bar"
        role="group"
        aria-label="Filter projects by category"
      >
        {categories.map((category) => (
          <button
            type="button"
            key={category}
            onClick={() => setActive(category)}
            aria-pressed={active === category}
            className={active === category ? "filter-active" : ""}
          >
            {category}
            <span>
              {category === "All"
                ? projects.length.toString().padStart(2, "0")
                : projects
                    .filter((project) => project.category === category)
                    .length.toString()
                    .padStart(2, "0")}
            </span>
          </button>
        ))}
      </div>
      <div className="project-grid">
        {shown.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </>
  );
}
