import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/fonts";
import { Bag360, footprint } from "./Bag360";
import { BEAT, config, T } from "./config";

// Fontes locais em public/fonts (troque pelos arquivos da marca, se houver)
const DISPLAY = "Display";
const UI = "UI";
loadFont({ family: DISPLAY, url: staticFile("fonts/display.woff2"), style: "italic", weight: "500" });
loadFont({ family: UI, url: staticFile("fonts/ui.woff2"), weight: "500" });

const C = config.cores;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const OUT = Easing.bezier(0.16, 1, 0.3, 1);
const INOUT = Easing.bezier(0.65, 0, 0.35, 1);
const SPIN = Easing.bezier(0.42, 0, 0.3, 1);
const b = (beats: number) => Math.round(beats * BEAT);
/** zoom em espaço log: lê como um travelling de velocidade constante */
const logZoom = (p: number, a: number, z: number) => a * (z / a) ** p;

/* ---------- layout por formato ---------- */
const useLayout = () => {
  const { width: W, height: H } = useVideoConfig();
  const u = Math.min(W, H) / 1080;
  const portrait = H / W > 1.2;
  const landscape = W / H > 1.2;
  return {
    W,
    H,
    u,
    portrait,
    landscape,
    safeX: (landscape ? 140 : 90) * u,
    safeY: (portrait ? 220 : 100) * u,
    bagH: portrait ? H * 0.42 : landscape ? H * 0.7 : H * 0.6,
    floorY: portrait ? H * 0.68 : landscape ? H * 0.86 : H * 0.82,
  };
};

/* ---------- peças ---------- */

/** Letras sobem de dentro de uma máscara, uma a uma. */
const Rise: React.FC<{ text: string; f: number; at: number; stagger?: number; style: React.CSSProperties }> = ({
  text,
  f,
  at,
  stagger = 1.5,
  style,
}) => (
  <div style={{ display: "flex", justifyContent: "inherit", ...style }}>
    {[...text].map((ch, i) => (
      <span key={i} style={{ display: "inline-block", overflow: "hidden", paddingBottom: "0.12em", marginBottom: "-0.12em" }}>
        <span
          style={{
            display: "inline-block",
            whiteSpace: "pre",
            translate: `0px ${interpolate(f, [at + i * stagger, at + i * stagger + 16], [110, 0], { ...clamp, easing: OUT })}%`,
          }}
        >
          {ch}
        </span>
      </span>
    ))}
  </div>
);

const Spotlight: React.FC<{ x: number; y: number; r: number; k?: number }> = ({ x, y, r, k = 1 }) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(ellipse ${r}px ${r * 0.8}px at ${x}px ${y}px, ${C.luz} 0%, rgba(58,37,22,${0.35 * k}) 45%, transparent 100%)`,
      opacity: k,
    }}
  />
);

const Shadow: React.FC<{ x: number; y: number; w: number; k?: number }> = ({ x, y, w, k = 1 }) => (
  <div
    style={{
      position: "absolute",
      left: x - w / 2,
      top: y - w * 0.06,
      width: w,
      height: w * 0.12,
      borderRadius: "50%",
      background: "radial-gradient(closest-side, rgba(0,0,0,0.75), transparent)",
      opacity: k,
    }}
  />
);

const Grain: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ opacity: 0.07, mixBlendMode: "overlay", pointerEvents: "none" }}>
      <svg width="100%" height="100%">
        <filter id="g">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={frame % 12} />
        </filter>
        <rect width="100%" height="100%" filter="url(#g)" />
      </svg>
    </AbsoluteFill>
  );
};

/* ---------- cenas (f = frame local da cena) ---------- */

/** Batidas 0–8: a luz encontra a bolsa no escuro. */
const Hook: React.FC<{ f: number }> = ({ f }) => {
  const L = useLayout();
  const lightX = interpolate(f, [0, b(3)], [-0.3 * L.W, L.W / 2], { ...clamp, easing: OUT });
  const bright = interpolate(f, [0, b(2.5)], [0.18, 1], { ...clamp, easing: Easing.bezier(0.5, 0, 0.3, 1) });
  const angle = interpolate(f, [0, b(8)], [-70, 0], { ...clamp, easing: OUT });
  const h = L.bagH * logZoom(interpolate(f, [0, b(8)], [0, 1], clamp), 0.9, 1);
  const titleSize = (L.portrait ? 150 : 130) * L.u;
  return (
    <AbsoluteFill style={{ background: C.fundo }}>
      <Spotlight x={lightX} y={L.floorY - L.bagH * 0.5} r={L.bagH * 1.1} k={bright} />
      <Shadow x={L.W / 2} y={L.floorY} w={L.bagH * 0.85 * footprint(angle)} k={bright} />
      <div style={{ position: "absolute", left: 0, right: 0, top: L.floorY - h, height: h, filter: `brightness(${bright})` }}>
        <Bag360 angle={angle} height={h} sheen={interpolate(f, [b(2), b(6)], [0, 1], clamp)} />
      </div>
      <div style={{ position: "absolute", top: L.safeY, left: 0, right: 0, justifyContent: "center", display: "flex" }}>
        <Rise
          text={config.chamada.toUpperCase()}
          f={f}
          at={b(2)}
          stagger={1}
          style={{ fontFamily: UI, fontSize: 40 * L.u, letterSpacing: "0.42em", color: C.acento, justifyContent: "center" }}
        />
      </div>
      <div
        style={
          L.landscape
            ? { position: "absolute", top: L.H * 0.42, left: L.safeX, display: "flex" }
            : { position: "absolute", top: L.floorY + (L.portrait ? 90 : 30) * L.u, left: 0, right: 0, display: "flex", justifyContent: "center" }
        }
      >
        <Rise
          text={config.produto}
          f={f}
          at={b(4.5)}
          stagger={2}
          style={{ fontFamily: DISPLAY, fontStyle: "italic", fontSize: titleSize, color: C.texto, justifyContent: L.landscape ? "flex-start" : "center", lineHeight: 1 }}
        />
      </div>
    </AbsoluteFill>
  );
};

/** Batidas 8–15: o giro de 360° entra no drop. */
const Spin: React.FC<{ f: number }> = ({ f }) => {
  const L = useLayout();
  const { fps } = useVideoConfig();
  const dur = b(T.giro[1] - T.giro[0]);
  const ang = (x: number) => interpolate(x, [0, dur - 5], [0, 360], { ...clamp, easing: SPIN });
  const angle = ang(f);
  const speed = ang(f + 0.5) - ang(f - 0.5);
  const punch = 1 + 0.08 * (1 - spring({ frame: f, fps, config: { damping: 14, stiffness: 180 } }));
  // últimos 8 frames: mergulho no fecho da frente, que vira o primeiro close
  const dive = interpolate(f, [dur - 9, dur], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const diveScale = logZoom(dive, 1, 5);
  const h = L.bagH * punch;
  const bg = config.produto.toUpperCase();
  return (
    <AbsoluteFill style={{ background: C.fundo }}>
      <Spotlight x={L.W / 2} y={L.floorY - L.bagH * 0.5} r={L.bagH * 1.2} />
      <div
        style={{
          position: "absolute",
          top: L.floorY - L.bagH * 0.62,
          left: 0,
          translate: `${interpolate(f, [0, dur], [0.15 * L.W, -0.55 * L.W], clamp)}px -50%`,
          whiteSpace: "nowrap",
          fontFamily: DISPLAY,
          fontStyle: "italic",
          fontSize: L.bagH * 0.62,
          lineHeight: 1,
          color: "transparent",
          WebkitTextStroke: `${2 * L.u}px ${C.acento}`,
          opacity: 0.45,
        }}
      >
        {bg} {bg}
      </div>
      <AbsoluteFill
        style={{
          scale: `${diveScale}`,
          transformOrigin: `50% ${L.floorY - h * 0.34}px`,
          filter: dive > 0 ? `blur(${dive * 8}px)` : undefined,
        }}
      >
        <Shadow x={L.W / 2} y={L.floorY} w={L.bagH * 0.85 * footprint(angle)} />
        <div style={{ position: "absolute", left: 0, right: 0, top: L.floorY - h, height: h }}>
          <Bag360 angle={angle} height={h} speed={speed} sheen={(angle / 360) % 1} />
        </div>
      </AbsoluteFill>
      <div
        style={{
          position: "absolute",
          bottom: L.safeY,
          left: 0,
          right: 0,
          textAlign: "center",
          fontFamily: UI,
          fontSize: 34 * L.u,
          letterSpacing: "0.3em",
          color: C.texto,
          opacity: 1 - dive,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {String(Math.round(angle)).padStart(3, "0")}°
      </div>
    </AbsoluteFill>
  );
};

/** Batidas 15–24: três closes, 1,5 s cada. */
const Detail: React.FC<{ f: number; i: number }> = ({ f, i }) => {
  const L = useLayout();
  const d = config.detalhes[i];
  const dur = b(3);
  const p = interpolate(f, [0, dur], [0, 1], clamp);
  // o primeiro close chega do mergulho e assenta; os outros fazem um push lento
  const s = i === 0 ? logZoom(OUT(p), 1.7, 1.12) : logZoom(p, 1.06, 1.22);
  const [fx, fy] = d.foco;
  const num = String(i + 1).padStart(2, "0");
  const titleSize = (L.portrait ? 96 : 84) * L.u;
  return (
    <AbsoluteFill style={{ background: C.fundo, overflow: "hidden" }}>
      <AbsoluteFill style={{ scale: `${s}`, transformOrigin: `${fx * 100}% ${fy * 100}%` }}>
        <Img src={staticFile(d.src)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: `${fx * 100}% ${fy * 100}%` }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "linear-gradient(to top, rgba(10,6,4,0.85) 0%, rgba(10,6,4,0) 45%)" }} />
      <div style={{ position: "absolute", left: L.safeX, right: L.safeX, bottom: L.safeY, color: C.texto }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 * L.u, marginBottom: 22 * L.u }}>
          <span style={{ fontFamily: UI, fontSize: 32 * L.u, letterSpacing: "0.2em", color: C.acento }}>{num}</span>
          <span
            style={{
              height: 2 * L.u,
              background: C.acento,
              width: interpolate(f, [3, 16], [0, 140 * L.u], { ...clamp, easing: OUT }),
            }}
          />
        </div>
        <Rise text={d.titulo} f={f} at={5} stagger={0.6} style={{ fontFamily: DISPLAY, fontStyle: "italic", fontSize: titleSize, lineHeight: 1.05, flexWrap: "wrap" }} />
        <div style={{ overflow: "hidden", marginTop: 18 * L.u }}>
          <div
            style={{
              fontFamily: UI,
              fontSize: 36 * L.u,
              letterSpacing: "0.08em",
              opacity: 0.85,
              translate: `0px ${interpolate(f, [12, 26], [110, 0], { ...clamp, easing: OUT })}%`,
            }}
          >
            {d.sub}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/** Batidas 24–30: cartão final. */
const End: React.FC<{ f: number }> = ({ f }) => {
  const L = useLayout();
  const { fps } = useVideoConfig();
  const sp = spring({ frame: f, fps, config: { damping: 18, stiffness: 90 } });
  const angle = interpolate(sp, [0, 1], [-40, 0]);
  const h = L.bagH * (L.portrait ? 0.95 : L.landscape ? 0.85 : 0.68) * interpolate(sp, [0, 1], [1.1, 1]);
  const bagCx = L.landscape ? L.W * 0.68 : L.W / 2;
  const floorY = L.portrait ? L.H * 0.56 : L.landscape ? L.floorY : L.H * 0.5;
  const textLeft = L.landscape;
  const align = textLeft ? "flex-start" : "center";
  const textBox: React.CSSProperties = textLeft
    ? { position: "absolute", left: L.safeX, width: L.W * 0.45, top: L.H * 0.3 }
    : { position: "absolute", left: L.safeX, right: L.safeX, top: floorY + (L.portrait ? 70 : 40) * L.u };
  return (
    <AbsoluteFill style={{ background: C.fundo }}>
      <Spotlight x={bagCx} y={floorY - h * 0.5} r={h * 1.15} />
      <Shadow x={bagCx} y={floorY} w={h * 0.85 * footprint(angle)} />
      <div style={{ position: "absolute", left: bagCx - L.W / 2, width: L.W, top: floorY - h, height: h }}>
        <Bag360 angle={angle} height={h} sheen={interpolate(f, [b(1), b(4)], [0, 1], clamp)} />
      </div>
      <div style={{ position: "absolute", top: L.safeY * (L.portrait ? 0.7 : 0.6), left: 0, right: 0, textAlign: "center" }}>
        <span style={{ fontFamily: UI, fontSize: 34 * L.u, letterSpacing: "0.5em", color: C.texto, opacity: interpolate(f, [b(0.5), b(1.5)], [0, 0.9], clamp) }}>
          {config.marca}
        </span>
      </div>
      <div style={{ ...textBox, display: "flex", flexDirection: "column", alignItems: align, color: C.texto }}>
        <Rise
          text={config.produto}
          f={f}
          at={4}
          stagger={2}
          style={{ fontFamily: DISPLAY, fontStyle: "italic", fontSize: (L.portrait ? 170 : 150) * L.u, lineHeight: 1, justifyContent: align }}
        />
        <div style={{ overflow: "hidden", marginTop: 16 * L.u }}>
          <div
            style={{
              fontFamily: UI,
              fontSize: 38 * L.u,
              opacity: 0.85,
              translate: `0px ${interpolate(f, [b(1.5), b(1.5) + 16], [110, 0], { ...clamp, easing: OUT })}%`,
              textAlign: textLeft ? "left" : "center",
            }}
          >
            {config.tagline}
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 22 * L.u, marginTop: 44 * L.u }}>
          <span style={{ height: 2 * L.u, background: C.acento, width: interpolate(f, [b(2.5), b(3.5)], [0, 90 * L.u], { ...clamp, easing: OUT }) }} />
          <Rise text={config.cta.toUpperCase()} f={f} at={b(2.5)} stagger={0.7} style={{ fontFamily: UI, fontSize: 40 * L.u, letterSpacing: "0.25em", color: C.acento }} />
          <span style={{ height: 2 * L.u, background: C.acento, width: textLeft ? 0 : interpolate(f, [b(2.5), b(3.5)], [0, 90 * L.u], { ...clamp, easing: OUT }) }} />
        </div>
        <div style={{ fontFamily: UI, fontSize: 32 * L.u, letterSpacing: "0.12em", marginTop: 26 * L.u, opacity: interpolate(f, [b(3.5), b(4.5)], [0, 0.7], clamp) }}>
          {config.handle}
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- montagem ---------- */

type Panel = { from: number; to: number; render: (f: number) => React.ReactNode };

const PANELS: Panel[] = [
  { from: b(T.hook[0]), to: b(T.hook[1]), render: (f) => <Hook f={f} /> },
  { from: b(T.giro[0]), to: b(T.giro[1]), render: (f) => <Spin f={f} /> },
  ...config.detalhes.map((_, i) => ({
    from: b(T.detalhes[0] + i * 3),
    to: b(T.detalhes[0] + (i + 1) * 3),
    render: (f: number) => <Detail f={f} i={i} />,
  })),
  { from: b(T.final[0]), to: b(T.final[1]), render: (f) => <End f={f} /> },
];

/** Cortes em chicote (as duas imagens na tela, A sai enquanto B entra), centrados na batida. */
const WHIPS = new Set([b(T.detalhes[0] + 3), b(T.detalhes[0] + 6), b(T.final[0])]);
const WHIP = 4; // frames de cada lado da batida

export const Launch: React.FC = () => {
  const frame = useCurrentFrame();
  const { width: W } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: C.fundo, overflow: "hidden" }}>
      {PANELS.map((p, i) => {
        const whipIn = WHIPS.has(p.from);
        const whipOut = WHIPS.has(p.to);
        const start = p.from - (whipIn ? WHIP : 0);
        const end = p.to + (whipOut ? WHIP : 0);
        if (frame < start || frame >= end) return null;
        let x = 0;
        let blur = 0;
        if (whipIn && frame < p.from + WHIP) {
          const w = INOUT((frame - (p.from - WHIP)) / (2 * WHIP));
          x = W * (1 - w);
          blur = Math.sin(w * Math.PI) * 14;
        }
        if (whipOut && frame >= p.to - WHIP) {
          const w = INOUT((frame - (p.to - WHIP)) / (2 * WHIP));
          x = -W * w;
          blur = Math.sin(w * Math.PI) * 14;
        }
        return (
          <AbsoluteFill key={i} style={{ translate: `${x}px 0px`, filter: blur > 0.5 ? `blur(${blur}px)` : undefined }}>
            {p.render(frame - p.from)}
          </AbsoluteFill>
        );
      })}
      <Grain />
    </AbsoluteFill>
  );
};
