#!/bin/bash
# Genera las Archivo estáticas (400, 600, 700, 800; ancho 100) desde la variable de TerFlix (marca/fuente/), recortadas
# a latín (español, signos y flechas). Van empaquetadas en la app (marca/src/main/res/font). Las caras recortan aparte
# (sólo los caracteres que usan): ver faces/README.md. Necesita Python 3 (instala fonttools en un entorno propio).
set -euo pipefail
cd "$(dirname "$0")/.."
VENV=${VENV:-$HOME/.cache/terwatch/venv}
[ -x "$VENV/bin/fonttools" ] || { python3 -m venv "$VENV"; "$VENV/bin/pip" install -q fonttools; }
VAR=marca/fuente/Archivo-Variable.ttf
DEST=marca/src/main/res/font
mkdir -p "$DEST"
UNICODES="U+0020-007E,U+00A0-00FF,U+0152-0153,U+2013-2014,U+2018-201E,U+2022,U+2026,U+2039-203A,U+20AC,U+2190-2193"
for p in "400 regular" "600 semibold" "700 bold" "800 extrabold"; do
  set -- $p
  tmp=$(mktemp --suffix=.ttf)
  "$VENV/bin/fonttools" varLib.instancer -q "$VAR" wght=$1 wdth=100 --static -o "$tmp"
  "$VENV/bin/pyftsubset" "$tmp" --unicodes="$UNICODES" --layout-features='kern,liga,tnum,lnum' \
    --output-file="$DEST/archivo_$2.ttf"
  rm -f "$tmp"
done
ls -la "$DEST"
