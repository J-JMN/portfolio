import ProjectCard from "@/components/projects/ProjectCard";
import { projects } from "@/lib/data";

export default function ProjectGrid() {
  return (
    <section className="site-section" aria-labelledby="portfolio-heading">
      <div className="site-shell">
        <h2 id="portfolio-heading" className="sr-only">
          Client case studies
        </h2>
        <div className="project-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
