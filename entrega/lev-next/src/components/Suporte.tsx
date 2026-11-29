import { suporte } from "@/data/content";
import { icons } from "@/data/icons";
import HScroll from "./HScroll";
import Svg from "./Svg";

export default function Suporte() {
  return (
    <section id="parceria" className="sec">
      <HScroll
        label="O que a Lev oferece ao revendedor"
        head={
          <header className="head">
            <h2 className="h2" data-split>
              {suporte.title}
            </h2>
            <span className="rule" aria-hidden="true" />
            <p className="sub" data-fade>
              {suporte.sub}
            </p>
          </header>
        }
        after={
          <div className="cta-row">
            <a className="pill" href="#cadastro">
              {suporte.cta}
            </a>
          </div>
        }
      >
        {suporte.cards.map((c, i) => (
          <article className="card sp" key={c.title}>
            <Svg html={icons.suporte[i]} className={`sp-ic${i % 2 ? " alt" : ""}`} />
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </article>
        ))}
      </HScroll>
    </section>
  );
}
