import { depoimentos } from "@/data/content";
import { icons } from "@/data/icons";
import Svg from "./Svg";

export default function Depoimentos() {
  return (
    <section id="depoimentos" className="sec" aria-label="Depoimentos de revendedores">
      <div className="wrap">
        <header className="head">
          <h2 className="h2" data-split>
            {depoimentos.title}
          </h2>
          <span className="rule" aria-hidden="true" />
        </header>
        <div className="dq-grid" data-stagger>
          {depoimentos.items.map((d, i) => (
            <figure className="dq" key={i}>
              <div className="card dq-box">
                <span className="dq-q" aria-hidden="true">
                  “
                </span>
                <blockquote>{d.quote}</blockquote>
              </div>
              <figcaption>
                <Svg html={icons.avatar} className="dq-av" />
                <span className="dq-who">
                  <strong>{d.name}</strong>
                  <span>{d.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
