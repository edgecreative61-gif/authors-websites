import type { Faq } from "@/content/types";
import { JsonLd } from "./JsonLd";

export function FaqSection({ faqs, title = "Questions readers ask" }: { faqs: Faq[]; title?: string }) {
  return (
    <section className="sec" aria-labelledby="faq-h">
      <div className="wrap narrow">
        <h2 id="faq-h" className="h2">{title}</h2>
        <div className="faq">
          {faqs.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </section>
  );
}
