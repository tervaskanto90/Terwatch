#!/bin/bash
# Publica una versión de Terwatch (como publicar-apk.sh de TerFlix). Compila y firma todo en la PC (compilar.sh),
# comprueba que las dos apps tengan la firma de docs/FIRMA.md, copia los APK a la carpeta que sirve Caddy
# (https://terwatch.duckdns.org/) y escribe version.json. Los teléfonos con Terwatch la toman solos (al abrirse, cada
# 6 h y cada 15 min en segundo plano), le mandan al reloj su app nueva y actualizan la cara que esté puesta si cambió.
#
# Uso: scripts/publicar.sh [--ensayo] <versionName> "notas"
#   Las notas son obligatorias: 3 a 6 líneas cortas, sin palabras técnicas, separadas con saltos de línea
#   ($'Línea 1.\nLínea 2.\nLínea 3.'). Las ve quien tenga Terwatch.
#   --ensayo   hace todo pero escribe en salida/ensayo/ en vez de publicar, sin CHANGELOG, commit ni etiqueta.
#   DESTINO=<carpeta>   otra carpeta de publicación (por defecto ~/catalogo/terwatch).
# Se corre con el árbol limpio. Ejemplo:
#   scripts/publicar.sh 1.0.0 $'Primera versión.\nDos caras: Ter Mínima y Ter Tipo.\nSe actualiza sola.'
set -euo pipefail
cd "$(dirname "$0")/.."
ENSAYO=0
while [ $# -gt 0 ]; do
  case "$1" in
    --ensayo) ENSAYO=1; shift ;;
    -h|--help) sed -n '2,13p' "$0" | sed 's/^# \{0,1\}//'; exit 0 ;;
    --*) echo "Opción desconocida: $1"; exit 1 ;;
    *) break ;;
  esac
done
NOMBRE=${1:?"versionName, por ejemplo 1.0.0"}
NOTAS=${2:-""}
python3 - "$NOTAS" <<'PY' || exit 1
import re, sys
lineas = [l.strip() for l in sys.argv[1].splitlines() if l.strip()]
if not 3 <= len(lineas) <= 6:
    sys.exit(f"Las notas llevan de 3 a 6 líneas (hay {len(lineas)}). Separalas con saltos de línea: $'Una.\\nOtra.\\nTercera.'")
tecnicas = re.compile(r"\b(API|commit|rama|branch|JSON|endpoint|versionCode|token|merge|APK|Gradle|WFF)\b", re.I)
malas = [l for l in lineas if tecnicas.search(l)]
if malas:
    sys.exit("Las notas son para quien la usa: sacá las palabras técnicas de: " + " | ".join(malas))
largas = [l for l in lineas if len(l) > 160]
if largas:
    sys.exit("Cada línea de las notas va corta (hasta 160 letras): " + " | ".join(largas))
PY

DESTINO=${DESTINO:-$HOME/catalogo/terwatch}
[ "$ENSAYO" = 1 ] && DESTINO="$PWD/salida/ensayo"
git diff --quiet && git diff --cached --quiet || { echo "Hay cambios sin commitear: commiteá antes."; exit 1; }

# versionCode AAMMDDNN, siempre creciente (Android no instala versiones más viejas).
leer_json() { python3 -c "import json,sys;print(json.load(open(sys.argv[1])).get(sys.argv[2],0))" "$1" "$2" 2>/dev/null || echo 0; }
HOY=$(date +%y%m%d)
PREVIO=$(leer_json "$HOME/catalogo/terwatch/version.json" versionCode)
c=$(leer_json "$DESTINO/version.json" versionCode); [ "$c" -gt "$PREVIO" ] && PREVIO=$c
c=$(grep -oE '\(2[0-9]{7}\)' docs/CHANGELOG.md 2>/dev/null | tr -d '()' | sort -n | tail -1 || true)
[ -n "$c" ] && [ "$c" -gt "$PREVIO" ] && PREVIO=$c
if [[ "$PREVIO" == "$HOY"* ]]; then CODIGO=$((PREVIO + 1)); else CODIGO=$((10#$HOY * 100 + 1)); fi
[ "$CODIGO" -gt "$PREVIO" ] || { echo "El versionCode $CODIGO no supera al último publicado ($PREVIO)."; exit 1; }
echo "Terwatch $NOMBRE ($CODIGO)$([ "$ENSAYO" = 1 ] && echo ' · ENSAYO (no se publica)')"

# Compila y firma todo (caras, reloj y teléfono).
bash scripts/compilar.sh --version "$NOMBRE" --codigo "$CODIGO"
TEL=salida/terwatch-telefono.apk
REL=salida/terwatch-reloj.apk

# Las dos apps tienen que tener la firma de docs/FIRMA.md: si no, los teléfonos y relojes no las instalarían.
source scripts/docker.sh
if hace_falta_docker; then
  certificados() { en_docker --sin-red apksigner verify --print-certs "$1"; }
else
  SDK=${ANDROID_HOME:-${ANDROID_SDK_ROOT:-$(sed -n 's/^sdk.dir=//p' local.properties 2>/dev/null)}}
  APKSIGNER=$(ls -d "$SDK"/build-tools/*/apksigner 2>/dev/null | sort -V | tail -1)
  [ -x "$APKSIGNER" ] || { echo "No encuentro apksigner en el SDK ($SDK)."; exit 1; }
  certificados() { "$APKSIGNER" verify --print-certs "$1"; }
fi
CERT=$(grep -oE '([0-9A-F]{2}:){31}[0-9A-F]{2}' docs/FIRMA.md | head -1 | tr -d ':' | tr 'A-F' 'a-f')
[ -n "$CERT" ] || { echo "docs/FIRMA.md no tiene la huella de la clave (scripts/crear-firma.sh la anota)."; exit 1; }
for apk in "$TEL" "$REL"; do
  h=$(certificados "$apk" | awk '/SHA-256 digest/ && !h {h=$NF} END {print h}')
  [ "$h" = "$CERT" ] || { echo "$apk no está firmado con la clave de docs/FIRMA.md ($h): no se publica."; exit 1; }
done
echo "Firma comprobada: la de docs/FIRMA.md"

# Las caras, una por archivo: el teléfono baja cada una al aplicarla. Van antes que version.json, así cuando un teléfono
# tiene la versión nueva sus caras ya están. El nombre lleva parte del SHA-256: las que no cambiaron ya están copiadas.
mkdir -p "$DESTINO"
for f in salida/caras/terwatch-cara-*.apk; do
  n=$(basename "$f")
  cmp -s "$f" "$DESTINO/$n" || { cp "$f" "$DESTINO/$n.tmp"; mv "$DESTINO/$n.tmp" "$DESTINO/$n"; }
done
(cd salida/caras && ls -1 terwatch-cara-*.apk) > "$DESTINO/terwatch-caras-$CODIGO.txt"
# Si el servidor contesta desde acá, tiene que entregar también las caras: sin eso, la versión nueva no podría poner
# ninguna y es mejor no publicarla. Si no contesta (otra red, Caddy apagado), no se puede saber y se sigue.
if [ "$ENSAYO" = 0 ] && [ "$DESTINO" = "$HOME/catalogo/terwatch" ]; then
  SITIO=https://terwatch.duckdns.org
  UNA=$(head -1 "$DESTINO/terwatch-caras-$CODIGO.txt")
  if curl -fsS --max-time 15 -o /dev/null "$SITIO/version.json" 2>/dev/null; then
    curl -fsS --max-time 30 "$SITIO/$UNA" | cmp -s - "$DESTINO/$UNA" \
      || { echo "$SITIO no entrega las caras ($UNA): no se publica."; exit 1; }
    echo "El servidor entrega las caras."
  else
    echo "No pude probar $SITIO desde acá: sigo sin esa comprobación."
  fi
fi

# Copia y version.json (se escribe al final y de una vez: nadie ve una publicación a medias).
mkdir -p "$DESTINO"
cp "$TEL" "$DESTINO/terwatch-telefono-$CODIGO.apk"
cp "$REL" "$DESTINO/terwatch-reloj-$CODIGO.apk"
python3 - "$DESTINO" "$CODIGO" "$NOMBRE" "$NOTAS" <<'PY'
import hashlib, json, os, sys
destino, codigo, nombre, notas = sys.argv[1], int(sys.argv[2]), sys.argv[3], sys.argv[4]
def archivo(n):
    ruta = os.path.join(destino, n)
    return {"apk": n, "sha256": hashlib.sha256(open(ruta, "rb").read()).hexdigest(), "tamano": os.path.getsize(ruta)}
v = {
    "versionCode": codigo,
    "versionName": nombre,
    "notas": "\n".join(l.strip() for l in notas.splitlines() if l.strip()),
    "telefono": archivo(f"terwatch-telefono-{codigo}.apk"),
    "reloj": archivo(f"terwatch-reloj-{codigo}.apk"),
}
tmp = os.path.join(destino, "version.json.tmp")
json.dump(v, open(tmp, "w"), ensure_ascii=False, indent=2)
os.replace(tmp, os.path.join(destino, "version.json"))
# Para instalar a mano la primera vez: siempre el último con el mismo nombre.
for parte in ("telefono", "reloj"):
    fijo = os.path.join(destino, f"terwatch-{parte}.apk")
    tmp = fijo + ".tmp"
    open(tmp, "wb").write(open(os.path.join(destino, f"terwatch-{parte}-{codigo}.apk"), "rb").read())
    os.replace(tmp, fijo)
PY
# Se guardan las 3 últimas versiones; las más viejas se borran.
for parte in telefono reloj; do
  ls -1 "$DESTINO"/terwatch-$parte-2*.apk 2>/dev/null | sort -V | head -n -3 | xargs -r rm -f
done
# De las caras se guardan las de las 10 últimas versiones, por si un teléfono viene atrasado.
ls -1 "$DESTINO"/terwatch-caras-2*.txt | sort -V | head -n -10 | xargs -r rm -f
ls -1 "$DESTINO" | grep '^terwatch-cara-.*\.apk$' | grep -vxF -f <(cat "$DESTINO"/terwatch-caras-2*.txt) \
  | sed "s|^|$DESTINO/|" | xargs -r -d '\n' rm -f || true
echo "Publicado en $DESTINO: version.json, terwatch-telefono-$CODIGO.apk y terwatch-reloj-$CODIGO.apk"

[ "$ENSAYO" = 1 ] && exit 0
# CHANGELOG, commit y etiqueta.
{
  [ -f docs/CHANGELOG.md ] || printf '# Versiones publicadas de Terwatch\n'
  printf '\n## %s (%s) — %s\n' "$NOMBRE" "$CODIGO" "$(date +%Y-%m-%d)"
  printf '%s\n' "$NOTAS" | sed '/^[[:space:]]*$/d; s/^/- /'
} >> docs/CHANGELOG.md.nuevo
if [ -f docs/CHANGELOG.md ]; then cat docs/CHANGELOG.md.nuevo >> docs/CHANGELOG.md; rm docs/CHANGELOG.md.nuevo
else mv docs/CHANGELOG.md.nuevo docs/CHANGELOG.md; fi
git add docs/CHANGELOG.md
# Las notas escritas en docs/NOVEDADES.txt ya se usaron: quedan sólo sus instrucciones (las líneas con #).
if [ -f docs/NOVEDADES.txt ]; then
  { grep '^#' docs/NOVEDADES.txt || true; } > docs/NOVEDADES.txt.tmp && mv docs/NOVEDADES.txt.tmp docs/NOVEDADES.txt
  git add docs/NOVEDADES.txt
fi
git commit -q -m "Publicada Terwatch $NOMBRE ($CODIGO)"
git tag -a -m "Terwatch $NOMBRE ($CODIGO)" "v$NOMBRE-$CODIGO"
echo "Anotada en docs/CHANGELOG.md (commit y etiqueta v$NOMBRE-$CODIGO). Subilos con: git push --follow-tags"
