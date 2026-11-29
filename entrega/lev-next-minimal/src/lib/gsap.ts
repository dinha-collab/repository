"use client";

import { useEffect, useLayoutEffect, type DependencyList, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  ScrollTrigger.config({ ignoreMobileResize: true });
}

/** Media queries usadas por todas as animações. */
export const MQ = {
  motion: "(prefers-reduced-motion: no-preference)",
  desktop: "(min-width: 901px) and (prefers-reduced-motion: no-preference)",
  mobile: "(max-width: 900px) and (prefers-reduced-motion: no-preference)",
  /** telas onde vale prender a seção: largas e com altura suficiente para o bloco caber */
  pin: "(min-width: 901px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)",
} as const;

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Registra animações GSAP com escopo e limpeza automática.
 * Tudo criado dentro de `mm.add(...)` é revertido ao desmontar ou quando a media query deixa de valer.
 */
export function useGsap(
  scope: RefObject<HTMLElement | null>,
  setup: (mm: gsap.MatchMedia, q: (selector: string) => HTMLElement[]) => void,
  deps: DependencyList = [],
) {
  useIsoLayoutEffect(() => {
    const root = scope.current;
    if (!root) return;
    const mm = gsap.matchMedia(root);
    const q = (selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector));
    setup(mm, q);
    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

/**
 * Resolve quando as fontes da marca estão prontas (ou após 2,5s, para nunca travar).
 * Títulos só podem ser divididos em linhas depois disso, senão a quebra fica com a medida da fonte provisória.
 */
export function fontsReady(): Promise<void> {
  if (typeof document === "undefined" || !document.fonts) return Promise.resolve();
  const load = Promise.all([document.fonts.load('900 1em "Gabarito"'), document.fonts.load('600 1em "Gabarito"')]).then(() => document.fonts.ready);
  return Promise.race([load.then(() => undefined, () => undefined), new Promise<void>((r) => setTimeout(r, 2500))]);
}

export { gsap, ScrollTrigger, SplitText, useIsoLayoutEffect };
