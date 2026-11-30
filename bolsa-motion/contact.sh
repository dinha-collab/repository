#!/usr/bin/env bash
# Folha de contato: um quadro a cada N frames, montado em grade com ffmpeg.
# uso: ./contact.sh Bolsa-9x16 [N=10]
set -e
COMP=${1:-Bolsa-9x16}; N=${2:-10}
D=out/contact/$COMP; rm -rf "$D"; mkdir -p "$D"
npx remotion render "$COMP" "$D/f" --sequence --image-format=jpeg --every-nth-frame="$N" --scale=0.25 --log=error
ffmpeg -y -loglevel error -pattern_type glob -i "$D/f/*.jpeg" \
  -vf "drawtext=text='%{n}':x=8:y=8:fontsize=18:fontcolor=white:box=1:boxcolor=black@0.6,tile=9x5:padding=4:color=gray" \
  -frames:v 1 "out/contact/$COMP.png"
echo "out/contact/$COMP.png"
