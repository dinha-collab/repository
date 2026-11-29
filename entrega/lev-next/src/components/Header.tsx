"use client";

import { useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import { nav } from "@/data/content";
import { icons } from "@/data/icons";
import Svg from "./Svg";

/** Header de vidro fixo: some ao rolar para baixo, volta ao rolar para cima. */
export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const openRef = useRef(open);
  openRef.current = open;

  useEffect(() => {
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        const y = self.scroll();
        setScrolled(y > window.innerHeight * 0.6);
        setHidden(y > window.innerHeight * 0.9 && self.direction === 1 && !openRef.current);
      },
    });
    return () => st.kill();
  }, []);

  useEffect(() => {
    document.body.classList.toggle("lock", open);
    return () => document.body.classList.remove("lock");
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className={`hdr${scrolled ? " scrolled" : ""}${hidden ? " hide" : ""}`}>
        <div className="nav">
          <a className="nav-logo" href="#topo" aria-label="Lev, início">
            <Svg html={icons.logo} />
          </a>
          <nav className="nav-links" aria-label="Principal">
            {nav.links.map((l) => (
              <a key={l.label} href={l.href}>
                {l.label}
                {l.chevron ? <Svg html={icons.chevron} /> : null}
              </a>
            ))}
          </nav>
          <div className="nav-right">
            <a className="pill sm nav-rev" href="#cadastro">
              {nav.cta}
            </a>
            <a className="pill sm nav-buy" href="#topo">
              {nav.buy}
            </a>
            <button className="nav-ic" type="button" aria-label="Buscar">
              <Svg html={icons.search} />
            </button>
            <a className="nav-login" href="#topo">
              {nav.login}
            </a>
            <a className="nav-ic" href="#topo" aria-label="Carrinho">
              <Svg html={icons.cart} />
            </a>
            <button
              className="burger"
              type="button"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              aria-expanded={open}
              aria-controls="mnav"
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div className={`mnav${open ? " open" : ""}`} id="mnav" aria-hidden={!open}>
        <nav aria-label="Menu">
          {[...nav.links.map((l) => ({ label: l.label, href: l.href })), { label: nav.buy, href: "#topo" }, { label: nav.login, href: "#topo" }].map(
            (l, i) => (
              <a key={l.label} href={l.href} style={{ transitionDelay: `${0.05 + i * 0.05}s` }} onClick={close} tabIndex={open ? 0 : -1}>
                {l.label}
              </a>
            ),
          )}
        </nav>
        <div className="mnav-foot">
          <a className="pill" href="#cadastro" onClick={close} tabIndex={open ? 0 : -1}>
            {nav.cta}
          </a>
          <small>Programa de revenda Lev · b2b@golev.com.br</small>
        </div>
      </div>
    </>
  );
}
