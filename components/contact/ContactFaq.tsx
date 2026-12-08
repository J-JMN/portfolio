import FaqAccordion from "@/components/ui/FaqAccordion";
import { generalFaqs } from "@/lib/faqs";

export default function ContactFaq() {
  return (
    <section id="faq" className="site-section faq-section">
      <div className="site-shell services-layout">
        <div className="section-intro">
          <h2>Common questions</h2>
        </div>
        <FaqAccordion items={generalFaqs} />
      </div>
    </section>
  );
}
