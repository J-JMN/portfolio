import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { brandInfo, services } from "@/lib/data";
import BrandLogo from "./BrandLogo";

const studioLinks = [
  { label: "Work", href: "/projects" },
  { label: "How we work", href: "/experience" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
  { label: "Common questions", href: "/contact#faq" },
];

export default function Footer() {
  return (
    <footer className="site-footer dark">
      <div className="site-shell">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" aria-label="INTAVOR home" className="brand-link">
              <BrandLogo />
            </Link>
            <p>
              Independent web development studio
              <br />
              {brandInfo.location}
            </p>
          </div>
          <nav aria-label="Studio" className="footer-links">
            <h2>Studio</h2>
            {studioLinks.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
          <nav aria-label="Services" className="footer-links">
            <h2>Services</h2>
            {services.map((service) => (
              <Link key={service.href} href={service.href}>
                {service.label}
              </Link>
            ))}
          </nav>
          <div className="footer-links">
            <h2>Get in touch</h2>
            <a href={`mailto:${brandInfo.email}`}>{brandInfo.email}</a>
            <a
              href={brandInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="footer-base">
          <p>
            © {new Date().getFullYear()} {brandInfo.name}
          </p>
          <p>{brandInfo.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
