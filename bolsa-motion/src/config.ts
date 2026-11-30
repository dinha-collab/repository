// Tudo que muda de um lançamento para outro fica aqui.
// Troque os textos, as cores e os arquivos em public/bolsa/ e renderize de novo.

export const FPS = 30;
export const BPM = 120;
/** Uma batida em frames (120 BPM a 30 fps = 15 frames). Todos os cortes caem na batida. */
export const BEAT = (60 / BPM) * FPS;

export const config = {
  marca: "MARCA",
  produto: "Aurora",
  chamada: "Nova coleção",
  tagline: "Feita à mão. Feita para durar.",
  cta: "Lançamento 05.12",
  handle: "@suamarca",

  cores: {
    fundo: "#120c09",
    luz: "#3a2516",
    texto: "#f3ead8",
    acento: "#c9a24c",
  },

  /**
   * Giro 360°.
   * - Modo "vistas": frente, lateral e costas (PNG com fundo transparente).
   *   A lateral é espelhada para fazer o outro lado.
   * - Modo "giratoria": fotos de mesa giratória numeradas em public/bolsa/giro/000.png...
   *   Ajuste `giratoria.quadros` para o total de fotos (ex.: 36) e o modo vira automático.
   */
  vistas: {
    frente: "bolsa/frente.svg",
    lateral: "bolsa/lateral.svg",
    costas: "bolsa/costas.svg",
  },
  giratoria: {
    quadros: 0,
    padrao: (i: number) => `bolsa/giro/${String(i).padStart(3, "0")}.png`,
  },

  /** Três closes, 1,5 s cada. `foco` = ponto do zoom (0–1) dentro da foto. */
  detalhes: [
    { src: "bolsa/detalhe-1.svg", titulo: "Fecho em metal dourado", sub: "Banho de ouro 18k", foco: [0.5, 0.45] },
    { src: "bolsa/detalhe-2.svg", titulo: "Costura à mão", sub: "Linha encerada", foco: [0.5, 0.55] },
    { src: "bolsa/detalhe-3.svg", titulo: "Alça em couro legítimo", sub: "Couro curtido ao vegetal", foco: [0.5, 0.6] },
  ],
};

/** Linha do tempo em batidas (1 batida = 0,5 s). */
export const T = {
  hook: [0, 8],
  giro: [8, 15],
  detalhes: [15, 24],
  final: [24, 30],
} as const;

export const TOTAL_FRAMES = T.final[1] * BEAT;
