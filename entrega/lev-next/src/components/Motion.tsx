"use client";

import { fontsReady, gsap, MQ, ScrollTrigger, SplitText, useIsoLayoutEffect } from "@/lib/gsap";

/**
 * Animações de entrada compartilhadas, ligadas por atributo no HTML:
 *   data-split      título revelado por máscara, linha a linha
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

      // os títulos ficam ocultos até a fonte chegar; só então são divididos em linhas e revelados
      const titles = all("[data-split]");
      const splits: SplitText[] = [];
      let alive = true;
      gsap.set(titles, { autoAlpha: 0 });
      fontsReady().then(() => {
        if (!alive) return;
        gsap.set(titles, { autoAlpha: 1 });
        titles.forEach((el) =>
          splits.push(
            SplitText.create(el, {
              type: "lines",
              mask: "lines",
              linesClass: "ln",
              autoSplit: true,
              onSplit: (self) => gsap.from(self.lines, { yPercent: 105, duration: 0.9, ease: "power3.out", stagger: 0.08, scrollTrigger: once(el) }),
            }),
          ),
        );
        ScrollTrigger.refresh();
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

      return () => {
        alive = false;
        splits.forEach((s) => s.revert());
        gsap.set(titles, { clearProps: "opacity,visibility" });
      };
    });

    // os gatilhos são criados por componente; reordena pela posição na página e recalcula
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      window.removeEventListener("load", refresh);
      mm.revert();
    };
  }, []);

  return null;
}
