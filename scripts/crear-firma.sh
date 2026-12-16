#!/bin/bash
# Crea las dos claves de firma DEFINITIVAS de Terwatch (una sola vez), como en TerFlix:
#   app    firma la app del teléfono y la del reloj (tienen que ser la misma: así se hablan y se actualizan).
#   caras  firma las caras. El reloj guarda el token de cada cara atado a esta firma.
# Quedan en ~/.config/terwatch/firma (o en $TERWATCH_FIRMA), con permisos 600, fuera del repo. Las contraseñas son al
# azar y no se muestran. Anota las huellas en docs/FIRMA.md (las huellas no son secretas).
# Si la clave de la app se pierde, hay que desinstalar y reinstalar a mano: respaldala con scripts/respaldar-firma.sh.
set -euo pipefail
cd "$(dirname "$0")/.."
DIR=${TERWATCH_FIRMA:-$HOME/.config/terwatch/firma}
# Sin Java en la PC, corre en el contenedor de scripts/docker.sh, sin red.
source scripts/docker.sh
if [ -z "${TERWATCH_EN_DOCKER:-}" ] && ! command -v keytool >/dev/null; then
  for n in app caras; do [ ! -e "$DIR/$n.p12" ] || { echo "Ya existe $DIR/$n.p12: no la piso."; exit 1; }; done
  en_docker --sin-red --firma-escribible bash scripts/crear-firma.sh; exit
fi
for n in app caras; do
  [ ! -e "$DIR/$n.p12" ] || { echo "Ya existe $DIR/$n.p12: no la piso."; exit 1; }
done
mkdir -p "$DIR"; chmod 700 "$DIR"
umask 077
for n in app caras; do
  CLAVE=$(openssl rand -base64 36 | tr -d '/+=' | head -c 40)
  CN=$([ "$n" = app ] && echo "Terwatch" || echo "Terwatch caras")
  CLAVE_KS="$CLAVE" keytool -genkeypair -storetype PKCS12 -keystore "$DIR/$n.p12" -alias "terwatch-$n" \
    -storepass:env CLAVE_KS -keypass:env CLAVE_KS -keyalg RSA -keysize 4096 -validity 10950 \
    -dname "CN=$CN, O=Casa, C=AR" >/dev/null 2>&1
  printf 'archivo=%s\nclave=%s\nalias=%s\n' "$DIR/$n.p12" "$CLAVE" "terwatch-$n" > "$DIR/$n.properties"
done
chmod 600 "$DIR"/*
huella() { CLAVE_KS=$(sed -n 's/^clave=//p' "$DIR/$1.properties") keytool -list -v -storetype PKCS12 -keystore "$DIR/$1.p12" \
  -storepass:env CLAVE_KS | grep -m1 -oE '([0-9A-F]{2}:){31}[0-9A-F]{2}'; }
APP=$(huella app); CARAS=$(huella caras)
cat > docs/FIRMA.md <<MD
# Firma de Terwatch

Claves con las que se firman **todas** las versiones (creadas el $(date +%Y-%m-%d) con \`scripts/crear-firma.sh\`). Viven
sólo en la PC (\`~/.config/terwatch/firma\`, permisos 600). **Nunca** se suben a ningún repo.

- **App** (teléfono y reloj): alias \`terwatch-app\` · RSA 4096 · válida 30 años · \`CN=Terwatch, O=Casa, C=AR\`

  Huella SHA-256: \`$APP\`

- **Caras**: alias \`terwatch-caras\` · RSA 4096 · válida 30 años · \`CN=Terwatch caras, O=Casa, C=AR\`

  Huella SHA-256: \`$CARAS\`

\`scripts/publicar.sh\` no publica nada que no tenga la huella de la app. Android sólo acepta actualizaciones firmadas
con la misma clave: si se pierde, hay que desinstalar y volver a instalar a mano en el teléfono y en el reloj.

Respaldo: \`scripts/respaldar-firma.sh\` (archivo cifrado para el pendrive + frase para el gestor de contraseñas).
MD
echo "Claves creadas en $DIR (no se suben a ningún lado). Huellas anotadas en docs/FIRMA.md:"
echo "  app:   $APP"
echo "  caras: $CARAS"
echo "Ahora respaldalas: scripts/respaldar-firma.sh"
