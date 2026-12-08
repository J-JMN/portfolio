import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Quote } from "lucide-react";
import QuickContact from "@/components/home/QuickContact";
import StructuredData from "@/components/seo/StructuredData";
import { Button } from "@/components/ui/button";
import { clientEngagements, clientTestimonials, projects } from "@/lib/data";
import { openGraphSite } from "@/lib/site";
import { createBreadcrumbStructuredData } from "@/lib/structured-data";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

const serviceLinks = {
  "website-development": {
    label: "Website Development",
    href: "/services/website-development",
  },
  "web-application-development": {
    label: "Web Application Development",
    href: "/services/web-application-development",
  },
};

const projectOverviews: Record<
  number,
  { challenge: string; solution: string; impact: string }
> = {
  1: {
    challenge:
      "Chanzo Technologies needed to explain a broad education technology offer to students, parents, and potential partners without making the experience feel dense or difficult to navigate.",
    solution:
      "INTAVOR shaped the content into clear service journeys, then built a responsive company website with purposeful motion that guides attention without competing with the message.",
    impact:
      "Chanzo now has a coherent digital presence that makes its services easier to grasp and gives every audience a clear route to learn more or make an enquiry.",
  },
  2: {
    challenge:
      "Stratedge Solutions needed more than a brochure site. Its expertise, discovery-call scheduling, enquiries, publishing, and internal content management had to work as one credible experience.",
    solution:
      "INTAVOR designed and built the public experience, a guided booking flow, automatic emails, publishing tools, and a private area for staff to manage content and incoming enquiries.",
    impact:
      "The consultancy now presents its value and handles key client-facing workflows through one connected platform, reducing friction between interest, enquiry, and conversation.",
  },
  4: {
    challenge:
      "Nyota Roots serves parents, schools, and organisations, each arriving with different questions about its children's life-skills programmes, courses, and partnership options.",
    solution:
      "INTAVOR organised the experience around those three audiences, pairing approachable visual design with direct routes to course information, certification details, and enquiries.",
    impact:
      "Nyota Roots now has a focused digital reference that makes programme outreach clearer and gives partnership conversations a stronger place to begin.",
  },
  6: {
    challenge:
      "Sun Rays Foundation works across education, healthcare, and community development, but its digital presence did not yet reveal the breadth of that work or give supporters a clear way to engage.",
    solution:
      "INTAVOR created a responsive digital home with programme pages, impact-led storytelling, event galleries, clear contact routes, and content tools the team can use without technical expertise.",
    impact:
      "The foundation can now bring its work into view with greater clarity and give supporters, volunteers, and partners a more direct path from understanding the mission to taking part.",
  },
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const title = `${project.title} Website Project`;
  const description = `${project.description} Explore the website development approach used by INTAVOR.`;
  const path = `/projects/${project.slug}`;
  const image = {
    url: project.image,
    alt: `${project.title} website designed and developed by INTAVOR`,
  };

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      ...openGraphSite,
      title: `${title} | INTAVOR`,
      description,
      url: path,
      type: "article",
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | INTAVOR`,
      description,
      images: [image],
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const engagement = clientEngagements.find(
    (item) => item.projectId === project.id,
  );
  const testimonials = clientTestimonials.filter((testimonial) =>
    testimonial.projectIds.includes(project.id),
  );
  const breadcrumbData = createBreadcrumbStructuredData([
    { name: "Home", path: "/" },
    { name: "Work", path: "/projects" },
    { name: project.title, path: `/projects/${project.slug}` },
  ]);

  const overview = projectOverviews[project.id];

  return (
    <>
      <StructuredData data={breadcrumbData} />
      <main id="main-content" tabIndex={-1}>
        <section className="case-header">
          <div className="site-shell">
            <Link href="/projects" className="back-link">
              <ArrowLeft size={17} aria-hidden="true" /> All work
            </Link>
            <div className="case-intro" data-page-enter>
              <div>
                <p className="case-sector">{project.sector}</p>
                <h1>{project.title}</h1>
                <p className="case-description">{project.description}</p>
                {project.demoUrl && project.demoUrl !== "#" && (
                  <Button asChild>
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Visit website <ArrowUpRight aria-hidden="true" />
                    </a>
                  </Button>
                )}
              </div>
              <dl className="case-facts">
                <div>
                  <dt>Services</dt>
                  {project.serviceSlugs.map((serviceSlug) => {
                    const service =
                      serviceLinks[serviceSlug as keyof typeof serviceLinks];
                    return (
                      <dd key={serviceSlug}>
                        <Link href={service.href}>{service.label}</Link>
                      </dd>
                    );
                  })}
                </div>
                <div>
                  <dt>Engagement</dt>
                  <dd>{engagement?.status ?? "Independent build"}</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section className="case-body" aria-labelledby="case-heading">
          <div className="site-shell">
            <div className="project-media case-media">
              <div className="project-screen">
                <Image
                  src={project.image}
                  alt={`Homepage of the ${project.title} website`}
                  fill
                  sizes="(min-width: 1240px) 1020px, 87vw"
                />
              </div>
            </div>

            <div className="case-story">
              <h2 id="case-heading">Project overview</h2>
              {overview ? (
                <div className="prose-copy case-copy">
                  <div>
                    <h3>The challenge</h3>
                    <p>{overview.challenge}</p>
                  </div>
                  <div>
                    <h3>The approach</h3>
                    <p>{overview.solution}</p>
                  </div>
                  <div>
                    <h3>The result</h3>
                    <p>{overview.impact}</p>
                  </div>
                </div>
              ) : (
                <p className="prose-copy">{project.description}</p>
              )}
            </div>

            {testimonials.map((testimonial) => (
              <figure
                key={testimonial.id}
                className="testimonial case-testimonial"
              >
                <Quote size={27} aria-hidden="true" />
                <blockquote>“{testimonial.quote}”</blockquote>
                <figcaption>
                  <strong>{testimonial.name}</strong>
                  <span>{testimonial.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <QuickContact />
      </main>
    </>
  );
}
