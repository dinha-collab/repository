import { oportunidades } from "@/data/content";

export default function Oportunidades() {
  return (
    <section id="ecossistema" className="sec">
      <div className="wrap">
        <header className="head">
          <h2 className="h2" data-split>
            {oportunidades.title}
          </h2>
          <p className="sub" data-fade>
            {oportunidades.sub}
          </p>
        </header>
        <div className="grid3" data-stagger>
          {oportunidades.cards.map((c) => (
            <a className="op" key={c.n} href="#cadastro">
              <div className="op-img" style={{ background: c.bg }} data-clip>
                <img src={c.image} alt={c.alt} loading="lazy" />
              </div>
              <p className="eb">{c.chip}</p>
              <h3>{c.title}</h3>
              <p className="tx">{c.text}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
