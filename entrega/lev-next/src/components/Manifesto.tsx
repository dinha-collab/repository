"use client";

import { useRef } from "react";
import { gsap, MQ, ScrollTrigger, useGsap } from "@/lib/gsap";
import { manifesto } from "@/data/content";

/** Manifesto: o texto acende palavra por palavra. No desktop a tela fica presa enquanto se lê. */
export default function Manifesto() {
  const root = useRef<HTMLElement>(null);
  const words = manifesto.text.split(" ");

  useGsap(root, (mm, q) => {
    const read = (trigger: gsap.DOMTarget, vars: ScrollTrigger.Vars) => {
      const w = q(".mani .w");
      gsap.set(w, { opacity: 0.16 });
      gsap.to(w, { opacity: 1, ease: "none", stagger: 0.12, scrollTrigger: { trigger, scrub: 0.4, ...vars } });
    };
    mm.add({ pin: MQ.pin, motion: MQ.motion }, (ctx) => {
      const { pin, motion } = ctx.conditions as { pin: boolean; motion: boolean };
      if (!motion) return;
      if (pin) read(q(".mani-pin")[0], { start: "center center", end: "+=85%", pin: true, anticipatePin: 1 });
      else read(q(".mani")[0], { start: "top 82%", end: "bottom 48%" });
    });
  });

  return (
    <section id="estrutura" className="sec mani-sec" ref={root}>
      <div className="wrap mani-pin">
        <h2 className="h2" data-split>
          {manifesto.title}
        </h2>
        <span className="rule" aria-hidden="true" />
        <p className="mani" aria-label={manifesto.text}>
          {words.map((word, i) => (
            <span className="w" key={i} aria-hidden="true">
              {word}{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
