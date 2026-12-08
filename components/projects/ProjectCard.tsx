import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { projects } from "@/lib/data";

type Project = (typeof projects)[number];

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card" data-reveal>
      <Link
        href={`/projects/${project.slug}`}
        className="project-card-link"
        aria-label={`View the ${project.title} case study`}
      >
        <div className="project-media">
          <div className="project-screen">
            <Image
              src={project.image}
              alt=""
              fill
              sizes="(min-width: 1240px) 550px, (min-width: 700px) 46vw, 90vw"
            />
          </div>
        </div>
        <div className="project-card-copy">
          <div className="project-meta">
            <div>
              <p>{project.sector}</p>
              <h3>{project.title}</h3>
            </div>
            <span className="arrow-button">
              <ArrowUpRight size={20} aria-hidden="true" />
            </span>
          </div>
          <p className="project-description">{project.description}</p>
        </div>
      </Link>
    </article>
  );
}
