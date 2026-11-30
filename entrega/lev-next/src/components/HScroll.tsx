"use client";

import { useRef, type ReactNode, type UIEvent } from "react";
import { gsap, MQ, useGsap } from "@/lib/gsap";

type Props = { head: ReactNode; children: ReactNode; after?: ReactNode; label: string };

/**
 * Fila horizontal de cards.
 * Desktop: a seção prende na tela e os cards correm para o lado conforme a rolagem (pin + scrub).
 * Mobile ou movimento reduzido: carrossel nativo por gesto, com encaixe e barra de progresso.
 */
export default function HScroll({ head, children, after, label }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const setProgress = (p: number) => bar.current?.style.setProperty("--pr", Math.max(0, Math.min(1, p)).toFixed(3));

  useGsap(root, (mm, q) => {
    mm.add(MQ.pin, () => {
      const [pin] = q(".hz-pin");
      const [view] = q(".hz-view");
      const [track] = q(".hz-track");
      const dist = () => Math.max(0, track.scrollWidth - view.clientWidth);

      gsap.to(track, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: pin,
          start: () => `top ${Math.max(0, Math.round((window.innerHeight - pin.offsetHeight) / 2))}px`,
          end: () => `+=${Math.round(dist() * 1.1)}`,
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => setProgress(self.progress),
          onToggle: (self) => document.body.classList.toggle("pinning", self.isActive),
        },
      });
      root.current?.classList.add("is-pinned");
      return () => {
        root.current?.classList.remove("is-pinned");
        document.body.classList.remove("pinning");
        setProgress(0);
      };
    });
  });

  const onScroll = (e: UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const max = el.scrollWidth - el.clientWidth;
    if (max > 0) setProgress(el.scrollLeft / max);
  };

  return (
    <div className="hz" ref={root}>
      <div className="hz-pin">
        <div className="wrap">
          {head}
          <div className="hz-bar" ref={bar} aria-hidden="true">
            <i />
          </div>
          <div className="hz-view" onScroll={onScroll} role="group" aria-label={label}>
            <div className="hz-track">{children}</div>
          </div>
          {after}
        </div>
      </div>
    </div>
  );
}
