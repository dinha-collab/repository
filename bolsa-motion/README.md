# Lançamento da bolsa LEV | ONN × ZEE.DOG: motion 360°

Vídeo de 15 s, feito em Remotion, com áudio e entrega via ffmpeg. Sai em 9:16, 1:1 e 16:9.

**Versão principal (`Bolsa-*`), estilo render:** só a bolsa, recortada, num estúdio de fundo branco,
com sombra de contato e reflexo sutil. Não tem texto nem grafismo.

| Tempo | Cena |
|---|---|
| 0–4 s | A bolsa inteira de frente, flutuando, com aproximação lenta da câmera. Na batida, troca para o ângulo lateral. |
| 4–7,5 s | No drop, o giro 360° tipo mesa giratória (7 ângulos reais, duas voltas), parando de frente. |
| 7,5–12 s | Closes do logo Zee.Dog, do cordão neon e da etiqueta Lev / onn, com aproximação lenta. |
| 12–15 s | A bolsa inteira de novo e fade para o branco. |

**Versão alternativa (`Texto-*`):** a mesma estrutura, com títulos, etiquetas e cores da collab.

## Fotos
Os RAW originais (.ARW) ficam fora do repositório. Para refazer os arquivos de `public/bolsa/`:
```bash
uv run scripts/prep_photos.py <pasta com os .ARW> public/bolsa           # closes e fotos inteiras
uv run scripts/prep_render.py <pasta com os .ARW> public/bolsa/render    # recortes no fundo branco
```
O recorte separa a bolsa preta do fundo claro e da mão pela luminância. Ele não é perfeito nas
pontas das alças. Para um acabamento melhor, recorte os PNG no Photoshop ou no remove.bg e
substitua os arquivos em `public/bolsa/render/` (mantendo o mesmo tamanho de tela).

## Comandos
```bash
npm i
npm run dev              # Remotion Studio (preview)
scripts/render.sh        # renderiza → out/final/bolsa_9x16.mp4, _1x1, _16x9, poster.png
scripts/audio.sh         # trilha (música sintetizada + efeitos no corte, -14 LUFS)
./contact.sh Bolsa-9x16  # folha de contato para revisar
```
