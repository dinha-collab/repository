"use client";

import { fontsReady, gsap, MQ, ScrollTrigger, useIsoLayoutEffect } from "@/lib/gsap";

/**
 * Animações de entrada compartilhadas, ligadas por atributo no HTML:
 *   data-split      título revelado por máscara
 *   data-fade       sobe e aparece (valor opcional = atraso em segundos)
 *   data-stagger    filhos entram em cascata
 *   data-clip       imagem revelada por máscara, com escala suave
 * Com "reduzir movimento" ativo no sistema nada é animado e o conteúdo fica visível.
 */
export default function Motion() {
  useIsoLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add(MQ.motion, () => {
      const all = <T extends Element = HTMLElement>(selector: string) => gsap.utils.toArray<T>(selector);
      const once = (trigger: Element, start = "top 88%"): ScrollTrigger.Vars => ({ trigger, start, once: true });

      // título revelado por máscara, de cima para baixo, como um bloco só:
      // a quebra de linha fica por conta do navegador e nunca depende do carregamento da fonte
      all("[data-split]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(0% 0% 100% 0%)", y: 28 },
          { clipPath: "inset(0% 0% -10% 0%)", y: 0, duration: 1, ease: "power3.out", clearProps: "clipPath,transform", scrollTrigger: once(el) },
        );
      });

      all(".rule:not(.hero-rule)").forEach((el) => {
        gsap.from(el, { scaleX: 0, transformOrigin: "0 50%", duration: 0.8, ease: "power3.out", delay: 0.15, scrollTrigger: once(el, "top 92%") });
      });

      all("[data-fade]").forEach((el) => {
        gsap.from(el, { y: 24, autoAlpha: 0, duration: 0.8, ease: "power2.out", delay: Number(el.dataset.fade) || 0.1, scrollTrigger: once(el, "top 92%") });
      });

      all("[data-stagger]").forEach((box) => {
        gsap.from(box.children, { y: 28, autoAlpha: 0, duration: 0.7, ease: "power2.out", stagger: 0.08, scrollTrigger: once(box, "top 86%") });
      });

      all("[data-clip]").forEach((el) => {
        const image = el.querySelector("img");
        const tl = gsap.timeline({ scrollTrigger: once(el, "top 88%") });
        tl.fromTo(el, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 1, ease: "power3.inOut", clearProps: "clipPath" });
        if (image) tl.from(image, { scale: 1.16, duration: 1.4, ease: "power2.out" }, 0);
      });

    });

    // trava: nenhum título passa de duas linhas. Se passar, a fonte encolhe até caber (piso de 22px).
    const fit = () => {
      document.querySelectorAll<HTMLElement>(".h2, .hero-title, .fab-title").forEach((el) => {
        el.style.fontSize = "";
        let size = parseFloat(getComputedStyle(el).fontSize);
        const lines = () => Math.round(el.getBoundingClientRect().height / parseFloat(getComputedStyle(el).lineHeight));
        while (lines() > 2 && size > 22) el.style.fontSize = `${--size}px`;
      });
    };
    fit();
    let fitTimer = 0;
    const onResize = () => {
      window.clearTimeout(fitTimer);
      fitTimer = window.setTimeout(fit, 150);
    };
    window.addEventListener("resize", onResize);
    fontsReady().then(() => {
      fit();
      ScrollTrigger.refresh();
    });

    // os gatilhos são criados por componente; reordena pela posição na página e recalcula
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      window.removeEventListener("load", refresh);
      window.removeEventListener("resize", onResize);
      window.clearTimeout(fitTimer);
      mm.revert();
    };
  }, []);

  return null;
}
