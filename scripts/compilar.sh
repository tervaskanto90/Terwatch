#!/bin/bash
# Arma Terwatch entero en la PC: caras (compila, firma, valida y saca el token de Watch Face Push), app del reloj y
# app del teléfono. Todo queda en salida/. Las caras no van adentro de la app: el teléfono baja cada una al aplicarla.
#
# Uso: scripts/compilar.sh [--sin-firma] [--version 1.0.0 --codigo 26121601] [--solo id,id…]
#   --sin-firma   compila con la clave de depuración (para probar o en GitHub). publicar.sh no acepta esto.
#   --solo        sólo esas caras: previews, compilar y validar (pasos 1 a 3). No toca salida/ ni arma las apps.
#   --version/--codigo   versionName y versionCode de las apps (por defecto 0.0.0-dev y 1). Los pone publicar.sh.
#
# Pasos por cada cara de faces/ (las que tienen ficha.json):
#   1. Previews desde su watchface.xml (scripts/previews.cjs; si no hay Node con Playwright, usa los PNG que estén).
#   2. Compila y firma su APK (Gradle, clave de las caras).
#   3. Valida: XML contra WFF, memoria y Watch Face Push. Este último da el token que el reloj necesita para instalarla.
#   4. Copia el APK a salida/caras/ (lo publica publicar.sh) y su SHA-256, token, ficha y previews a
#      salida/assets/caras/<id>/, que va adentro de la app del teléfono.
#
# Herramientas (se bajan una vez a ~/.cache/terwatch/herramientas): wff-validator y memory-footprint de
# github.com/google/watchface, y validator-push-cli de Google Maven.
set -euo pipefail
cd "$(dirname "$0")/.."
ARGS=("$@")
FIRMA=1; VERSION=0.0.0-dev; CODIGO=1; SOLO=""
while [ $# -gt 0 ]; do
  case "$1" in
    --sin-firma) FIRMA=0; shift ;;
    --version) VERSION=${2:?}; shift 2 ;;
    --codigo) CODIGO=${2:?}; shift 2 ;;
    --solo) SOLO=${2:?}; shift 2 ;;
    -h|--help) sed -n '2,19p' "$0" | sed 's/^# \{0,1\}//'; exit 0 ;;
    *) echo "Opción desconocida: $1"; exit 1 ;;
  esac
done

# Sin Java 21 y el SDK de Android en la PC, todo esto corre en un contenedor (scripts/docker.sh).
source scripts/docker.sh
if hace_falta_docker; then en_docker bash scripts/compilar.sh "${ARGS[@]}"; exit; fi

PAQUETE=org.duckdns.terwatch
HERR=${TERWATCH_HERRAMIENTAS:-$HOME/.cache/terwatch/herramientas}
PUSH_VERSION=1.1.0-alpha01
FIRMAS=${TERWATCH_FIRMA:-$HOME/.config/terwatch/firma}
mkdir -p "$HERR"

bajar() { # $1 destino · $2 URL
  [ -s "$1" ] && return 0
  echo "Bajando $(basename "$1")…"
  curl -fsSL -o "$1.tmp" "$2" && mv "$1.tmp" "$1"
}
bajar "$HERR/wff-validator.jar" https://github.com/google/watchface/releases/download/latest/wff-validator.jar
bajar "$HERR/memory-footprint.jar" https://github.com/google/watchface/releases/download/latest/memory-footprint.jar
bajar "$HERR/validator-push-cli-$PUSH_VERSION.jar" \
  "https://dl.google.com/dl/android/maven2/com/google/android/wearable/watchface/validator/validator-push-cli/$PUSH_VERSION/validator-push-cli-$PUSH_VERSION.jar"

if [ "$FIRMA" = 1 ]; then
  for f in app caras; do
    [ -f "$FIRMAS/$f.properties" ] || { echo "Falta la clave $FIRMAS/$f.properties. Creala con scripts/crear-firma.sh (o usá --sin-firma para probar)."; exit 1; }
  done
else
  echo "Compilación SIN FIRMA (clave de depuración): sirve para probar, no para publicar."
fi
# Con --sin-firma, Gradle no usa las claves aunque existan (-Pterwatch.sinFirma).
GRADLE=(./gradlew --no-daemon -q --max-workers=2 -Pterwatch.version="$VERSION" -Pterwatch.codigo="$CODIGO")
[ "$FIRMA" = 0 ] && GRADLE+=(-Pterwatch.sinFirma=true)

CARAS=()
for d in faces/*/; do
  id=$(basename "$d")
  [[ "$id" == _* ]] && continue
  [ -f "$d/ficha.json" ] && CARAS+=("$id")
done
if [ -n "$SOLO" ]; then
  IFS=', ' read -r -a CARAS <<< "$SOLO"
  for id in "${CARAS[@]}"; do [ -f "faces/$id/ficha.json" ] || { echo "No existe la cara $id (faces/$id/ficha.json)."; exit 1; }; done
fi
[ ${#CARAS[@]} -gt 0 ] || { echo "No hay caras en faces/."; exit 1; }
echo "Caras: ${CARAS[*]}"

# 1. Previews
if node -e "require(process.env.PLAYWRIGHT || 'playwright')" 2>/dev/null; then
  node scripts/previews.cjs "${CARAS[@]/#/faces/}" || { r=$?; [ $r = 2 ] && echo "Ojo con los avisos de los previews (arriba)." || exit $r; }
else
  echo "Sin Node con Playwright: uso los previews que ya están en cada cara."
fi

# 2. Compilar y firmar las caras
"${GRADLE[@]}" $(printf ' :faces:%s:assembleRelease' "${CARAS[@]}")

# 3 y 4. Validar y armar los assets del teléfono
ASSETS=salida/assets/caras
SUELTAS=salida/caras
[ -z "$SOLO" ] && { rm -rf "$ASSETS" "$SUELTAS"; mkdir -p "$ASSETS" "$SUELTAS"; }
for id in "${CARAS[@]}"; do
  d=faces/$id
  apk=$d/build/outputs/apk/release/$id-release.apk
  wff=$(grep -oE 'watchface.format.version"[^>]*android:value="[0-9]+"' "$d/src/main/AndroidManifest.xml" | grep -oE '[0-9]+"$' | tr -d '"')
  echo "— $id (WFF $wff)"
  java -jar "$HERR/wff-validator.jar" "$wff" "$d/src/main/res/raw/watchface.xml" 2>&1 | grep -q "PASSED" \
    || { java -jar "$HERR/wff-validator.jar" "$wff" "$d/src/main/res/raw/watchface.xml"; echo "$id: el XML no pasa el validador de WFF."; exit 1; }
  java -jar "$HERR/memory-footprint.jar" --watch-face "$apk" --schema-version "$wff" --ambient-limit-mb 10 \
    --active-limit-mb 100 --apply-v1-offload-limitations 2>&1 | grep -q "has passed" \
    || { echo "$id: no pasa la prueba de memoria (java -jar $HERR/memory-footprint.jar --watch-face $apk --verbose)."; exit 1; }
  salida=$(java -jar "$HERR/validator-push-cli-$PUSH_VERSION.jar" --apk_path="$(realpath "$apk")" --package_name="$PAQUETE" 2>&1 || true)
  token=$(echo "$salida" | sed -n 's/.*generated token: *\([^ ]*\).*/\1/p' | tail -1)
  [ -n "$token" ] || { echo "$salida" | grep -v "^Picked up"; echo "$id: no pasa el validador de Watch Face Push."; exit 1; }
  [ -n "$SOLO" ] && { echo "  validada ($(( $(stat -c %s "$apk") / 1024 )) KB)"; continue; }
  mkdir -p "$ASSETS/$id"
  # El nombre lo arma igual ApkCara (CarasGuardadas.kt), a partir de lo que dice apk.txt.
  sha=$(sha256sum "$apk" | cut -d' ' -f1)
  cp "$apk" "$SUELTAS/terwatch-cara-$id-${sha:0:16}.apk"
  printf '%s %s\n' "$sha" "$(stat -c %s "$apk")" > "$ASSETS/$id/apk.txt"
  printf '%s' "$token" > "$ASSETS/$id/token.txt"
  cp "$d/ficha.json" "$ASSETS/$id/ficha.json"
  cp "$d/preview.webp" "$ASSETS/$id/preview.webp"
  cp "$d/preview_ambiente.png" "$ASSETS/$id/preview_ambiente.png"
  echo "  validada ($(( $(stat -c %s "$apk") / 1024 )) KB)"
done
if [ -n "$SOLO" ]; then echo "Listo: ${#CARAS[@]} caras validadas (no armé las apps)."; exit 0; fi
printf '%s\n' "${CARAS[@]}" > "$ASSETS/lista.txt"

# Qué trajo cada versión, para leerlo en Ajustes (Novedades.kt). La de ahora todavía no está en docs/CHANGELOG.md
# (publicar.sh la anota al final): sale de docs/NOVEDADES.txt, si hay notas escritas.
{
  cat docs/CHANGELOG.md 2>/dev/null || true
  printf '\n## %s (%s) — %s\n' "$VERSION" "$CODIGO" "$(date +%Y-%m-%d)"
  sed '/^[[:space:]]*#/d; /^[[:space:]]*$/d; s/^[[:space:]]*[-·*]*[[:space:]]*/- /' docs/NOVEDADES.txt 2>/dev/null || true
} > salida/assets/novedades.md

# 5. Apps
"${GRADLE[@]}" :wear:assembleRelease :phone:assembleRelease
cp wear/build/outputs/apk/release/wear-release.apk salida/terwatch-reloj.apk
cp phone/build/outputs/apk/release/phone-release.apk salida/terwatch-telefono.apk
# El actualizador no baja nada de más de 100 MB (TAMANO_MAXIMO en Publicacion.kt): una versión más grande dejaría a los
# teléfonos sin poder actualizarse. Mejor cortar acá, antes de publicar.
TOPE=$((100 * 1024 * 1024)); PESO=$(stat -c %s salida/terwatch-telefono.apk)
[ "$PESO" -le "$TOPE" ] || { echo "La app del teléfono pesa $PESO bytes y el actualizador acepta hasta $TOPE: hay que achicarla."; exit 1; }
echo "Listo: salida/terwatch-telefono.apk y salida/terwatch-reloj.apk ($VERSION, $CODIGO)$([ "$FIRMA" = 0 ] && echo ' · SIN FIRMA')"
