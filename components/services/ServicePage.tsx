import BookingHandoff from "@/components/illustrations/BookingHandoff";
import WebsiteHeroArt from "@/components/illustrations/WebsiteHeroArt";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import QuickContact from "@/components/home/QuickContact";
import PageBanner from "@/components/layout/PageBanner";
import ProjectCard from "@/components/projects/ProjectCard";
import { Button } from "@/components/ui/button";
import FaqAccordion from "@/components/ui/FaqAccordion";
import type { projects } from "@/lib/data";

type TextItem = { title: string; description: string };

type ServicePageProps = {
  title: string;
  description: string;
  illustration: "websites" | "applications";
  introduction: { title: string; paragraphs: string[] };
  capabilities: TextItem[];
  audiences?: { title: string; description: string; items: TextItem[] };
  includes: { title: string; description: string; items: string[] };
  process: TextItem[];
  relatedProjects: (typeof projects)[number][];
  questions: { question: string; answer: string }[];
};

export default function ServicePage({
  title,
  description,
  illustration,
  introduction,
  capabilities,
  audiences,
  includes,
  process,
  relatedProjects,
  questions,
}: ServicePageProps) {
  return (
    <main id="main-content" tabIndex={-1}>
      <PageBanner
        title={title}
        description={description}
        visual={illustration === "websites" ? <WebsiteHeroArt /> : undefined}
        actions={
          <Button asChild>
            <Link href="/contact">
              Start a project <ArrowUpRight aria-hidden="true" />
            </Link>
          </Button>
        }
      />

      <section className="site-section">
        <div className="site-shell">
          <div className={illustration === "applications" ? "application-overview" : "editorial-grid"}>
            <div className="section-intro">
              <h2>{introduction.title}</h2>
            </div>
            <div className="prose-copy">
              {introduction.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            {illustration === "applications" && <BookingHandoff />}
          </div>
          <ul className="capability-list" data-reveal="sequence">
            {capabilities.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="site-section services-strip">
        <div className="site-shell editorial-grid">
          <div className="section-intro">
            <h2>{includes.title}</h2>
            <p>{includes.description}</p>
          </div>
          <ul className="includes-list" data-reveal="sequence">
            {includes.items.map((item) => (
              <li key={item}>
                <Check size={19} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {audiences && (
        <section className="site-section">
          <div className="site-shell">
            <div className="section-intro">
              <h2>{audiences.title}</h2>
              <p>{audiences.description}</p>
            </div>
            <ul className="capability-list" data-reveal="sequence">
              {audiences.items.map((item) => (
                <li key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="site-section process-section">
        <div className="site-shell">
          <div className="section-heading">
            <h2>How we build it</h2>
          </div>
          <ol className="step-list" data-reveal="sequence">
            {process.map((step, index) => (
              <li key={step.title}>
                <span className="step-number" aria-hidden="true">
                  {index + 1}
                </span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {relatedProjects.length > 0 && (
        <section className="site-section">
          <div className="site-shell">
            <div className="section-heading">
              <h2>Related work</h2>
            </div>
            <div
              className="project-grid"
              data-layout={relatedProjects.length === 1 ? "single" : undefined}
            >
              {relatedProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="site-section faq-section">
        <div className="site-shell services-layout">
          <div className="section-intro">
            <h2>Common questions</h2>
          </div>
          <FaqAccordion items={questions} />
        </div>
      </section>

      <QuickContact />
    </main>
  );
}
