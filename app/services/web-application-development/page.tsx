import ServicePage from "@/components/services/ServicePage";
import StructuredData from "@/components/seo/StructuredData";
import Image from "next/image";
import { projects } from "@/lib/data";
import { createPageMetadata } from "@/lib/site";
import {
  createBreadcrumbStructuredData,
  createServiceStructuredData,
} from "@/lib/structured-data";

const path = "/services/web-application-development";
const description =
  "Custom web application development in Kenya for organisations that need connected workflows, dashboards, integrations, and administrative tools.";

export const metadata = createPageMetadata({
  title: "Custom Web Application Development in Kenya",
  description,
  path,
});

const serviceData = createServiceStructuredData({
  name: "Custom Web Application Development",
  serviceType: "Web application development",
  description,
  path,
});

const breadcrumbData = createBreadcrumbStructuredData([
  { name: "Home", path: "/" },
  { name: "Expertise", path: "/experience" },
  { name: "Web Application Development", path },
]);

const relatedProjects = projects.filter((project) =>
  project.serviceSlugs.includes("web-application-development"),
);

export default function WebApplicationDevelopmentPage() {
  return (
    <>
      <StructuredData data={serviceData} />
      <StructuredData data={breadcrumbData} />
      <ServicePage
        title="Custom web application development"
        description="Give customers a way to book, send enquiries or use a service online, with tools for your team to manage the work that follows."
        visual={
          <Image
            src="/images/intavor-web-applications-art.webp"
            alt=""
            fill
            loading="eager"
            sizes="(min-width: 1280px) 540px, (min-width: 681px) 43vw, 90vw"
            className="service-art"
          />
        }
        introduction={{
          title: "Bring customer and staff tasks together",
          paragraphs: [
            "An application can connect what customers do online with what your team does next. A consultancy, for example, can let clients book calls and give staff one place to manage those bookings and enquiries.",
            "We design the customer experience and the staff tools together so each person can find what they need and complete their part of the work.",
          ],
        }}
        capabilities={[
          {
            title: "Steps that work together",
            description:
              "Turn multi-step services and repeated administrative work into clear processes that are easier to follow and manage.",
          },
          {
            title: "Connect the tools you use",
            description:
              "Connect calendars, email, or other services your team already uses where the tools allow it.",
          },
          {
            title: "Tools for your team",
            description:
              "Give teams practical ways to manage content, enquiries, bookings, and other operational information.",
          },
          {
            title: "Tasks that are easy to follow",
            description:
              "Make it clear what customers and staff need to do at each step.",
          },
        ]}
        includes={{
          title: "What your application can include",
          description:
            "We agree on which tasks to support and which tools to connect before development starts.",
          items: [
            "Planning how tasks fit together",
            "Design for phones, tablets and computers",
            "Online bookings and enquiries",
            "Automatic booking and enquiry emails",
            "Content and publishing tools",
            "Private tools for staff",
            "Connections to tools you already use",
            "Testing and launch",
          ],
        }}
        process={[
          {
            title: "Map the work",
            description:
              "Understand the people, decisions, information, and actions involved from beginning to end.",
          },
          {
            title: "Agree on the scope",
            description:
              "Agree on the tasks, screens and connections the application needs.",
          },
          {
            title: "Build and connect",
            description:
              "Build the customer screens and staff tools, then connect the agreed services.",
          },
          {
            title: "Test and release",
            description:
              "Test the tasks people need to complete, fix any issues, and prepare for launch.",
          },
        ]}
        relatedProjects={relatedProjects}
        questions={[
          {
            question:
              "What is the difference between a website and a web application?",
            answer:
              "A website primarily presents information and guides visitors towards a next step. A web application also supports interactive tasks or workflows such as bookings, content management, enquiries, dashboards, or connected services.",
          },
          {
            question: "Can my team manage the application?",
            answer:
              "Yes. Staff can have a private area to manage content, enquiries, bookings or other work the application needs to support.",
          },
          {
            question: "Can it connect with tools we already use?",
            answer:
              "Yes, if the service supports the connection. We check which tools can work together during planning.",
          },
          {
            question: "Do you work with organisations outside Nairobi?",
            answer:
              "Yes. INTAVOR is based in Nairobi and works with businesses and organisations in Kenya and internationally.",
          },
        ]}
      />
    </>
  );
}
