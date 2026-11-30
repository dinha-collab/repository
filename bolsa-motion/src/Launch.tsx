import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  random,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont } from "@remotion/fonts";
import { BEAT, config, T } from "./config";

// Fontes locais em public/fonts: Archivo Black (títulos) e Inter Bold (apoio)
const DISPLAY = "Display";
const UI = "UI";
loadFont({ family: DISPLAY, url: staticFile("fonts/display.woff2"), weight: "400" });
loadFont({ family: UI, url: staticFile("fonts/ui.woff2"), weight: "700" });

const C = config.cores;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const OUT = Easing.bezier(0.16, 1, 0.3, 1);
const INOUT = Easing.bezier(0.65, 0, 0.35, 1);
const b = (beats: number) => Math.round(beats * BEAT);
/** zoom em espaço log: lê como um travelling de velocidade constante */
const logZoom = (p: number, a: number, z: number) => a * (z / a) ** p;

/* ---------- layout por formato ---------- */
const useLayout = () => {
  const { width: W, height: H } = useVideoConfig();
  const u = Math.min(W, H) / 1080;
  const portrait = H / W > 1.2;
  const landscape = W / H > 1.2;
  // no 16:9 a foto (vertical) ocupa a direita e o texto fica num painel à esquerda
  const photo = landscape ? { x: W * 0.44, y: 0, w: W * 0.56, h: H } : { x: 0, y: 0, w: W, h: H };
  const text = landscape
    ? { x: 110 * u, w: W * 0.44 - 200 * u, top: 120 * u, bottom: 120 * u }
    : { x: 80 * u, w: W - 160 * u, top: (portrait ? 230 : 90) * u, bottom: (portrait ? 300 : 90) * u };
  return { W, H, u, portrait, landscape, photo, text };
};

/* ---------- peças ---------- */

type Rect = { x: number; y: number; w: number; h: number };
const Photo: React.FC<{ src: string; foco: readonly number[]; zoom: number; x?: number; y?: number; rot?: number; panel?: Rect }> = ({
  src,
  foco,
  zoom,
  x = 0,
  y = 0,
  rot = 0,
  panel,
}) => {
  const L = useLayout();
  const [fx, fy] = foco;
  const r = panel ?? L.photo;
  return (
    <div style={{ position: "absolute", left: r.x, top: r.y, width: r.w, height: r.h, overflow: "hidden", background: C.papel }}>
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: `${fx * 100}% ${fy * 100}%`,
          scale: `${zoom}`,
          translate: `${x}px ${y}px`,
          rotate: `${rot}deg`,
          transformOrigin: `${fx * 100}% ${fy * 100}%`,
          filter: "contrast(1.06) saturate(1.1)",
        }}
      />
    </div>
  );
};

/** Título pesado que entra batendo: sobe de dentro de uma máscara. */
const Slam: React.FC<{ text: string; f: number; at: number; size: number; color?: string; style?: React.CSSProperties }> = ({
  text,
  f,
  at,
  size,
  color = C.tinta,
  style,
}) => (
  <div style={{ overflow: "hidden", paddingBottom: size * 0.08, marginBottom: -size * 0.08, ...style }}>
    <div
      style={{
        fontFamily: DISPLAY,
        fontSize: size,
        lineHeight: 0.95,
        textTransform: "uppercase",
        letterSpacing: "-0.01em",
        color,
        whiteSpace: "nowrap",
        translate: `0px ${interpolate(f, [at, at + 10], [105, 0], { ...clamp, easing: OUT })}%`,
      }}
    >
      {text}
    </div>
  </div>
);

/** Etiqueta: a barra colorida varre da esquerda e o texto entra por dentro dela. */
const Bar: React.FC<{ text: string; f: number; at: number; size: number; bg: string; fg?: string; font?: string }> = ({
  text,
  f,
  at,
  size,
  bg,
  fg = C.tinta,
  font = DISPLAY,
}) => {
  const wipe = interpolate(f, [at, at + 8], [100, 0], { ...clamp, easing: OUT });
  return (
    <div style={{ display: "inline-block", background: bg, padding: `${size * 0.18}px ${size * 0.32}px`, clipPath: `inset(0 ${wipe}% 0 0)` }}>
      <div style={{ overflow: "hidden" }}>
        <div
          style={{
            fontFamily: font,
            fontSize: size,
            lineHeight: 1,
            textTransform: "uppercase",
            color: fg,
            whiteSpace: "nowrap",
            letterSpacing: font === UI ? "0.08em" : "-0.01em",
            translate: `0px ${interpolate(f, [at + 3, at + 12], [110, 0], { ...clamp, easing: OUT })}%`,
          }}
        >
          {text}
        </div>
      </div>
    </div>
  );
};

/** Painel de texto do 16:9 (os outros formatos escrevem por cima da foto). */
const SidePanel: React.FC<{ color?: string }> = ({ color = C.tinta }) => {
  const L = useLayout();
  return L.landscape ? <div style={{ position: "absolute", left: 0, top: 0, width: L.photo.x, height: L.H, background: color }} /> : null;
};

const Grain: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ opacity: 0.06, mixBlendMode: "overlay", pointerEvents: "none" }}>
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

const Abertura: React.FC<{ f: number; i: number }> = ({ f, i }) => {
  const p = config.fotos.abertura[i];
  const z = i === 0 ? logZoom(f / b(4), 1, 1.07) : logZoom(f / b(4), 1.04, 1.12);
  return (
    <AbsoluteFill style={{ background: C.tinta }}>
      <Photo src={p.src} foco={p.foco} zoom={z} />
    </AbsoluteFill>
  );
};

/** Textos da abertura: ficam fixos enquanto as duas fotos trocam por baixo. */
const AberturaTexto: React.FC<{ f: number }> = ({ f }) => {
  const L = useLayout();
  const big = (L.landscape ? 120 : L.portrait ? 150 : 120) * L.u;
  const dark = L.landscape ? C.papel : C.tinta;
  return (
    <AbsoluteFill>
      <SidePanel />
      <div style={{ position: "absolute", left: L.text.x, top: L.landscape ? L.H * 0.3 : L.text.top, width: L.text.w }}>
        <Slam text={config.linha1} f={f} at={2} size={big} color={dark} />
        <div style={{ marginTop: 18 * L.u }}>
          <Bar text={config.linha2} f={f} at={b(1)} size={big * 0.62} bg={C.lima} />
        </div>
      </div>
      <div style={{ position: "absolute", left: L.text.x, bottom: L.text.bottom }}>
        <Bar text={config.chamada} f={f} at={b(4)} size={64 * L.u} bg={C.rosa} />
      </div>
    </AbsoluteFill>
  );
};

/** 360° em stop-motion com as fotos reais: 1 volta lenta, 2 rápidas. */
export const giroPasso = (f: number) => {
  const n = config.fotos.giro.length;
  const slow = BEAT / 2; // meia batida por foto
  const fast = BEAT / 4;
  const v1 = n * slow;
  if (f < v1) return Math.floor(f / slow);
  return n + Math.floor((f - v1) / fast);
};

const Giro: React.FC<{ f: number }> = ({ f }) => {
  const L = useLayout();
  const { fps } = useVideoConfig();
  const n = config.fotos.giro.length;
  const step = giroPasso(f);
  const idx = step % n;
  // tremidinha de stop-motion: cada foto cai num lugar levemente diferente
  const jx = (random(`x${step}`) - 0.5) * 14 * L.u;
  const jy = (random(`y${step}`) - 0.5) * 10 * L.u;
  const jr = (random(`r${step}`) - 0.5) * 0.8;
  const punch = 1 + 0.12 * (1 - spring({ frame: f, fps, config: { damping: 13, stiffness: 200 } }));
  const firstLap = step < n;
  const deg = Math.min(360, Math.round(((step + 1) / n) * 360));
  const lap2 = step - n; // >= 0 na fase rápida
  const big = (L.landscape ? 230 : 260) * L.u;
  return (
    <AbsoluteFill style={{ background: C.papel }}>
      <Photo src={config.fotos.giro[idx]} foco={[0.5, 0.5]} zoom={1.04 * punch} x={jx} y={jy} rot={jr} />
      <SidePanel color={C.lima} />
      <div style={{ position: "absolute", left: L.text.x, top: L.landscape ? L.H * 0.32 : L.text.top, width: L.text.w }}>
        {firstLap ? (
          <div
            style={{
              display: "inline-block",
              background: C.tinta,
              color: C.lima,
              fontFamily: UI,
              fontSize: 54 * L.u,
              letterSpacing: "0.06em",
              padding: `${12 * L.u}px ${22 * L.u}px`,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {String(deg).padStart(3, "0")}°
          </div>
        ) : (
          <Slam text="360°" f={lap2} at={0} size={big} color={L.landscape ? C.tinta : C.tinta} />
        )}
      </div>
    </AbsoluteFill>
  );
};

const Detalhe: React.FC<{ f: number; i: number }> = ({ f, i }) => {
  const L = useLayout();
  const d = config.detalhes[i];
  const p = interpolate(f, [0, b(3)], [0, 1], clamp);
  // o primeiro close entra no drop do corte e assenta; os outros fazem um push lento
  const z = i === 0 ? logZoom(OUT(p), 1.35, 1.08) : i === 2 ? logZoom(p, 1.3, 1.45) : logZoom(p, 1.04, 1.16);
  const bg = C[d.cor];
  const fg = d.cor === "roxo" ? "#fff" : C.tinta;
  const num = String(i + 1).padStart(2, "0");
  return (
    <AbsoluteFill style={{ background: C.tinta }}>
      <Photo src={d.src} foco={d.foco} zoom={z} />
      <SidePanel color={bg} />
      {!L.landscape && <AbsoluteFill style={{ background: "linear-gradient(to top, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0) 40%)" }} />}
      <div
        style={{
          position: "absolute",
          left: L.text.x,
          width: L.text.w,
          ...(L.landscape ? { top: L.H * 0.36 } : { bottom: L.text.bottom }),
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 14 * L.u,
        }}
      >
        <Bar text={num} f={f} at={2} size={40 * L.u} bg={L.landscape ? C.tinta : bg} fg={L.landscape ? bg : fg} font={UI} />
        {L.landscape ? (
          <div style={{ fontFamily: DISPLAY, fontSize: 92 * L.u, lineHeight: 0.98, textTransform: "uppercase", color: fg }}>
            <Slam text={d.titulo.split(" ")[0]} f={f} at={5} size={92 * L.u} color={fg} />
            <Slam text={d.titulo.split(" ").slice(1).join(" ")} f={f} at={8} size={92 * L.u} color={fg} />
          </div>
        ) : (
          <Bar text={d.titulo} f={f} at={5} size={(L.portrait ? 76 : 64) * L.u} bg={bg} fg={fg} />
        )}
      </div>
    </AbsoluteFill>
  );
};

const Final: React.FC<{ f: number }> = ({ f }) => {
  const L = useLayout();
  const { fps } = useVideoConfig();
  const rise = spring({ frame: f - 2, fps, config: { damping: 20, stiffness: 120 } });
  const p = config.fotos.final;
  const side = !L.portrait;
  const sideW = L.landscape ? L.photo.x : L.W * 0.5;
  const blockH = side ? L.H : L.H * 0.34;
  const big = (L.landscape ? 118 : L.portrait ? 132 : 70) * L.u;
  const content = (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 6 * L.u }}>
      <Slam text={config.linha1} f={f} at={6} size={big} />
      <Slam text={config.linha2} f={f} at={10} size={big} />
      <div style={{ display: "flex", flexDirection: side && !L.landscape ? "column" : "row", alignItems: side && !L.landscape ? "flex-start" : "center", gap: 22 * L.u, marginTop: 28 * L.u }}>
        <Bar text={config.cta} f={f} at={b(1.5)} size={52 * L.u} bg={C.tinta} fg={C.lima} />
        <span
          style={{
            fontFamily: UI,
            fontSize: 40 * L.u,
            color: C.tinta,
            opacity: interpolate(f, [b(2.5), b(3.2)], [0, 1], clamp),
            translate: `${interpolate(f, [b(2.5), b(3.2)], [-20, 0], { ...clamp, easing: OUT })}px 0px`,
          }}
        >
          {config.handle}
        </span>
      </div>
    </div>
  );
  return (
    <AbsoluteFill style={{ background: C.papel }}>
      <Photo src={p.src} foco={p.foco} zoom={logZoom(f / b(6), 1.1, 1.0)} y={side ? 0 : -blockH * 0.42 * rise} panel={side ? { x: sideW, y: 0, w: L.W - sideW, h: L.H } : undefined} />
      {side ? (
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: sideW,
            height: L.H,
            background: C.lima,
            translate: `${(rise - 1) * sideW}px 0px`,
            display: "flex",
            alignItems: "center",
            paddingLeft: L.text.x,
          }}
        >
          {content}
        </div>
      ) : (
        <div
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            height: blockH,
            background: C.lima,
            translate: `0px ${(1 - rise) * blockH}px`,
            padding: `${50 * L.u}px ${L.text.x}px`,
            paddingBottom: L.portrait ? L.text.bottom * 0.7 : 60 * L.u,
            display: "flex",
            alignItems: "flex-start",
          }}
        >
          {content}
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ---------- montagem ---------- */

type Panel = { from: number; to: number; render: (f: number) => React.ReactNode };

const PANELS: Panel[] = [
  { from: b(0), to: b(4), render: (f) => <Abertura f={f} i={0} /> },
  { from: b(4), to: b(8), render: (f) => <Abertura f={f} i={1} /> },
  { from: b(T.giro[0]), to: b(T.giro[1]), render: (f) => <Giro f={f} /> },
  ...config.detalhes.map((_, i) => ({
    from: b(T.detalhes[0] + i * 3),
    to: b(T.detalhes[0] + (i + 1) * 3),
    render: (f: number) => <Detalhe f={f} i={i} />,
  })),
  { from: b(T.final[0]), to: b(T.final[1]), render: (f) => <Final f={f} /> },
];

/** Camadas por cima dos cortes (não acompanham o chicote). */
const OVERLAYS: Panel[] = [{ from: b(0), to: b(8), render: (f) => <AberturaTexto f={f} /> }];

/** Cortes em chicote (as duas imagens na tela, A sai enquanto B entra), centrados na batida. */
export const WHIPS = [b(4), b(T.detalhes[0] + 3), b(T.detalhes[0] + 6), b(T.final[0])];
const WHIP_SET = new Set(WHIPS);
const WHIP = 4; // frames de cada lado da batida

export const Launch: React.FC = () => {
  const frame = useCurrentFrame();
  const { width: W } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: C.tinta, overflow: "hidden" }}>
      {PANELS.map((p, i) => {
        const whipIn = WHIP_SET.has(p.from);
        const whipOut = WHIP_SET.has(p.to);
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
      {OVERLAYS.map((o, i) => (frame >= o.from && frame < o.to ? <AbsoluteFill key={`o${i}`}>{o.render(frame - o.from)}</AbsoluteFill> : null))}
      <Grain />
    </AbsoluteFill>
  );
};
