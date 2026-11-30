#!/usr/bin/env bash
# Trilha final com ffmpeg: música + efeitos sonoros sintetizados nos cortes,
# masterizado em -14 LUFS / -1,5 dBTP.  uso: scripts/audio.sh
set -e
cd "$(dirname "$0")/.."
A=out/audio; mkdir -p $A
SR=48000
q() { ffmpeg -y -loglevel error "$@"; }

# --- sons (todos sintetizados) ---
q -f lavfi -i "aevalsrc='0.9*sin(2*PI*(50+70*exp(-t*25))*t)*exp(-t*6)':s=$SR:d=1.2" -ac 2 $A/impact.wav
whoosh() { # nome duração(s) freq
  local fs; fs=$(python3 -c "print($2*0.85, $2*0.15)")
  q -f lavfi -i "anoisesrc=c=pink:r=$SR:d=$2:a=0.6" \
    -af "bandpass=f=$3:w=1.2:t=o,volume='pow(sin(PI*t/$2),2)':eval=frame,afade=t=out:st=${fs% *}:d=${fs#* }" -ac 2 $A/$1.wav
}
whoosh whip 0.30 2200
# clique de obturador para cada foto do stop-motion: ruído curtíssimo + tique agudo
q -f lavfi -i "anoisesrc=c=white:r=$SR:d=0.05:a=0.5" -f lavfi -i "aevalsrc='0.4*sin(2*PI*3200*t)*exp(-t*160)':s=$SR:d=0.05" \
  -filter_complex "[0]highpass=f=2500,volume='exp(-t*90)':eval=frame[n];[n][1]amix=inputs=2:normalize=0" -ac 2 $A/click.wav
q -f lavfi -i "aevalsrc='0.25*(sin(2*PI*1760*t)+0.6*sin(2*PI*2637*t))*exp(-t*3)':s=$SR:d=2" -ac 2 $A/shine.wav

# --- onde cada som cai (frames a 30 fps; 1 batida = 15 frames, ver src/config.ts) ---
# formato: arquivo frame volume
node scripts/giro_hits.cjs > $A/giro.txt
python3 - > $A/hits.txt <<'PY'
B = 15
# versão render: corte seco no drop (b8), dissoluções suaves nos closes, brilho no final
hits = [("impact", 8 * B, 1.0), ("whip", 15 * B - 6, 0.35), ("whip", 18 * B - 6, 0.3), ("whip", 21 * B - 6, 0.3),
        ("whip", 24 * B - 8, 0.35), ("shine", 24 * B + 2, 0.7), ("click", 4 * B, 0.7)]
for line in open("out/audio/giro.txt"):          # um clique a cada troca de ângulo do giro
    hits.append(("click", int(line), 0.75))
hits.append(("click", 8 * B, 0.8))
for name, fr, v in hits: print(name, fr, v)
PY

ins=(); fc=""; n=0
while read name fr vol; do
  ms=$(( fr * 1000 / 30 )); ins+=(-i $A/$name.wav)
  fc+="[$n]adelay=$ms|$ms,volume=$vol[h$n];"; n=$((n+1))
done < $A/hits.txt
for i in $(seq 0 $((n-1))); do fc+="[h$i]"; done
fc+="amix=inputs=$n:normalize=0,apad=whole_dur=15[s]"
q "${ins[@]}" -filter_complex "$fc" -map "[s]" -t 15 $A/sfx.wav

q -i public/audio/music.wav -i $A/sfx.wav -filter_complex \
  "[0]volume=0.8[m];[1]volume=0.9[s];[m][s]amix=inputs=2:normalize=0,afade=t=out:st=14:d=1,loudnorm=I=-14:TP=-1.5:LRA=11" \
  -ar $SR -t 15 $A/mix.wav
echo "$A/mix.wav"
