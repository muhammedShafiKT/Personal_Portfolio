import { faqItems } from "@/lib/data";
import Reveal from "./Reveal";

export default function FAQ() {
  return (
    <section
      className="section section-bordered"
      id="faq"
      aria-labelledby="faq-heading"
    >
      <div className="wrap">
        <Reveal className="section-head">
          <span className="eyebrow">05 — Frequently Asked Questions</span>
          <h2 className="section-title" id="faq-heading">
            Quick answers about Shafi &amp; his work.
          </h2>
          <p className="section-sub">
            Direct, factual overview of Muhammed Shafi KT&apos;s background, projects, core stack, and availability.
          </p>
        </Reveal>

        <div className="faq-grid">
          {faqItems.map((item) => (
            <Reveal key={item.question} className="faq-card" as="article">
              <h3 className="faq-q">{item.question}</h3>
              <p className="faq-a">{item.answer}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
