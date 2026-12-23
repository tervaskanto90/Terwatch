#!/bin/bash
# Destraba la publicación automática en la PC, con todo en un paso: anota qué la tenía frenada, pone al día los
# scripts, instala la tarea y publica lo que haya esperando. No borra nada: los cambios sueltos quedan en "git stash".
# Se puede correr de nuevo. Como la PC puede tener una versión vieja de los scripts, se corre así, desde ~/Terwatch:
#   git fetch origin && git show origin/<rama>:scripts/destrabar.sh > /tmp/destrabar.sh && bash /tmp/destrabar.sh <rama>
main() {
  set -uo pipefail
  local rama=${1:-}
  [ -f scripts/autopublicar.sh ] && [ -d faces ] || { echo "Esto se corre parado en la carpeta de Terwatch: cd ~/Terwatch"; return 1; }
  [ "$(id -u)" != 0 ] || { echo "Corrélo sin sudo, con tu usuario."; return 1; }
  local E=${XDG_STATE_HOME:-$HOME/.local/state}/terwatch; mkdir -p "$E"
  [ -f "${TERWATCH_FIRMA:-$HOME/.config/terwatch/firma}/app.properties" ] ||
    { echo "Esta máquina no tiene las claves de firma de Terwatch: hay que correrlo en la PC que publica."; return 1; }

  echo "== 1. Cómo estaba"
  echo "Tarea automática: $(crontab -l 2>/dev/null | grep -c terwatch-autopublicar) · cron: $(systemctl is-active cron 2>/dev/null)"
  echo "Rama: $(git branch --show-current) · $(git log -1 --format='%h %s')"
  echo "Archivos cambiados: $(git status --porcelain --untracked-files=no | head -8 | paste -sd';')"
  echo "Arranques desde el 19/12: $(last -x reboot --since 2026-12-19 2>/dev/null | grep -c '^reboot')"
  echo "Últimas líneas del registro:"; tail -n 12 "$E/autopublicar.log" 2>/dev/null | sed 's/^/   /' || true
  [ -f "$E/fallo-publicar" ] && { echo "La última publicación había fallado:"; tail -n 12 "$E/publicar.log" | sed 's/^/   /'; }

  echo; echo "== 2. Pongo al día los scripts"
  exec 9>"$E/autopublicar.lock"
  flock -n 9 || { echo "Hay una publicación corriendo ahora mismo. Esperá a que termine y corré esto de nuevo."; return 1; }
  local g; g=$(git rev-parse --absolute-git-dir)
  if [ -e "$g/index.lock" ]; then
    [ -n "$(find "$g/index.lock" -mmin +10)" ] || { echo "Otro programa está usando git en esta carpeta. Probá en 10 minutos."; return 1; }
    rm -f "$g/index.lock"
  fi
  if [ -e "$g/MERGE_HEAD" ]; then git merge --abort || return 1; fi
  if ! git diff --quiet || ! git diff --cached --quiet; then
    git stash push -m "terwatch: cambios sueltos del $(date '+%F %T')" || return 1
  fi
  git fetch -q --prune --tags origin || { echo "No pude bajar de GitHub."; return 1; }
  if [ "$(git branch --show-current)" != main ]; then git switch main || return 1; fi
  local r
  for r in origin/main ${rama:+"origin/$rama"}; do
    git merge -q --no-edit "$r" || { git merge --abort; echo "No pude juntar $r con lo de esta PC."; return 1; }
  done
  rm -f "$E/fallo-publicar" "$E/ultimo-aviso" "$E"/no-junta-*
  exec 9>&-
  echo "Listo: $(ls -d faces/*/ficha.json | grep -vc '/_') caras."

  echo; echo "== 3. Instalo la tarea automática"
  bash scripts/instalar-autopublicar.sh || return 1

  echo; echo "== 4. Publico (15 minutos o más; si la PC se calienta, para un rato y sigue sola)"
  bash scripts/autopublicar.sh --ya

  echo; echo "== RESULTADO"
  local v; v=$(python3 -c "import json;d=json.load(open('$HOME/catalogo/terwatch/version.json'));print(d['versionName'],d['versionCode'])" 2>/dev/null)
  echo "Publicada: ${v:-nada} · caras: $(ls -d faces/*/ficha.json | grep -vc '/_')"
  if [ -n "$(git log -1 --format=%h --grep='^Publicada Terwatch' HEAD)" ] && git log -1 --format=%s | grep -q '^Publicada Terwatch'; then
    echo "Versión nueva: sí"
  else
    echo "Versión nueva: no, quedó esperando (abajo dice por qué)"
  fi
  if [ -z "$(git rev-list origin/main..main 2>/dev/null)" ]; then echo "Guardada en GitHub: sí"; else echo "Guardada en GitHub: no ($(tail -1 "$E/git.err" 2>/dev/null))"; fi
  echo "Tarea automática: $({ crontab -l 2>/dev/null | grep -q terwatch-autopublicar || systemctl --user is-active -q terwatch-autopublicar.timer; } && echo instalada || echo FALTA)"
  tail -n 4 "$E/autopublicar.log" | sed 's/^/   /'
}
main "$@"
exit $?
