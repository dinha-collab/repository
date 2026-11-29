"use client";

import { useRef } from "react";
import { gsap, MQ, useGsap } from "@/lib/gsap";
import { contato } from "@/data/content";
import { icons } from "@/data/icons";
import Svg from "./Svg";

/** Fechamento: a bike entra pela direita enquanto o box surge. */
export default function Contato() {
  const root = useRef<HTMLElement>(null);

  useGsap(root, (mm, q) => {
    mm.add(MQ.motion, () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: q(".ct")[0], start: "top 80%", once: true } });
      tl.from(q(".ct"), { y: 40, autoAlpha: 0, scale: 0.98, duration: 0.9, ease: "power3.out" })
        .from(q(".ct-img img"), { xPercent: 60, rotate: 6, autoAlpha: 0, duration: 1.1, ease: "power3.out" }, 0.2)
        .from(q(".ct-bolt"), { scale: 0, rotate: -30, duration: 0.6, ease: "back.out(2)" }, 0.8);
    });
  });

  return (
    <section id="contato" className="sec last" ref={root}>
      <div className="wrap">
        <div className="ct">
          <div className="ct-l">
            <h2 className="h2 ct-title">{contato.title}</h2>
            <span className="rule" aria-hidden="true" />
            <div className="ct-ctas">
              <a className="pill dark" href="#cadastro">
                {contato.cta}
              </a>
              <a className="pill ghost" href={`mailto:${contato.email}`}>
                <Svg html={icons.mail} />
                Falar por e-mail
              </a>
              <a className="pill ghost" href="#" data-todo="whatsapp a confirmar">
                <Svg html={icons.whats} />
                Falar por WhatsApp
              </a>
            </div>
          </div>
          <div className="ct-img">
            <img src={contato.image} alt={contato.alt} loading="lazy" />
          </div>
          <Svg html={icons.bolt} className="ct-bolt" />
        </div>
      </div>
    </section>
  );
}
