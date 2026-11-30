#!/usr/bin/env bash
# Trilha final com ffmpeg: música + efeitos sonoros sintetizados nos cortes,
# masterizado em -14 LUFS / -1 dBTP.  uso: scripts/audio.sh
set -e
cd "$(dirname "$0")/.."
A=out/audio; mkdir -p $A
SR=48000
f2ms() { echo $(( $1 * 1000 / 30 )); }   # frame (30 fps) -> ms

# impacto grave (drop): seno 55 Hz com queda rápida
ffmpeg -y -loglevel error -f lavfi -i "aevalsrc='0.9*sin(2*PI*(55+60*exp(-t*25))*t)*exp(-t*6)':s=$SR:d=1.2" -ac 2 $A/impact.wav
# whoosh: ruído rosa filtrado, envelope em sino
whoosh() { # nome duração(s) freq
  ffmpeg -y -loglevel error -f lavfi -i "anoisesrc=c=pink:r=$SR:d=$2:a=0.6" \
    -af "bandpass=f=$3:w=1.2:t=o,volume='pow(sin(PI*t/$2),2)':eval=frame,afade=t=out:st=$(python3 -c "print($2*0.85)"):d=$(python3 -c "print($2*0.15)")" -ac 2 $A/$1.wav
}
whoosh spin 3.2 700
whoosh dive 0.45 1500
whoosh whip 0.30 2200
# brilho no cartão final: dois senos agudos com decaimento
ffmpeg -y -loglevel error -f lavfi -i "aevalsrc='0.25*(sin(2*PI*1760*t)+0.6*sin(2*PI*2637*t))*exp(-t*3)':s=$SR:d=2" -ac 2 $A/shine.wav

# frames dos cortes (ver src/config.ts: 1 batida = 15 frames)
ffmpeg -y -loglevel error \
  -i $A/impact.wav -i $A/spin.wav -i $A/dive.wav -i $A/whip.wav -i $A/whip.wav -i $A/whip.wav -i $A/shine.wav -i $A/impact.wav \
  -filter_complex "\
[0]adelay=$(f2ms 120)|$(f2ms 120)[a0];\
[1]adelay=$(f2ms 122)|$(f2ms 122),volume=0.7[a1];\
[2]adelay=$(f2ms 214)|$(f2ms 214)[a2];\
[3]adelay=$(f2ms 266)|$(f2ms 266)[a3];\
[4]adelay=$(f2ms 311)|$(f2ms 311)[a4];\
[5]adelay=$(f2ms 356)|$(f2ms 356)[a5];\
[6]adelay=$(f2ms 364)|$(f2ms 364)[a6];\
[7]adelay=$(f2ms 225)|$(f2ms 225),volume=0.5[a7];\
[a0][a1][a2][a3][a4][a5][a6][a7]amix=inputs=8:normalize=0,apad=whole_dur=15[s]" \
  -map "[s]" -t 15 $A/sfx.wav

ffmpeg -y -loglevel error -i public/audio/music.wav -i $A/sfx.wav -filter_complex \
  "[0]volume=0.8[m];[1]volume=0.9[s];[m][s]amix=inputs=2:normalize=0,afade=t=out:st=14:d=1,loudnorm=I=-14:TP=-1.5:LRA=11" \
  -ar $SR -t 15 $A/mix.wav
echo "$A/mix.wav"
