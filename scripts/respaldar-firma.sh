#!/bin/bash
# Respaldo de las claves de firma (como en TerFlix). Arma UN archivo cifrado (gpg, AES-256) con las dos claves y sus
# contraseñas, y dice dos cosas: copiá este archivo al pendrive; guardá esta frase en tu gestor de contraseñas.
# Uso: scripts/respaldar-firma.sh [archivo de salida]
set -euo pipefail
DIR=${TERWATCH_FIRMA:-$HOME/.config/terwatch/firma}
for f in app.p12 app.properties caras.p12 caras.properties; do
  [ -f "$DIR/$f" ] || { echo "No encuentro $DIR/$f. Primero corré scripts/crear-firma.sh."; exit 1; }
done
command -v gpg >/dev/null || { echo "Falta gpg."; exit 1; }
SALIDA=${1:-$HOME/terwatch-firma-$(date +%Y%m%d).tar.gpg}
[ ! -e "$SALIDA" ] || { echo "Ya existe $SALIDA: no lo piso."; exit 1; }
umask 077
FRASE=$(python3 -c 'import secrets; print("-".join(secrets.token_hex(2) for _ in range(6)))')
tar -C "$DIR" -cf - app.p12 app.properties caras.p12 caras.properties \
  | gpg --symmetric --batch --yes --cipher-algo AES256 --pinentry-mode loopback --passphrase-fd 3 -o "$SALIDA" 3<<<"$FRASE"
gpg --decrypt --batch --quiet --pinentry-mode loopback --passphrase-fd 3 "$SALIDA" 3<<<"$FRASE" | tar -tf - | grep -qx "app.p12" \
  || { echo "El respaldo no se pudo verificar."; rm -f "$SALIDA"; exit 1; }
echo
echo "Listo. Dos cosas:"
echo "  1) Copiá este archivo al pendrive: $SALIDA ($(du -h "$SALIDA" | cut -f1))"
echo "  2) Guardá esta frase en tu gestor de contraseñas (sin ella, el archivo no sirve):"
echo "       $FRASE"
echo
echo "Para recuperarlas en otra máquina: mkdir -p ~/.config/terwatch/firma && gpg -d $(basename "$SALIDA") | tar -x -C ~/.config/terwatch/firma"
echo "(si la carpeta cambia, corregí la línea archivo= de app.properties y caras.properties)"
