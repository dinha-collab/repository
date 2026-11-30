// Tudo que muda de um lançamento para outro fica aqui.
// Troque textos, cores e fotos (public/bolsa/) e renderize de novo.

export const FPS = 30;
export const BPM = 120;
/** Uma batida em frames (120 BPM a 30 fps = 15 frames). Todos os cortes caem na batida. */
export const BEAT = (60 / BPM) * FPS;

export const config = {
  linha1: "LEV | ONN",
  linha2: "× ZEE.DOG",
  chamada: "Nova bolsa",
  cta: "Em breve",
  handle: "@suamarca",

  cores: {
    papel: "#ecebe7", // a parede das fotos
    tinta: "#0d0d0d",
    lima: "#c8f53a", // cordão neon / etiqueta Lev
    rosa: "#ff3fa4", // cordão rosa
    roxo: "#5b2a9a", // forro
  },

  fotos: {
    abertura: [
      { src: "bolsa/bolsa-frente.jpg", foco: [0.5, 0.55] },
      { src: "bolsa/bolsa-lado.jpg", foco: [0.5, 0.55] },
    ],
    /** Fotos do 360°, em ordem, alinhadas por scripts/prep_photos.py */
    giro: Array.from({ length: 7 }, (_, i) => `bolsa/giro/${String(i).padStart(3, "0")}.jpg`),
    final: { src: "bolsa/bolsa-frente.jpg", foco: [0.5, 0.45] },
  },

  /** Três closes, 1,5 s cada. `foco` = ponto do zoom (0–1) dentro da foto. */
  detalhes: [
    { src: "bolsa/close-zeedog.jpg", titulo: "Assinatura Zee.Dog", foco: [0.45, 0.47], cor: "lima" },
    { src: "bolsa/close-cordao.jpg", titulo: "Cordão neon", foco: [0.45, 0.6], cor: "rosa" },
    { src: "bolsa/close-forro.jpg", titulo: "Forro roxo", foco: [0.42, 0.42], cor: "roxo" },
  ] as const,
};

/** Linha do tempo em batidas (1 batida = 0,5 s). */
export const T = {
  abertura: [0, 8],
  giro: [8, 15],
  detalhes: [15, 24],
  final: [24, 30],
} as const;

export const TOTAL_FRAMES = T.final[1] * BEAT;
