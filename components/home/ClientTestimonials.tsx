import { Quote } from "lucide-react";
import { clientTestimonials } from "@/lib/data";

export default function ClientTestimonials() {
  return (
    <section className="site-section">
      <div className="site-shell">
        <div className="section-heading">
          <h2>What clients say</h2>
        </div>
        <div className="testimonial-grid">
          {clientTestimonials.map((testimonial) => (
            <figure key={testimonial.id} className="testimonial" data-reveal>
              <Quote size={27} aria-hidden="true" />
              <blockquote>“{testimonial.quote}”</blockquote>
              <figcaption>
                <strong>{testimonial.name}</strong>
                <span>{testimonial.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
