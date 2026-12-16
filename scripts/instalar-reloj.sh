#!/bin/bash
# Primera instalación de Terwatch en el reloj (una sola vez). Después se actualiza sola desde el teléfono.
# Se corre en una compu conectada al MISMO Wi-Fi que el reloj (la Legion en el Wi-Fi de casa): la PC de TerFlix no
# llega a los aparatos del Wi-Fi (están detrás del NAT del Google Wifi).
#
# Antes, en el reloj: Ajustes › Sistema › Información › Versiones › tocá 7 veces "Número de compilación". Después
# Ajustes › Opciones para desarrolladores › Depuración inalámbrica: prendela y abrí "Vincular nuevo dispositivo".
#
# Uso: scripts/instalar-reloj.sh [terwatch-reloj.apk]
#   Sin archivo, baja el último de https://terwatch.duckdns.org/ y revisa su SHA-256 contra version.json.
#   ADB=<ruta a adb.exe>   si adb no está en el PATH (viene en "platform-tools" de Android).
#
# Instala con "-i org.duckdns.terwatch": así la app queda como su propia instaladora y las actualizaciones que le
# manda el teléfono se instalan sin preguntar nada en el reloj.
set -euo pipefail
ADB=${ADB:-adb}
URL=${TERWATCH_URL:-https://terwatch.duckdns.org}
PAQUETE=org.duckdns.terwatch

case "${1:-}" in -h|--help) sed -n '2,14p' "$0" | sed 's/^# \{0,1\}//'; exit 0 ;; esac
command -v "$ADB" >/dev/null || {
  echo "No encuentro adb. Bajá \"SDK Platform-Tools\" de developer.android.com/tools/releases/platform-tools,"
  echo "descomprimilo y corré: ADB=/c/platform-tools/adb.exe scripts/instalar-reloj.sh"
  exit 1
}

TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
APK=${1:-}
if [ -z "$APK" ]; then
  echo "Bajando la última versión de $URL …"
  curl -fsS --proto =https "$URL/version.json" -o "$TMP/version.json" || {
    echo "No pude bajar $URL/version.json. Fijate que la PC de TerFlix esté prendida y que tengas internet."; exit 1; }
  RELOJ=$(tr -d '\n' < "$TMP/version.json" | sed -E 's/.*"reloj"[^{]*\{([^}]*)\}.*/\1/')
  NOMBRE=$(printf '%s' "$RELOJ" | sed -E 's/.*"apk" *: *"([^"]+)".*/\1/')
  SHA=$(printf '%s' "$RELOJ" | sed -E 's/.*"sha256" *: *"([0-9a-f]{64})".*/\1/')
  case "$NOMBRE$SHA" in *'"'*|*'{'*|"") echo "version.json no tiene la app del reloj. Publicá con scripts/publicar.sh."; exit 1 ;; esac
  APK="$TMP/terwatch-reloj.apk"
  curl -fsS --proto =https "$URL/$NOMBRE" -o "$APK"
  [ "$(sha256sum "$APK" | cut -d' ' -f1)" = "$SHA" ] || { echo "El archivo llegó dañado (no coincide el SHA-256). Probá de nuevo."; exit 1; }
  echo "Listo: $NOMBRE, verificado."
fi
[ -f "$APK" ] || { echo "No existe $APK."; exit 1; }

echo
echo "En el reloj, en \"Vincular nuevo dispositivo\", aparecen una dirección (como 192.168.86.40:37123) y un código."
echo "Si ya lo vinculaste antes, dejá la dirección vacía y apretá Enter."
read -r -p "Dirección para vincular: " VINCULAR
if [ -n "$VINCULAR" ]; then
  read -r -p "Código de 6 números: " CODIGO
  "$ADB" pair "$VINCULAR" "$CODIGO"
fi
echo
echo "Ahora volvé a la pantalla \"Depuración inalámbrica\": arriba dice la dirección del reloj (el puerto es otro)."
read -r -p "Dirección del reloj: " RELOJ_IP
"$ADB" connect "$RELOJ_IP" >/dev/null
[ "$("$ADB" -s "$RELOJ_IP" get-state 2>/dev/null)" = device ] || {
  echo "No me pude conectar al reloj. Fijate que esté en el mismo Wi-Fi que esta compu y que la depuración siga prendida."
  exit 1
}

echo "Instalando en el reloj …"
"$ADB" -s "$RELOJ_IP" install -r -i "$PAQUETE" "$APK"
"$ADB" -s "$RELOJ_IP" shell dumpsys package "$PAQUETE" | grep -q "installerPackageName=$PAQUETE" \
  && echo "Listo: Terwatch está en el reloj y se va a actualizar sola." \
  || echo "Se instaló, pero Android no la anotó como su propia instaladora: las actualizaciones van a pedir que confirmes en el reloj."
"$ADB" disconnect "$RELOJ_IP" >/dev/null || true
echo
echo "Falta: abrí Terwatch en el reloj y aceptá el permiso para cambiar la cara. Después apagá la depuración inalámbrica."
