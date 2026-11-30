import React from "react";
import { Img, staticFile } from "remotion";
import { config } from "./config";

type Props = {
  /** Ângulo em graus (0 = frente, 90 = lateral, 180 = costas). Pode passar de 360. */
  angle: number;
  /** Altura da bolsa em px. */
  height: number;
  /** Velocidade angular em graus/frame, usada para o borrão de movimento. */
  speed?: number;
  /** Posição da faixa de brilho que atravessa o couro (0–1), ou null para não mostrar. */
  sheen?: number | null;
};

const mod = (a: number, n: number) => ((a % n) + n) % n;

const Layer: React.FC<{
  src: string;
  height: number;
  scaleX: number;
  x: number;
  opacity: number;
  shade: number;
  mirror?: boolean;
  sheen?: number | null;
  blur: number;
}> = ({ src, height, scaleX, x, opacity, shade, mirror, sheen, blur }) => {
  const url = staticFile(src);
  const mask = {
    WebkitMaskImage: `url(${url})`,
    WebkitMaskSize: "contain",
    WebkitMaskRepeat: "no-repeat",
    WebkitMaskPosition: "center",
  } as React.CSSProperties;
  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        bottom: 0,
        height,
        aspectRatio: "8 / 9",
        translate: `calc(-50% + ${x}px) 0px`,
        scale: `${(mirror ? -1 : 1) * Math.max(0.001, scaleX)} 1`,
        opacity,
        filter: blur > 0.2 ? `blur(${blur}px)` : undefined,
      }}
    >
      <Img src={url} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
      {/* sombreamento do lado que está virando para longe da luz */}
      <div
        style={{
          ...mask,
          position: "absolute",
          inset: 0,
          background: `linear-gradient(90deg, rgba(0,0,0,${shade}) 0%, rgba(0,0,0,0) 70%)`,
        }}
      />
      {sheen != null && (
        <div
          style={{
            ...mask,
            position: "absolute",
            inset: 0,
            mixBlendMode: "screen",
            background: `linear-gradient(105deg, transparent ${sheen * 160 - 40}%, rgba(255,236,200,0.38) ${
              sheen * 160 - 25
            }%, transparent ${sheen * 160 - 10}%)`,
          }}
        />
      )}
    </div>
  );
};

export const Bag360: React.FC<Props> = ({ angle, height, speed = 0, sheen = null }) => {
  const blur = Math.min(6, Math.abs(speed) * 0.35);
  const w = height * (8 / 9);

  // Modo mesa giratória: fotos reais de cada ângulo.
  const n = config.giratoria.quadros;
  if (n > 0) {
    const i = Math.round((mod(angle, 360) / 360) * n) % n;
    return (
      <Layer src={config.giratoria.padrao(i)} height={height} scaleX={1} x={0} opacity={1} shade={0} sheen={sheen} blur={blur} />
    );
  }

  // Modo vistas: frente → lateral → costas → lateral espelhada → frente.
  const v = config.vistas;
  const views = [
    { src: v.frente, mirror: false },
    { src: v.lateral, mirror: false },
    { src: v.costas, mirror: false },
    { src: v.lateral, mirror: true },
  ];
  const a = mod(angle, 360);
  const seg = Math.floor(a / 90);
  const p = (a - seg * 90) / 90;
  const th = (p * Math.PI) / 2;
  const out = views[seg];
  const inn = views[(seg + 1) % 4];
  // a troca entre as duas fotos acontece no meio do quarto de volta
  const mix = Math.min(1, Math.max(0, (p - 0.3) / 0.4));
  const outScale = 0.35 + 0.65 * Math.cos(th);
  const inScale = 0.35 + 0.65 * Math.sin(th);

  return (
    <>
      <Layer
        src={out.src}
        mirror={out.mirror}
        height={height}
        scaleX={outScale}
        x={-Math.sin(th) * w * 0.14}
        opacity={1 - mix}
        shade={0.55 * Math.sin(th)}
        sheen={sheen}
        blur={blur}
      />
      <Layer
        src={inn.src}
        mirror={inn.mirror}
        height={height}
        scaleX={inScale}
        x={Math.cos(th) * w * 0.14}
        opacity={mix}
        shade={0.55 * Math.cos(th)}
        sheen={sheen}
        blur={blur}
      />
    </>
  );
};

/** Largura aparente da bolsa (0–1), para a sombra no chão acompanhar o giro. */
export const footprint = (angle: number) => {
  const a = (angle * Math.PI) / 180;
  return 0.55 + 0.45 * Math.abs(Math.cos(a));
};
