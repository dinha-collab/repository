import type { CSSProperties } from "react";
import { oportunidades } from "@/data/content";
import HScroll from "./HScroll";

export default function Oportunidades() {
  return (
    <section id="ecossistema" className="sec">
      <HScroll
        label="Oportunidades de negócio"
        head={
          <header className="head">
            <h2 className="h2" data-split>
              {oportunidades.title}
            </h2>
            <span className="rule" aria-hidden="true" />
            <p className="sub" data-fade>
              {oportunidades.sub}
            </p>
          </header>
        }
      >
        {oportunidades.cards.map((c) => (
          <a
            className="card op"
            key={c.n}
            href="#cadastro"
            style={{ "--cbg": c.bg, "--ink": c.ink } as CSSProperties}
            aria-label={`${c.chip}: ${c.title}. Quero revender`}
          >
            <div className="op-top">
              <span className="op-n" aria-hidden="true">
                {c.n}
              </span>
              <img src={c.image} alt={c.alt} loading="lazy" />
              <span className="chip">{c.chip}</span>
            </div>
            <div className="op-bot">
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </div>
          </a>
        ))}
      </HScroll>
    </section>
  );
}
