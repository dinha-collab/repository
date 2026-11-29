"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { gsap, MQ, useGsap } from "@/lib/gsap";
import { mapa } from "@/data/content";
import { icons, lojas, mapSvg, ufs } from "@/data/icons";
import Svg from "./Svg";

type Tipo = "lev" | "rede";

const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
const index = lojas.map((s) => norm(`${s.n} ${s.a} ${s.u} ${ufs[s.u] ?? ""}`));
const LEGEND: { tipo: Tipo; label: string; icon: string }[] = [
  { tipo: "lev", label: "Lojas Lev", icon: icons.pinLev },
  { tipo: "rede", label: "Rede parceira", icon: icons.pinRede },
];

/** Mapa da rede: 166 pins caem no mapa; busca filtra os pins e mostra a contagem por tipo. */
export default function Mapa() {
  const root = useRef<HTMLElement>(null);
  const [query, setQuery] = useState("");
  const [show, setShow] = useState<Record<Tipo, boolean>>({ lev: true, rede: true });
  const [hover, setHover] = useState<string | null>(null);

  const q = norm(query);
  const matches = useMemo(() => index.map((text) => !q || text.includes(q)), [q]);
  const counts = useMemo(() => {
    const c: Record<Tipo, number> = { lev: 0, rede: 0 };
    if (q) lojas.forEach((s, i) => matches[i] && c[s.t]++);
    return c;
  }, [q, matches]);
  const total = lojas.reduce((n, s, i) => n + (matches[i] && show[s.t] ? 1 : 0), 0);

  // aplica filtro e destaque por estado direto nos nós do SVG
  useEffect(() => {
    root.current?.querySelectorAll<SVGGElement>(".node").forEach((node) => {
      const i = Number(node.dataset.i);
      const on = matches[i] && show[lojas[i].t];
      node.style.opacity = !on ? "0" : hover === null || hover === lojas[i].u ? "1" : "0.2";
      node.style.pointerEvents = on ? "" : "none";
    });
  }, [matches, show, hover]);

  useEffect(() => {
    const nodes = Array.from(root.current?.querySelectorAll<SVGGElement>(".node") ?? []);
    const enter = (e: Event) => setHover(lojas[Number((e.currentTarget as SVGGElement).dataset.i)].u);
    const leave = () => setHover(null);
    nodes.forEach((n) => {
      n.addEventListener("mouseenter", enter);
      n.addEventListener("mouseleave", leave);
    });
    return () =>
      nodes.forEach((n) => {
        n.removeEventListener("mouseenter", enter);
        n.removeEventListener("mouseleave", leave);
      });
  }, []);

  useGsap(root, (mm, sel) => {
    mm.add(MQ.motion, () => {
      const [map] = sel(".map");
      const pins = Array.from(map.querySelectorAll<SVGUseElement>(".node use"));
      const dist = (u: SVGUseElement) => Math.hypot(Number(u.getAttribute("x")) - 455, Number(u.getAttribute("y")) - 520);
      pins.sort((a, b) => dist(a) - dist(b));
      const tl = gsap.timeline({ scrollTrigger: { trigger: map, start: "top 72%", once: true } });
      tl.from(map.querySelector("svg"), { scale: 0.96, autoAlpha: 0, duration: 0.8, ease: "power2.out", transformOrigin: "50% 50%" }).from(
        pins,
        { y: -60, autoAlpha: 0, duration: 0.42, ease: "back.out(1.6)", stagger: 0.004 },
        0.15,
      );
    });
  });

  return (
    <section id="lojas" className="sec" ref={root}>
      <div className="wrap rede">
        <div className="rede-txt">
          <header className="head">
            <h2 className="h2" data-split>
              {mapa.title}
            </h2>
            <span className="rule" aria-hidden="true" />
            <p className="sub" data-fade>
              {mapa.sub}
            </p>
          </header>
          <label className="search" data-fade>
            <Svg html={icons.searchSmall} />
            <input
              id="lj-search"
              type="search"
              placeholder={mapa.placeholder}
              aria-label={mapa.placeholder}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <div className="legend" role="group" aria-label="Mostrar no mapa" data-fade>
            {LEGEND.map((l) => (
              <button
                key={l.tipo}
                type="button"
                className="lg"
                aria-pressed={show[l.tipo]}
                onClick={() => setShow((s) => ({ ...s, [l.tipo]: !s[l.tipo] }))}
              >
                <Svg html={l.icon} />
                {l.label}
                {q ? (
                  <span className={`lg-n ${l.tipo}`} aria-live="polite">
                    {counts[l.tipo]}
                  </span>
                ) : null}
              </button>
            ))}
          </div>
          {q && total === 0 ? <p className="muted">{mapa.empty}</p> : null}
        </div>
        <div className="map" dangerouslySetInnerHTML={{ __html: mapSvg }} />
      </div>
    </section>
  );
}
