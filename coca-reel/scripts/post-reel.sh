#!/usr/bin/env bash
# Publica um MP4 como Reels no Instagram pela API oficial da Meta
# ("Instagram API with Instagram Login", host graph.instagram.com).
#
# Uso:  scripts/post-reel.sh <video.mp4> "<legenda>"
#
# Token: na sessão do Claude Code na nuvem, o token fica salvo como segredo de rede
# para graph.instagram.com e rupload.facebook.com e o proxy injeta o cabeçalho
# Authorization; IG_TOKEN pode ficar com qualquer valor. Fora dela, exporte
# IG_TOKEN com o token de longa duração (60 dias).
set -euo pipefail

VIDEO="${1:?informe o arquivo .mp4}"
CAPTION="${2:-}"
API="https://graph.instagram.com/v23.0"
TOKEN="${IG_TOKEN:-placeholder-injetado-pelo-proxy}"
AUTH=(-H "Authorization: Bearer $TOKEN")

json() { python3 -c "import sys,json; d=json.load(sys.stdin); print(d$1)"; }

echo "1/4 Conta conectada..."
ME=$(curl -sS "${AUTH[@]}" "$API/me?fields=user_id,username")
IG_ID=$(echo "$ME" | json "['user_id']") || { echo "Erro: $ME"; exit 1; }
echo "    @$(echo "$ME" | json "['username']") ($IG_ID)"

echo "2/4 Criando container do Reels (upload direto)..."
CREATE=$(curl -sS -X POST "${AUTH[@]}" "$API/$IG_ID/media" \
  --data-urlencode "media_type=REELS" \
  --data-urlencode "upload_type=resumable" \
  --data-urlencode "caption=$CAPTION" \
  --data-urlencode "share_to_feed=true")
CID=$(echo "$CREATE" | json "['id']") || { echo "Erro: $CREATE"; exit 1; }
UPLOAD_URI=$(echo "$CREATE" | json ".get('uri','https://rupload.facebook.com/ig-api-upload/v23.0/$CID')")

echo "3/4 Enviando vídeo ($(du -h "$VIDEO" | cut -f1))..."
SIZE=$(stat -c %s "$VIDEO")
UP=$(curl -sS -X POST "$UPLOAD_URI" -H "Authorization: OAuth $TOKEN" \
  -H "offset: 0" -H "file_size: $SIZE" --data-binary "@$VIDEO")
echo "    $UP"

echo "    Aguardando processamento..."
for i in $(seq 1 60); do
  ST=$(curl -sS "${AUTH[@]}" "$API/$CID?fields=status_code,status" | json "['status_code']")
  [ "$ST" = "FINISHED" ] && break
  [ "$ST" = "ERROR" ] && { curl -sS "${AUTH[@]}" "$API/$CID?fields=status"; echo; exit 1; }
  sleep 5
done
[ "$ST" = "FINISHED" ] || { echo "Tempo esgotado (status $ST)"; exit 1; }

echo "4/4 Publicando..."
PUB=$(curl -sS -X POST "${AUTH[@]}" "$API/$IG_ID/media_publish" --data-urlencode "creation_id=$CID")
MID=$(echo "$PUB" | json "['id']") || { echo "Erro: $PUB"; exit 1; }
LINK=$(curl -sS "${AUTH[@]}" "$API/$MID?fields=permalink" | json "['permalink']")
echo "Publicado: $LINK"
