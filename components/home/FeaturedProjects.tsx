import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import ProjectCard from "@/components/projects/ProjectCard";
import { Button } from "@/components/ui/button";
import { projects } from "@/lib/data";

export default function FeaturedProjects() {
  const featuredProjects = projects.filter((project) => project.featured);

  return (
    <section
      id="selected-work"
      tabIndex={-1}
      className="site-section selected-work"
    >
      <div className="site-shell">
        <div className="section-heading">
          <h2>Selected work</h2>
          <Button variant="outline" asChild>
            <Link href="/projects">
              View all work <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
        </div>
        <div className="project-grid">
          {featuredProjects.slice(0, 2).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
