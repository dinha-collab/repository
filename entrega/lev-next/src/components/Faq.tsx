import { faq } from "@/data/content";

export default function Faq() {
  return (
    <section id="faq" className="sec">
      <div className="wrap">
        <header className="head center">
          <h2 className="h2" data-split>
            {faq.title}
          </h2>
          <span className="rule" aria-hidden="true" />
        </header>
        <div className="faq" data-stagger>
          {faq.items.map((item, i) => (
            <details key={item.q} open={i === 0}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
