import { Fragment } from "react";
import { perfil } from "@/data/content";
import { icons } from "@/data/icons";
import Svg from "./Svg";

/** Perfil de loja: três fileiras de etiquetas em movimento contínuo, alternando o sentido. */
export default function Perfil() {
  return (
    <section id="perfil" className="sec">
      <div className="wrap">
        <header className="head center">
          <h2 className="h2" data-split>
            {perfil.title}
          </h2>
          <span className="rule" aria-hidden="true" />
          <p className="sub" data-fade>
            {perfil.sub}
          </p>
        </header>
      </div>
      <div className="mq" aria-label="Tipos de loja que revendem Lev" data-fade>
        {icons.marquee.map((row, r) => (
          <div className={`mq-row${r % 2 ? " rev" : ""}`} key={r}>
            <ul className="mq-track">
              {[0, 1, 2, 3].map((rep) => (
                <Fragment key={rep}>
                  {row.map((item) => (
                    <Fragment key={`${rep}-${item.label}`}>
                      <li className="mq-ic" aria-hidden="true">
                        <Svg html={item.icon} />
                      </li>
                      <li className="mq-pill" aria-hidden={rep > 0}>
                        {item.label}
                      </li>
                    </Fragment>
                  ))}
                </Fragment>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="wrap">
        <div className="cta-row center" data-fade>
          <a className="pill" href="#cadastro">
            {perfil.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
