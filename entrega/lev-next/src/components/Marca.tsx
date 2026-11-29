import { marca } from "@/data/content";
import { icons } from "@/data/icons";
import Svg from "./Svg";

export default function Marca() {
  const r = marca.reputacao;
  return (
    <section id="resultados" className="sec">
      <div className="wrap">
        <header className="head">
          <h2 className="h2" data-split>
            {marca.title}
          </h2>
          <span className="rule" aria-hidden="true" />
          <p className="sub" data-fade>
            {marca.sub}
          </p>
        </header>
        <div className="aw snap" data-stagger>
          {marca.cards.map((c) => (
            <a className="card aw-card" href="#resultados" key={c.title}>
              <div className="aw-top" data-clip>
                <img src={c.image} alt={c.alt} loading="lazy" />
                <span className="aw-logo">
                  <img src={c.logo} alt={c.logoAlt} loading="lazy" />
                </span>
              </div>
              <div className="aw-bot">
                <p className="aw-eb">{c.eyebrow}</p>
                <h3>{c.title}</h3>
                <span className="aw-go">{c.go} →</span>
              </div>
            </a>
          ))}
          <a className="card aw-card aw-rep" href="#resultados">
            <div className="aw-top rep">
              <div className="aw-big">
                {r.big} <Svg html={icons.star} />
              </div>
              <div className="aw-nps">{r.nps}</div>
            </div>
            <div className="aw-bot">
              <p className="aw-eb">{r.eyebrow}</p>
              <h3>{r.title}</h3>
              <span className="aw-go">{r.go} →</span>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
