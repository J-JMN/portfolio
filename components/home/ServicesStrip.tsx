import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/data";

export default function ServicesStrip() {
  return (
    <section
      id="services"
      className="site-section services-strip"
      aria-labelledby="services-title"
    >
      <div className="site-shell">
        <div className="section-heading">
          <h2 id="services-title">What we do</h2>
        </div>
        <div className="service-grid" data-reveal="sequence">
          {services.map((service) => (
            <Link
              href={service.href}
              key={service.href}
              className="service-tile"
            >
              <div className="service-tile-icons">
                <span className="service-icon">
                  <service.icon size={21} aria-hidden="true" />
                </span>
                <span className="arrow-button">
                  <ArrowUpRight size={19} aria-hidden="true" />
                </span>
              </div>
              <h3>{service.label}</h3>
              <p>{service.summary}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
