import PageBanner from "@/components/layout/PageBanner";
import ServicesStrip from "@/components/home/ServicesStrip";
import WorkingProcess from "@/components/experience/WorkingProcess";
import ClientPartnerships from "@/components/experience/ClientPartnerships";
import ContactFaq from "@/components/contact/ContactFaq";
import QuickContact from "@/components/home/QuickContact";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Web Development Services in Nairobi, Kenya",
  description:
    "Explore website design and development, custom web application development, and after-launch website support from Nairobi-based INTAVOR.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <div className="experience-intro">
        <PageBanner
          title="How we work"
          description="Work directly with INTAVOR’s founder from the initial brief through design, development and launch. Ongoing care is available for sites we build."
        />
        <WorkingProcess />
      </div>
      <ServicesStrip />
      <ClientPartnerships />
      <ContactFaq />
      <QuickContact />
    </main>
  );
}
