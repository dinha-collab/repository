#!/usr/bin/env bash
# Renderiza os 3 formatos no Remotion (sem áudio) e junta com a trilha via ffmpeg.
# uso: scripts/render.sh [9x16 1x1 16x9]
set -e
cd "$(dirname "$0")/.."
FORMATS=${@:-9x16 1x1 16x9}
scripts/audio.sh >/dev/null
mkdir -p out/final
for F in $FORMATS; do  # composições Bolsa-* (render); use Texto-* para a versão com textos
  npx remotion render "Bolsa-$F" "out/video_$F.mp4" --codec=h264 --crf=16 --muted --log=error
  ffmpeg -y -loglevel error -i "out/video_$F.mp4" -i out/audio/mix.wav \
    -map 0:v -map 1:a -c:v libx264 -crf 18 -preset slow -pix_fmt yuv420p -movflags +faststart \
    -c:a aac -b:a 256k -shortest "out/final/bolsa_$F.mp4"
  echo "out/final/bolsa_$F.mp4"
done
# capa (poster) do vídeo vertical
npx remotion still Bolsa-9x16 out/final/poster.png --frame=420 --log=error
