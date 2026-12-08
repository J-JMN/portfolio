import ContactForm from "@/components/contact/ContactForm";
import ContactFaq from "@/components/contact/ContactFaq";
import ContactArt from "@/components/illustrations/ContactArt";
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
      <section className="contact-section" aria-labelledby="contact-title">
        <div className="site-shell contact-layout">
          <div className="contact-intro" data-page-enter>
            <h1 id="contact-title">Tell us about your project.</h1>
            <p>
              Share what you’re building, who it’s for and any deadlines.
              Your message goes directly to {founderInfo.name}, INTAVOR’s founder.
            </p>
          </div>
          <ContactArt />
          <ContactForm />
          <address className="contact-methods">
            <a href={`mailto:${brandInfo.email}`}>
              <span className="contact-method-label">
                <Mail size={16} aria-hidden="true" /> Email
                <ArrowUpRight size={15} aria-hidden="true" />
              </span>
              <span className="contact-method-value">{brandInfo.email}</span>
            </a>
            <a
              href={brandInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="contact-method-label">
                <WhatsAppIcon className="size-4" /> WhatsApp
                <ArrowUpRight size={15} aria-hidden="true" />
              </span>
              <span className="contact-method-value">{brandInfo.phone}</span>
            </a>
          </address>
        </div>
      </section>
      <ContactFaq />
    </main>
  );
}
