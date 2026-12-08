import ContactForm from "@/components/contact/ContactForm";
import ContactFaq from "@/components/contact/ContactFaq";
import { ArrowUpRight, Mail } from "lucide-react";
import { brandInfo, founderInfo } from "@/lib/data";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import { createPageMetadata } from "@/lib/site";

export const metadata = createPageMetadata({
  title: "Contact a Web Development Studio in Nairobi",
  description:
    "Contact INTAVOR about website design, website development, custom web applications, or after-launch support in Kenya and internationally.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <main id="main-content" tabIndex={-1}>
      <section className="contact-section">
        <div className="site-shell contact-layout">
          <div className="contact-intro" data-page-enter>
            <p className="availability">
              <span aria-hidden="true" />
              {brandInfo.availability}
            </p>
            <h1>Tell us about your project.</h1>
            <p>
              Share what you’re building, who it’s for and any deadlines you
              have in mind. Your enquiry goes directly to {founderInfo.name},
              INTAVOR’s founder.
            </p>
            <address className="contact-methods">
              <a href={`mailto:${brandInfo.email}`}>
                <span className="service-icon">
                  <Mail size={20} aria-hidden="true" />
                </span>
                <span>
                  <strong>Email</strong>
                  <span>{brandInfo.email}</span>
                </span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
              <a
                href={brandInfo.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="service-icon">
                  <WhatsAppIcon className="size-5" />
                </span>
                <span>
                  <strong>WhatsApp</strong>
                  <span>{brandInfo.phone}</span>
                </span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </address>
          </div>
          <ContactForm />
        </div>
      </section>
      <ContactFaq />
    </main>
  );
}
