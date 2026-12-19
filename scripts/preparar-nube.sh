#!/bin/bash
# Prepara una sesión nueva en la nube (la del agente diario, o cualquiera) para dibujar caras y compilar sin Docker:
# Java 21 ya viene; acá se baja el SDK de Android (lo mismo que scripts/docker/Dockerfile), se escribe
# local.properties y se instala fontTools (pyftsubset, para recortar fuentes). Si ya está todo, no hace nada.
#
# Uso: scripts/preparar-nube.sh        (TERWATCH_SDK cambia dónde va el SDK; por defecto /opt/android-sdk)
set -euo pipefail
cd "$(dirname "$0")/.."

SDK=${TERWATCH_SDK:-${ANDROID_HOME:-/opt/android-sdk}}
CLT_URL=https://dl.google.com/android/repository/commandlinetools-linux-17093898_latest.zip
CLT_SHA=c71a5ad028f8cd0ed744b0876beb0007f93d082a7ba3e215685bb2b6420da9d3
PAQUETES=("platforms;android-37.2" "build-tools;37.0.0" "build-tools;36.0.0" "platform-tools")

java -version 2>&1 | grep -q 'version "21' || { echo "Falta Java 21: en esta máquina hay que usar Docker (scripts/docker.sh)."; exit 1; }

falta_sdk() {
  [ -d "$SDK/platforms/android-37.2" ] && [ -d "$SDK/build-tools/37.0.0" ] && [ -d "$SDK/build-tools/36.0.0" ] || return 0
  return 1
}
if falta_sdk; then
  echo "Bajando el SDK de Android a $SDK (unos minutos)…"
  if [ ! -x "$SDK/cmdline-tools/latest/bin/sdkmanager" ]; then
    tmp=$(mktemp -d)
    curl -fsSL -o "$tmp/clt.zip" "$CLT_URL"
    echo "$CLT_SHA  $tmp/clt.zip" | sha256sum -c - >/dev/null
    mkdir -p "$SDK/cmdline-tools"
    unzip -q "$tmp/clt.zip" -d "$tmp"
    rm -rf "$SDK/cmdline-tools/latest"
    mv "$tmp/cmdline-tools" "$SDK/cmdline-tools/latest"
    rm -rf "$tmp"
  fi
  { yes || true; } | "$SDK/cmdline-tools/latest/bin/sdkmanager" --sdk_root="$SDK" --licenses >/dev/null
  "$SDK/cmdline-tools/latest/bin/sdkmanager" --sdk_root="$SDK" "${PAQUETES[@]}" >/dev/null
  falta_sdk && { echo "El SDK no quedó completo en $SDK."; exit 1; }
fi

# local.properties no va al repo: cada máquina dice dónde está su SDK.
if ! grep -qx "sdk.dir=$SDK" local.properties 2>/dev/null; then
  { grep -v '^sdk.dir=' local.properties 2>/dev/null || true; echo "sdk.dir=$SDK"; } > local.properties.tmp
  mv local.properties.tmp local.properties
fi

if ! command -v pyftsubset >/dev/null; then
  echo "Instalando fontTools…"
  pip install -q fonttools brotli
fi

node -e 'require(process.env.PLAYWRIGHT || "playwright")' 2>/dev/null \
  || { echo "Falta Playwright para Node (el taller y los previews lo usan)."; exit 1; }

echo "Listo: SDK en $SDK, pyftsubset y Playwright a mano."
