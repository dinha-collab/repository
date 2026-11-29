import { depoimentos } from "@/data/content";

export default function Depoimentos() {
  return (
    <section id="depoimentos" className="sec" aria-label="Depoimentos de revendedores">
      <div className="wrap">
        <header className="head">
          <h2 className="h2" data-split>
            {depoimentos.title}
          </h2>
        </header>
        <div className="dq-grid" data-stagger>
          {depoimentos.items.map((d, i) => (
            <figure className="dq" key={i}>
              <blockquote>“{d.quote}”</blockquote>
              <figcaption>
                <strong>{d.name}</strong>
                <span>{d.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
