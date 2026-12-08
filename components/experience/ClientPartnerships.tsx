import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { clientEngagements, projects } from "@/lib/data";
import CareCycle from "@/components/illustrations/CareCycle";

const projectSlugs = new Map(
  projects.map((project) => [project.id, project.slug]),
);

export default function ClientPartnerships() {
  return (
    <section
      id="partnerships"
      className="site-section"
      aria-labelledby="partnerships-title"
    >
      <div className="site-shell">
        <div className="care-overview">
          <div className="section-intro">
            <h2 id="partnerships-title">After-launch care</h2>
            <p>
              If INTAVOR built your site, you can arrange ongoing content updates,
              improvements and technical support.
            </p>
          </div>
          <CareCycle />
        </div>
        <div className="partnership-grid" data-reveal="sequence">
          {clientEngagements.map((engagement) => (
            <Link
              key={engagement.id}
              href={`/projects/${projectSlugs.get(engagement.projectId)}`}
              className="partnership-tile"
            >
              <div>
                <h3>{engagement.client}</h3>
                <p>{engagement.summary}</p>
              </div>
              <span className="arrow-button">
                <ArrowUpRight size={19} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
