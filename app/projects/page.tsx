import PageBanner from "@/components/layout/PageBanner";
import WorkHeroArt from "@/components/illustrations/WorkHeroArt";
import ProjectGrid from "@/components/projects/ProjectGrid";
import QuickContact from "@/components/home/QuickContact";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Website Design & Development Portfolio in Kenya",
  description:
    "Explore business websites and web applications designed and developed by INTAVOR for organisations in Kenya and across Africa.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <PageBanner
        title="Client work"
        description="Websites and web applications for organisations in education, technology, consultancy and community development."
        backdrop={<WorkHeroArt />}
      />
      <ProjectGrid />
      <QuickContact />
    </main>
  );
}
