import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/types";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="project-card"
      aria-label={`View ${project.title} concept case study`}
    >
      <div className="project-image">
        <Image
          src={project.image}
          alt={`Interface illustration for ${project.title}`}
          fill
          sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 45vw"
        />
        <span className="project-view">
          <ArrowUpRight size={22} />
        </span>
      </div>
      <div className="project-card-meta">
        <span className="mono">
          {project.number} / {project.category.toUpperCase()}
        </span>
        <span className="mono">CONCEPT STUDY</span>
      </div>
      <div className="project-card-title">
        <h3>{project.title}</h3>
        <ArrowUpRight size={22} aria-hidden="true" />
      </div>
      <p>{project.summary}</p>
      <div className="project-tags">
        {project.stack.slice(0, 3).map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </Link>
  );
}
