"use client";

import { useRef } from "react";
import { fontsReady, gsap, MQ, SplitText, useGsap } from "@/lib/gsap";
import { hero } from "@/data/content";

/** Abertura: foto com escala suave e parallax, título revelado por máscara linha a linha. */
export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGsap(root, (mm, q) => {
    mm.add(MQ.motion, () => {
      const [media] = q(".hero-media img");
      const [title] = q(".hero-title");
      const rest = q(".hero-rule, .hero-text, .hero-cta");

      gsap.from(media, { scale: 1.14, duration: 1.8, ease: "power2.out" });
      gsap.from(rest, { y: 24, autoAlpha: 0, duration: 0.8, ease: "power2.out", stagger: 0.1, delay: 0.55 });
      // o título espera a fonte para ser dividido em linhas
      let split: SplitText | undefined;
      let alive = true;
      gsap.set(title, { autoAlpha: 0 });
      fontsReady().then(() => {
        if (!alive) return;
        gsap.set(title, { autoAlpha: 1 });
        split = SplitText.create(title, {
          type: "lines",
          mask: "lines",
          linesClass: "ln",
          autoSplit: true,
          onSplit: (self) => gsap.from(self.lines, { yPercent: 105, duration: 1, ease: "power3.out", stagger: 0.1 }),
        });
      });

      // parallax: a foto desce mais devagar que a página, o texto sai um pouco antes
      gsap.to(media, { yPercent: 12, ease: "none", scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true } });
      gsap.to(q(".hero-in"), { y: -48, autoAlpha: 0.2, ease: "none", scrollTrigger: { trigger: root.current, start: "55% top", end: "bottom top", scrub: true } });

      return () => {
        alive = false;
        split?.revert();
        gsap.set(title, { clearProps: "opacity,visibility" });
      };
    });
  });

  return (
    <section id="topo" className="hero" ref={root}>
      <div className="hero-media">
        <img src={hero.image} alt={hero.alt} fetchPriority="high" />
      </div>
      <div className="hero-shade" aria-hidden="true" />
      <div className="wrap hero-in">
        <h1 className="hero-title">{hero.title}</h1>
        <span className="rule hero-rule" aria-hidden="true" />
        <p className="hero-text">{hero.text}</p>
        <a className="pill hero-cta" href="#cadastro">
          {hero.cta}
        </a>
      </div>
    </section>
  );
}
