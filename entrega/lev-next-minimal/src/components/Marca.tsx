import { marca } from "@/data/content";

export default function Marca() {
  const r = marca.reputacao;
  return (
    <section id="resultados" className="sec">
      <div className="wrap">
        <header className="head">
          <h2 className="h2" data-split>
            {marca.title}
          </h2>
          <p className="sub" data-fade>
            {marca.sub}
          </p>
        </header>
        <ul className="aw" data-stagger>
          {marca.cards.map((c) => (
            <li key={c.title}>
              <img className="aw-logo" src={c.logo} alt={c.logoAlt} loading="lazy" />
              <p className="eb">{c.eyebrow}</p>
              <h3>{c.title}</h3>
            </li>
          ))}
          <li>
            <p className="aw-big">
              {r.big}
              <span>★</span>
            </p>
            <p className="eb">{r.eyebrow}</p>
            <h3>{r.title}</h3>
          </li>
        </ul>
      </div>
    </section>
  );
}
