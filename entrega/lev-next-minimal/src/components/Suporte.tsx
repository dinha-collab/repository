import { suporte } from "@/data/content";
import { icons } from "@/data/icons";
import Svg from "./Svg";

export default function Suporte() {
  return (
    <section id="parceria" className="sec">
      <div className="wrap">
        <header className="head">
          <h2 className="h2" data-split>
            {suporte.title}
          </h2>
          <p className="sub" data-fade>
            {suporte.sub}
          </p>
        </header>
        <ul className="grid5" data-stagger>
          {suporte.cards.map((c, i) => (
            <li className="sp" key={c.title}>
              <Svg html={icons.suporte[i]} className="sp-ic" />
              <h3>{c.title}</h3>
              <p className="tx">{c.text}</p>
            </li>
          ))}
        </ul>
        <div className="cta-row" data-fade>
          <a className="pill" href="#cadastro">
            {suporte.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
