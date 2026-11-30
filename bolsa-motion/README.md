# Lançamento da bolsa: motion 360°

Vídeo de 15 s a 120 BPM, feito em Remotion, com áudio e entrega via ffmpeg. Sai em 3 formatos: 9:16, 1:1 e 16:9.

| Tempo | Cena |
|---|---|
| 0–4 s | A luz atravessa o escuro e revela a bolsa. Entram "Nova coleção" e o nome. |
| 4–7,5 s | No drop da música, a bolsa dá um giro completo de 360°, com contador de graus e o nome vazado ao fundo. |
| 7,5–12 s | Mergulho no fecho e 3 closes de detalhes (1,5 s cada), ligados por cortes em chicote. |
| 12–15 s | Cartão final com nome, tagline, data de lançamento e @. |

## Trocar pelas fotos reais
1. Coloque os PNG com **fundo transparente** em `public/bolsa/`:
   - `frente.png`, `lateral.png` e `costas.png`, que fazem o giro.
   - `detalhe-1.png`, `detalhe-2.png` e `detalhe-3.png`, os closes, de preferência quadrados ou verticais.
2. Em `src/config.ts`, troque as extensões `.svg` por `.png` e preencha os textos e as cores.
3. **Fotos de mesa giratória** (24–36 fotos, uma a cada 10–15°) dão um giro 360° real. Salve como
   `public/bolsa/giro/000.png`, `001.png`… e ajuste `giratoria.quadros` no config.
   Se o material for um **vídeo** da bolsa girando, extraia os quadros com o ffmpeg:
   ```bash
   ffmpeg -i giro.mp4 -vf "fps=36/DURACAO_EM_SEGUNDOS" public/bolsa/giro/%03d.png
   ```
   Para fotos em fundo branco ou verde, recorte antes (remove.bg, Photoshop) ou use o
   `colorkey` do ffmpeg.

## Comandos
```bash
npm i
npm run dev              # Remotion Studio (preview)
scripts/render.sh        # renderiza tudo → out/final/bolsa_9x16.mp4, _1x1, _16x9, poster.png
scripts/audio.sh         # só a trilha (música + efeitos, -14 LUFS)
./contact.sh Bolsa-9x16  # folha de contato para revisar
```
