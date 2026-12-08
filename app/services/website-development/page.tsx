import ServicePage from "@/components/services/ServicePage";
import StructuredData from "@/components/seo/StructuredData";
import Image from "next/image";
import { projects } from "@/lib/data";
import { createPageMetadata } from "@/lib/site";
import {
  createBreadcrumbStructuredData,
  createServiceStructuredData,
} from "@/lib/structured-data";

const path = "/services/website-development";
const description =
  "Professional website design and development in Nairobi for businesses, NGOs, and organisations across Kenya and internationally.";

export const metadata = createPageMetadata({
  title: "Website Design & Development in Nairobi, Kenya",
  description,
  path,
});

const serviceData = createServiceStructuredData({
  name: "Website Design and Development",
  serviceType: "Website design and development",
  description,
  path,
});

const breadcrumbData = createBreadcrumbStructuredData([
  { name: "Home", path: "/" },
  { name: "Expertise", path: "/experience" },
  { name: "Website Design and Development", path },
]);

const relatedProjects = projects
  .filter((project) => project.serviceSlugs.includes("website-development"))
  .slice(0, 2);

export default function WebsiteDevelopmentPage() {
  return (
    <>
      <StructuredData data={serviceData} />
      <StructuredData data={breadcrumbData} />
      <ServicePage
        title="Website design and development"
        description="Give visitors a clear view of what you do and an easy way to get in touch, explore a programme or find the information they need."
        visual={
          <Image
            src="/images/intavor-website-design-art.webp"
            alt=""
            fill
            loading="eager"
            sizes="(min-width: 1280px) 540px, (min-width: 681px) 43vw, 90vw"
            className="service-art"
          />
        }
        introduction={{
          title: "A website your audience can use",
          paragraphs: [
            "We organise your services, programmes and contact options around the questions people bring to your website.",
            "You work directly with INTAVOR’s founder from the first brief through design, development and launch.",
          ],
        }}
        capabilities={[
          {
            title: "Clear content structure",
            description:
              "Services, programmes, and key information are organised around the questions your audience arrives with.",
          },
          {
            title: "Works across devices",
            description:
              "Every page is designed to remain clear, usable, and consistent across phones, tablets, and larger screens.",
          },
          {
            title: "Design that fits your brand",
            description:
              "Build on your brand’s colours, type and imagery so visitors recognise your organisation.",
          },
          {
            title: "Make updates yourself",
            description:
              "Give your team a way to edit the pages and information you regularly update.",
          },
        ]}
        audiences={{
          title: "Websites by organisation type",
          description:
            "The pages and features depend on who needs to use your website and what they come to do.",
          items: [
            {
              title: "Business and corporate websites",
              description:
                "Professional websites that explain services clearly, strengthen credibility, and turn interest into useful enquiries.",
            },
            {
              title: "Non-profit websites",
              description:
                "Mission-led websites that bring programmes, impact, stories, partners, and ways to get involved into one clear experience.",
            },
            {
              title: "Education and programme websites",
              description:
                "Clear journeys for parents, schools, learners, and partners looking for relevant programmes, courses, or opportunities.",
            },
            {
              title: "Website redesigns",
              description:
                "Rebuild an existing site when its design, navigation or phone experience needs to improve.",
            },
          ],
        }}
        includes={{
          title: "What your website can include",
          description:
            "We agree on the pages, features and editing tools your organisation needs before the build.",
          items: [
            "Website strategy and structure",
            "Design for phones, tablets and computers",
            "Website development",
            "Tools to edit your site",
            "Contact and enquiry forms",
            "Speed and accessibility checks",
            "Pages structured for search engines",
            "Optional after-launch care",
          ],
        }}
        process={[
          {
            title: "Understand",
            description:
              "Clarify the organisation, the audience, and what the website must help people understand or do.",
          },
          {
            title: "Structure",
            description:
              "Agree on which pages to build and how people will move between them.",
          },
          {
            title: "Design and build",
            description:
              "Design and build the agreed pages and features for different screen sizes.",
          },
          {
            title: "Refine and launch",
            description:
              "Check that pages, links and forms work, make final adjustments, and prepare the site to go live.",
          },
        ]}
        relatedProjects={relatedProjects}
        questions={[
          {
            question: "Can INTAVOR redesign an existing website?",
            answer:
              "Yes. A redesign can address unclear structure, outdated presentation, weak mobile behaviour, difficult content management, or a website that no longer represents the organisation well.",
          },
          {
            question: "Who will I work with?",
            answer:
              "You work directly with Joseph Mburu, INTAVOR’s founder and developer, from the brief through launch and any ongoing support.",
          },
          {
            question: "Do you work with organisations outside Nairobi?",
            answer:
              "Yes. INTAVOR is based in Nairobi and works with businesses and organisations in Kenya and internationally.",
          },
          {
            question: "Can my team update the website?",
            answer:
              "Yes. Where regular updates are important, the project can include content tools suited to the information your team needs to manage.",
          },
          {
            question: "Will the website work properly on mobile devices?",
            answer:
              "Yes. We design and test the site for phones, tablets and larger screens.",
          },
          {
            question: "Can INTAVOR support the website after launch?",
            answer:
              "Optional after-launch care is available for websites built by INTAVOR, covering content updates, refinements, and technical support.",
          },
        ]}
      />
    </>
  );
}
