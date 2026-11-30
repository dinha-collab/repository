import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BEAT } from "./config";

// Versão "render": só a bolsa, recortada, em fundo branco de estúdio.
// Sem texto e sem grafismo. Recortes gerados por scripts/prep_render.py.

const INOUT = Easing.bezier(0.65, 0, 0.35, 1);
const OUT = Easing.bezier(0.16, 1, 0.3, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const b = (beats: number) => Math.round(beats * BEAT);
const logZoom = (p: number, a: number, z: number) => a * (z / a) ** p;

/** Recortes: tamanho do PNG, linha da base da bolsa e largura máxima da bolsa dentro dele. */
const GIRO = {
  w: 1400,
  h: 1000,
  base: 800,
  bagW: 1150,
  srcs: Array.from({ length: 7 }, (_, i) => `bolsa/render/giro/${String(i).padStart(3, "0")}.png`),
};
const TOTE = { w: 1200, h: 1600, base: 1500, bagH: 1400 };

const useStage = () => {
  const { width: W, height: H } = useVideoConfig();
  const portrait = H / W > 1.2;
  const landscape = W / H > 1.2;
  return { W, H, portrait, landscape, floorY: H * (portrait ? 0.62 : landscape ? 0.8 : 0.76) };
};

/** Estúdio branco: branco puro com um chão levemente mais escuro, sem horizonte marcado. */
const Studio: React.FC = () => {
  const { H } = useStage();
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse 120% 70% at 50% 40%, #ffffff 0%, #ffffff 55%, #f1f1f1 100%)`,
      }}
    >
      <AbsoluteFill style={{ top: H * 0.55, background: "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.035) 100%)" }} />
    </AbsoluteFill>
  );
};

/** Sombra de contato no chão (macia, mais escura no centro). */
const ContactShadow: React.FC<{ cx: number; y: number; w: number; lift?: number }> = ({ cx, y, w, lift = 0 }) => {
  const k = 1 - Math.min(0.5, lift / 120);
  return (
    <>
      <div
        style={{
          position: "absolute",
          left: cx - (w * 0.6) / 2,
          top: y - w * 0.035,
          width: w * 0.6 * (2 - k),
          height: w * 0.07,
          translate: `${(-w * 0.6 * (1 - k)) / 2}px 0px`,
          borderRadius: "50%",
          background: "radial-gradient(closest-side, rgba(0,0,0,0.45), rgba(0,0,0,0))",
          opacity: 0.8 * k,
          filter: "blur(6px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: cx - w / 2,
          top: y - w * 0.06,
          width: w,
          height: w * 0.12,
          borderRadius: "50%",
          background: "radial-gradient(closest-side, rgba(0,0,0,0.16), rgba(0,0,0,0))",
          filter: "blur(14px)",
        }}
      />
    </>
  );
};

/**
 * Um recorte posicionado pela base: a base da bolsa encosta em (cx, floorY - lift).
 * Desenha também o reflexo sutil no chão.
 */
const Cutout: React.FC<{
  src: string;
  canvas: { w: number; h: number; base: number };
  scale: number;
  cx: number;
  floorY: number;
  lift?: number;
  opacity?: number;
  reflection?: boolean;
}> = ({ src, canvas, scale, cx, floorY, lift = 0, opacity = 1, reflection = true }) => {
  const w = canvas.w * scale;
  const h = canvas.h * scale;
  const left = cx - w / 2;
  const top = floorY - lift - canvas.base * scale;
  const url = staticFile(src);
  const pb = (1 - canvas.base / canvas.h) * 100;
  return (
    <>
      {reflection && (
        <div
          style={{
            position: "absolute",
            left,
            top: top + 2 * lift,
            width: w,
            height: h,
            scale: "1 -1",
            transformOrigin: `50% ${canvas.base * scale}px`,
            opacity: 0.12 * opacity,
            WebkitMaskImage: `linear-gradient(to top, #000 ${pb}%, transparent ${pb + 22}%)`,
          }}
        >
          <Img src={url} style={{ width: "100%", height: "100%" }} />
        </div>
      )}
      <Img src={url} style={{ position: "absolute", left, top, width: w, height: h, opacity }} />
    </>
  );
};

/* ---------- cenas ---------- */

/** Bolsa inteira: começa de frente e "vira" para a lateral com uma dissolução lenta. */
const ToteScene: React.FC<{ f: number; dur: number; turnAt?: number; push: [number, number] }> = ({ f, dur, turnAt, push }) => {
  const S = useStage();
  const toteH = S.portrait ? S.H * 0.5 : S.H * 0.74;
  const s = (toteH / TOTE.bagH) * logZoom(interpolate(f, [0, dur], [0, 1], clamp), push[0], push[1]);
  const lift = 14 + Math.sin((f / 30) * Math.PI * 0.8) * 8;
  // troca de ângulo em corte seco na batida, com um leve deslize (sem imagem dupla)
  const mix = turnAt != null && f >= turnAt ? 1 : 0;
  const drift = turnAt != null && f >= turnAt ? (1 - OUT(Math.min(1, (f - turnAt) / 12))) * S.W * 0.03 : 0;
  const canvas = { w: TOTE.w, h: TOTE.h, base: TOTE.base };
  return (
    <AbsoluteFill>
      <Studio />
      <ContactShadow cx={S.W / 2} y={S.floorY} w={toteH * 0.95} lift={lift} />
      <Cutout src="bolsa/render/tote-frente.png" canvas={canvas} scale={s} cx={S.W / 2 + drift} floorY={S.floorY} lift={lift} opacity={1 - mix} />
      {mix > 0 && <Cutout src="bolsa/render/tote-lado.png" canvas={canvas} scale={s} cx={S.W / 2 + drift} floorY={S.floorY} lift={lift} opacity={mix} />}
    </AbsoluteFill>
  );
};

/** Giro 360° tipo mesa giratória: acelera, dá duas voltas e para de frente. */
const Turntable: React.FC<{ f: number; dur: number }> = ({ f, dur }) => {
  const S = useStage();
  const n = GIRO.srcs.length;
  const bagW = S.portrait ? S.W * 0.86 : S.landscape ? S.H * 0.95 : S.W * 0.78;
  const s = (bagW / GIRO.bagW) * logZoom(interpolate(f, [0, dur], [0, 1], clamp), 1.06, 1);
  const pos = interpolate(f, [0, dur - 12], [0, 2 * n], { ...clamp, easing: Easing.bezier(0.45, 0, 0.25, 1) });
  const i = Math.min(Math.floor(pos), 2 * n);
  const frac = pos - Math.floor(pos);
  // cada vista nova "chega" com um leve deslize no sentido do giro (sem dissolver: nada de imagem dupla)
  const slide = (1 - OUT(Math.min(1, frac * 3))) * bagW * 0.025 * (i < 2 * n ? 1 : 0);
  const lift = 18 + Math.sin((f / 30) * Math.PI * 0.8) * 6;
  const canvas = { w: GIRO.w, h: GIRO.h, base: GIRO.base };
  return (
    <AbsoluteFill>
      <Studio />
      <ContactShadow cx={S.W / 2} y={S.floorY} w={bagW} lift={lift} />
      <Cutout src={GIRO.srcs[i % n]} canvas={canvas} scale={s} cx={S.W / 2 + slide} floorY={S.floorY} lift={lift} />
    </AbsoluteFill>
  );
};

/** Close de detalhe em tela cheia, com push lento (macro de estúdio). */
const Close: React.FC<{ f: number; src: string; foco: [number, number]; dur: number; from: number; to: number }> = ({ f, src, foco, dur, from, to }) => {
  const p = interpolate(f, [0, dur], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#111" }}>
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: `${foco[0] * 100}% ${foco[1] * 100}%`,
          transformOrigin: `${foco[0] * 100}% ${foco[1] * 100}%`,
          scale: `${logZoom(OUT(p) * 0.4 + p * 0.6, from, to)}`,
          filter: "brightness(1.1) contrast(1.18) saturate(1.05)",
        }}
      />
    </AbsoluteFill>
  );
};

/* ---------- montagem (em batidas: 1 batida = 0,5 s; cortes no tempo da música) ---------- */

type Panel = { from: number; to: number; render: (f: number) => React.ReactNode };
const PANELS: Panel[] = [
  { from: b(0), to: b(8), render: (f) => <ToteScene f={f} dur={b(8)} turnAt={b(4)} push={[1, 1.06]} /> },
  { from: b(8), to: b(15), render: (f) => <Turntable f={f} dur={b(7)} /> },
  { from: b(15), to: b(18), render: (f) => <Close f={f} src="bolsa/close-zeedog.jpg" foco={[0.45, 0.47]} dur={b(3)} from={1.12} to={1.02} /> },
  { from: b(18), to: b(21), render: (f) => <Close f={f} src="bolsa/close-cordao.jpg" foco={[0.45, 0.6]} dur={b(3)} from={1.04} to={1.16} /> },
  { from: b(21), to: b(24), render: (f) => <Close f={f} src="bolsa/close-etiqueta.jpg" foco={[0.55, 0.42]} dur={b(3)} from={1.04} to={1.16} /> },
  { from: b(24), to: b(30), render: (f) => <ToteScene f={f} dur={b(6)} push={[1.1, 1]} /> },
];

/** Dissoluções curtas (em frames) na entrada de cada cena; o drop (b8) é corte seco. */
const XFADE: Record<number, number> = { [b(15)]: 4, [b(18)]: 4, [b(21)]: 4, [b(24)]: 8 };
export const CLEAN_CUTS = PANELS.map((p) => p.from).slice(1);

export const Clean: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeToWhite = interpolate(frame, [b(29), b(30) - 1], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ background: "#fff", overflow: "hidden" }}>
      {PANELS.map((p, i) => {
        const x = XFADE[p.from] ?? 0;
        const xOut = XFADE[p.to] ?? 0;
        if (frame < p.from - x || frame >= p.to + xOut) return null;
        const opacity = x ? interpolate(frame, [p.from - x, p.from + x], [0, 1], { ...clamp, easing: INOUT }) : 1;
        return (
          <AbsoluteFill key={i} style={{ opacity }}>
            {p.render(frame - p.from)}
          </AbsoluteFill>
        );
      })}
      <AbsoluteFill style={{ background: "#fff", opacity: fadeToWhite }} />
    </AbsoluteFill>
  );
};
