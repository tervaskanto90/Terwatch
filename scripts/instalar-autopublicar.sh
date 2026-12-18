#!/bin/bash
# Deja la PC publicando sola: agrega scripts/autopublicar.sh a cron (cada 20 minutos) y comprueba antes que pueda
# hacerlo sin nadie mirando (claves de firma, bajar y subir a GitHub sin pedir contraseña).
#
# Uso: scripts/instalar-autopublicar.sh            instala (se puede correr de nuevo: no lo duplica)
#      scripts/instalar-autopublicar.sh --quitar   deja de publicar sola
set -euo pipefail
cd "$(dirname "$0")/.."
RAIZ=$PWD
MARCA="# terwatch-autopublicar"
ESTADO=${XDG_STATE_HOME:-$HOME/.local/state}/terwatch
mkdir -p "$ESTADO"

if [ "${1:-}" = --quitar ]; then
  { crontab -l 2>/dev/null || true; } | grep -vF "$MARCA" | crontab -
  echo "Listo: la PC ya no publica sola. Para volver: scripts/instalar-autopublicar.sh"
  exit 0
fi

command -v crontab >/dev/null || { echo "Falta cron. Instalalo con: sudo apt install cron"; exit 1; }
FIRMAS=${TERWATCH_FIRMA:-$HOME/.config/terwatch/firma}
for f in app caras; do
  [ -f "$FIRMAS/$f.properties" ] || { echo "No encuentro las claves de firma en $FIRMAS: sin ellas no se puede publicar."; exit 1; }
done
[ -d "$HOME/catalogo/terwatch" ] || echo "Ojo: no existe ~/catalogo/terwatch (la carpeta que sirve Caddy). Se crea al publicar."
command -v docker >/dev/null || java -version 2>&1 | grep -q 'version "21' || { echo "Falta Docker para compilar."; exit 1; }

# Así va a correr cron: sin escritorio ni llavero abierto, y git sin poder preguntar nada.
sola=(env -i HOME="$HOME" USER="${USER:-$(id -un)}" PATH=/usr/local/bin:/usr/bin:/bin LANG=C.UTF-8
      GIT_TERMINAL_PROMPT=0 GIT_SSH_COMMAND="ssh -o BatchMode=yes")
echo "Pruebo bajar de GitHub como lo va a hacer sola…"
"${sola[@]}" git fetch -q origin || { echo "No pudo bajar de GitHub sin vos. Revisá que 'git pull' ande sin pedir nada."; exit 1; }
echo "Pruebo subir a GitHub (sin subir nada)…"
if salida=$("${sola[@]}" git push --dry-run origin HEAD:refs/heads/main 2>&1) || echo "$salida" | grep -qiE 'rejected|non-fast-forward'; then
  echo "  Anda."
else
  echo "  No pudo subir sin pedir contraseña:"
  echo "$salida" | tail -2 | sed 's/^/    /'
  echo "  Igual va a publicar (el teléfono se actualiza), pero no va a guardar en GitHub cada versión."
  if command -v gh >/dev/null; then echo "  Para arreglarlo probá: gh auth setup-git   (y corré esto de nuevo)"; fi
fi

linea="*/20 * * * * cd \"$RAIZ\" && PATH=/usr/local/bin:/usr/bin:/bin LANG=C.UTF-8 scripts/autopublicar.sh >> \"$ESTADO/autopublicar.log\" 2>&1 $MARCA"
{ { crontab -l 2>/dev/null || true; } | grep -vF "$MARCA"; echo "$linea"; } | crontab -
echo
echo "Listo: cada 20 minutos se fija si hay algo nuevo y publica solo."
echo "Lo que hace queda en $ESTADO/autopublicar.log"
echo
echo "Así está ahora:"
scripts/autopublicar.sh --mirar || true
echo
echo "Para publicar ya mismo sin esperar: scripts/autopublicar.sh --ya"
