// Frames (globais, 30 fps) em que o giro troca de foto — para os cliques do áudio.
// Espelha a curva do Turntable em src/Clean.tsx.
const { interpolate, Easing } = require("remotion");
const B = 15, start = 8 * B, dur = 7 * B, n = 7;
const ease = Easing.bezier(0.45, 0, 0.25, 1);
let prev = 0;
for (let f = 0; f < dur; f++) {
  const pos = interpolate(f, [0, dur - 12], [0, 2 * n], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });
  const i = Math.min(Math.floor(pos), 2 * n);
  if (i !== prev) { console.log(start + f); prev = i; }
}
