import { Plus } from "lucide-react";

type FaqItem = {
  question: string;
  answer: string;
};

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <div className="faq-list" data-reveal="sequence">
      {items.map((item) => (
        <details key={item.question} name="questions">
          <summary>
            {item.question}
            <span className="faq-icon">
              <Plus size={21} aria-hidden="true" />
            </span>
          </summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
