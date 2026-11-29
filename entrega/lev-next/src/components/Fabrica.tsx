"use client";

import { useRef } from "react";
import { gsap, MQ, useGsap } from "@/lib/gsap";
import { fabrica } from "@/data/content";

/** Fábrica em tela cheia com painel de vidro: escala suave e parallax na foto, vidro entra por cima. */
export default function Fabrica() {
  const root = useRef<HTMLElement>(null);

  useGsap(root, (mm, q) => {
    mm.add(MQ.motion, () => {
      const [photo] = q(".fab-media img");
      gsap.fromTo(
        photo,
        { scale: 1.2, yPercent: -6 },
        { scale: 1.02, yPercent: 6, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } },
      );
      const tl = gsap.timeline({ scrollTrigger: { trigger: q(".fab-panel")[0], start: "top 86%", once: true } });
      tl.from(q(".fab-panel"), { y: 56, autoAlpha: 0, duration: 1, ease: "power3.out" }).from(
        q(".fab-stat"),
        { y: 20, autoAlpha: 0, duration: 0.7, ease: "power2.out", stagger: 0.1 },
        0.35,
      );
    });
  });

  return (
    <section id="producao" className="fab" ref={root}>
      <div className="fab-media">
        <img src={fabrica.image} alt={fabrica.alt} loading="lazy" />
      </div>
      <div className="fab-shade" aria-hidden="true" />
      <div className="wrap fab-in">
        <div className="glass fab-panel">
          <div className="fab-txt">
            <h2 className="fab-title">{fabrica.title}</h2>
            <span className="rule light" aria-hidden="true" />
            <p>{fabrica.text}</p>
          </div>
          <ul className="fab-stats">
            {fabrica.stats.map((s) => (
              <li className="glass-tile fab-stat" key={s.label}>
                <b>{s.value}</b>
                <span>{s.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
