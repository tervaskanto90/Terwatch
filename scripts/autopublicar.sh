#!/bin/bash
# Publica sola una versión nueva cuando hay novedades. Corre en la PC cada 20 minutos (lo instala
# scripts/instalar-autopublicar.sh) y hace esto:
#   1. Baja lo nuevo de GitHub y junta en main las ramas claude/* (lo que se hizo en cada sesión con Claude) que
#      lleven al menos 45 minutos quietas, para no publicar algo a medio hacer.
#   2. Mira qué cambió desde la última versión publicada y publica (scripts/publicar.sh) si:
#        - hay notas escritas para la próxima versión en docs/NOVEDADES.txt, o
#        - hay 10 caras nuevas o más, o
#        - cambió la app del teléfono o del reloj, o
#        - hay caras nuevas o retocadas esperando hace 2 días o más.
#      Si las notas no están escritas, las arma con los nombres de las caras nuevas.
#   3. Sube a GitHub la versión publicada (main y su etiqueta).
# Lo que hace queda anotado en ~/.local/state/terwatch/autopublicar.log.
#
# Uso: scripts/autopublicar.sh            (lo que corre sola)
#      scripts/autopublicar.sh --mirar    junta las ramas en la PC y dice qué haría, sin publicar ni subir nada
#      scripts/autopublicar.sh --ya       publica ahora lo que haya, sin esperar
# Se puede cambiar con variables: TERWATCH_UMBRAL (10 caras), TERWATCH_QUIETA (45 minutos), TERWATCH_DIAS (2).

# Todo va adentro de main: bash lee el archivo entero antes de empezar, así que si este mismo script cambia al juntar
# una rama, la corrida en curso no se rompe.
main() {
  set -uo pipefail
  cd "$(dirname "$0")/.." || exit 1
  local modo=sola
  MODO=sola
  case "${1:-}" in
    "") ;;
    --mirar) modo=mirar ;;
    --ya) modo=ya ;;
    -h|--help) sed -n '2,20p' "$0" | sed 's/^# \{0,1\}//'; return 0 ;;
    *) echo "Opción desconocida: $1 (ver --help)"; return 1 ;;
  esac
  MODO=$modo

  local RAMA=${TERWATCH_RAMA:-main} UMBRAL=${TERWATCH_UMBRAL:-10} QUIETA=${TERWATCH_QUIETA:-45} DIAS=${TERWATCH_DIAS:-2}
  local ESTADO=${XDG_STATE_HOME:-$HOME/.local/state}/terwatch
  mkdir -p "$ESTADO"
  LOG=$ESTADO/autopublicar.log
  AVISO=$ESTADO/ultimo-aviso
  # El registro no crece sin fin: quedan las últimas 3000 líneas.
  if [ -f "$LOG" ] && [ "$(wc -l < "$LOG")" -gt 4000 ]; then tail -n 3000 "$LOG" > "$LOG.tmp" && mv "$LOG.tmp" "$LOG"; fi
  # Una sola corrida a la vez (publicar tarda).
  exec 9>"$ESTADO/autopublicar.lock"
  flock -n 9 || { [ "$modo" = sola ] || echo "Ya hay una corriendo: mirá $LOG"; return 0; }

  # Corre sin nadie mirando: git no puede pedir usuario ni contraseña.
  export GIT_TERMINAL_PROMPT=0 GIT_SSH_COMMAND="ssh -o BatchMode=yes"
  export LANG=${LANG:-C.UTF-8}

  if ! git diff --quiet || ! git diff --cached --quiet; then
    avisar "Hay cambios sin guardar en $(pwd): no toco nada hasta que se guarden o se descarten."; return 0
  fi
  if ! git fetch -q --prune --tags origin 2>"$ESTADO/git.err"; then
    avisar "No pude bajar de GitHub: $(tail -1 "$ESTADO/git.err")"; return 0
  fi
  # Se publica desde main. Si la PC estaba en otra rama, esa rama pasa entera a main (es lo que la PC ya tenía, con
  # este mismo script adentro).
  local antes
  antes=$(git branch --show-current)
  if [ "$antes" != "$RAMA" ]; then
    local previa
    previa=$(git rev-parse HEAD)
    git switch -q "$RAMA" 2>/dev/null || git switch -q -c "$RAMA" --track "origin/$RAMA" || { avisar "No pude pasar a $RAMA."; return 0; }
    if ! git merge -q --no-edit -m "Junta $antes" "$previa" >/dev/null 2>&1; then
      git merge --abort 2>/dev/null; git switch -q "$antes"
      avisar "No pude pasar lo de $antes a $RAMA: hay que mirarlo a mano."; return 0
    fi
    anotar "Paso a la rama $RAMA (desde acá se publica) con todo lo de $antes."
  fi
  if ! git merge -q --no-edit "origin/$RAMA" >/dev/null 2>&1; then
    git merge --abort 2>/dev/null
    avisar "No pude juntar origin/$RAMA con lo de esta PC: hay que mirarlo a mano."; return 0
  fi

  # 1. Juntar las ramas de las sesiones con Claude.
  local ahora rama ref punta edad trabajando=() juntadas=()
  ahora=$(date +%s)
  while read -r ref; do
    [ -n "$ref" ] || continue
    rama=${ref#refs/remotes/origin/}
    git merge-base --is-ancestor "$ref" HEAD && continue
    punta=$(git rev-parse "$ref")
    edad=$(( (ahora - $(git log -1 --format=%ct "$ref")) / 60 ))
    if [ "$modo" != ya ] && [ "$edad" -lt "$QUIETA" ]; then trabajando+=("$rama (hace $edad min)"); continue; fi
    local marca=$ESTADO/no-junta-$(echo "$rama" | tr '/' '_')
    [ -f "$marca" ] && [ "$(cat "$marca")" = "$punta" ] && continue
    if git merge -q --no-edit -m "Junta $rama" "$ref" >/dev/null 2>&1; then
      juntadas+=("$rama"); rm -f "$marca"
      anotar "Junté $rama en $RAMA."
    else
      git merge --abort 2>/dev/null
      echo "$punta" > "$marca"
      anotar "No pude juntar $rama: choca con lo que ya está en $RAMA. Queda para hacer a mano."
    fi
  done < <(git for-each-ref --format='%(refname)' 'refs/remotes/origin/claude/')

  # 2. Qué hay para publicar.
  local base nuevas retocadas app=0 notas desde ultimo total
  base=$(git log -1 --format=%H --grep='^Publicada Terwatch' HEAD)
  [ -n "$base" ] || base=$(git rev-list --max-parents=0 HEAD | tail -1)
  nuevas=$(git diff --name-only --diff-filter=A "$base" HEAD -- 'faces/*/ficha.json' | cut -d/ -f2 | grep -v '^_' | sort -u)
  retocadas=$(git diff --name-only --diff-filter=M "$base" HEAD -- faces | grep -E '^faces/[^/]+/' | cut -d/ -f2 | grep -v '^_' | sort -u | grep -vxF -f <(printf '%s\n' "$nuevas") || true)
  git diff --quiet "$base" HEAD -- phone wear marca protocolo actualizador || app=1
  notas=$(leer_notas)
  total=$(ls -d faces/*/ficha.json 2>/dev/null | grep -vc '^faces/_')
  local n_nuevas n_retocadas
  n_nuevas=$(contar "$nuevas"); n_retocadas=$(contar "$retocadas")

  if [ "$modo" = mirar ]; then
    echo "Última versión publicada: $(ultima_version) · caras: $total"
    echo "Desde entonces: $n_nuevas caras nuevas, $n_retocadas retocadas, app $([ $app = 1 ] && echo cambiada || echo igual), notas $([ -n "$notas" ] && echo escritas || echo 'sin escribir')."
    [ ${#juntadas[@]} -gt 0 ] && echo "Junté: ${juntadas[*]}"
    [ ${#trabajando[@]} -gt 0 ] && echo "Esperando que terminen: ${trabajando[*]}"
  fi

  if [ "$n_nuevas" = 0 ] && [ "$n_retocadas" = 0 ] && [ "$app" = 0 ] && [ -z "$notas" ]; then
    [ "$modo" = sola ] || echo "Nada nuevo para publicar."
    subir "$RAMA"; return 0
  fi

  # Que no esté a medio hacer: ninguna rama trabajándose y lo último guardado, quieto hace un rato.
  ultimo=$(( (ahora - $(git log -1 --no-merges --format=%ct HEAD)) / 60 ))
  if [ "$modo" != ya ]; then
    if [ ${#trabajando[@]} -gt 0 ]; then
      decir "Hay novedades, pero se sigue trabajando (${trabajando[*]}): espero."; subir "$RAMA"; return 0
    fi
    if [ "$ultimo" -lt "$QUIETA" ]; then
      decir "Hay novedades guardadas hace $ultimo min: espero a que pasen $QUIETA."; subir "$RAMA"; return 0
    fi
  fi

  local motivo=""
  if [ "$modo" = ya ]; then motivo="pedido a mano"
  elif [ -n "$notas" ]; then motivo="notas escritas"
  elif [ "$n_nuevas" -ge "$UMBRAL" ]; then motivo="$n_nuevas caras nuevas"
  elif [ "$app" = 1 ]; then motivo="cambió la app"
  else
    desde=$(git log --reverse --format=%ct "$base..HEAD" -- faces | head -1)
    if [ -n "$desde" ] && [ $(( (ahora - desde) / 86400 )) -ge "$DIAS" ]; then motivo="caras esperando hace $DIAS días o más"; fi
  fi
  if [ -z "$motivo" ]; then
    decir "Hay $n_nuevas caras nuevas y $n_retocadas retocadas: publico al llegar a $UMBRAL nuevas o a los $DIAS días."
    subir "$RAMA"; return 0
  fi

  local version
  version=$(siguiente_version "$([ "$n_nuevas" -gt 0 ] || [ "$app" = 1 ] && echo menor || echo parche)")
  [ -n "$notas" ] || notas=$(armar_notas "$nuevas" "$n_nuevas" "$n_retocadas" "$app" "$total")
  if [ "$modo" = mirar ]; then
    echo "Publicaría Terwatch $version ($motivo) con estas notas:"; printf '%s\n' "$notas" | sed 's/^/  - /'
    return 0
  fi

  # Si ya falló con esto mismo, no lo reintenta cada 20 minutos: espera a que cambie algo.
  local cabeza
  cabeza=$(git rev-parse HEAD)
  if [ "$modo" = sola ] && [ -f "$ESTADO/fallo-publicar" ] && [ "$(cat "$ESTADO/fallo-publicar")" = "$cabeza" ]; then
    subir "$RAMA"; return 0
  fi
  anotar "Publico Terwatch $version ($motivo)."
  if nice -n 10 bash scripts/publicar.sh "$version" "$notas" > "$ESTADO/publicar.log" 2>&1; then
    rm -f "$ESTADO/fallo-publicar"
    anotar "Publicada Terwatch $version. Los teléfonos la toman solos."
  else
    echo "$cabeza" > "$ESTADO/fallo-publicar"
    git reset -q --hard "$cabeza"
    anotar "Falló la publicación de $version. Lo último que dijo:"
    tail -n 15 "$ESTADO/publicar.log" | sed 's/^/    /' >> "$LOG"
    [ "$modo" = sola ] || tail -n 15 "$ESTADO/publicar.log"
    return 1
  fi
  subir "$RAMA"
}

# A mano (o con --mirar / --ya) se ve en pantalla; sola, sólo en el registro.
en_pantalla() { [ -t 1 ] || [ "${MODO:-sola}" != sola ]; }
anotar() { echo "$(date '+%F %T') $*" >> "$LOG"; if en_pantalla; then echo "$*"; fi; rm -f "$AVISO"; return 0; }
# Avisos que se repetirían en cada corrida: se anotan sólo la primera vez.
avisar() {
  if en_pantalla; then echo "$*"; fi
  [ -f "$AVISO" ] && [ "$(cat "$AVISO")" = "$*" ] && return 0
  echo "$*" > "$AVISO"; echo "$(date '+%F %T') $*" >> "$LOG"
}
decir() { if [ "$MODO" != sola ]; then echo "$*"; else avisar "$*"; fi; }
contar() { [ -z "$1" ] && echo 0 || printf '%s\n' "$1" | wc -l; }

subir() {
  [ "$MODO" = mirar ] && return 0
  [ -n "$(git rev-list "origin/$1..$1" 2>/dev/null)" ] || return 0
  if git push -q --follow-tags origin "$1" 2>"$ESTADO/git.err"; then
    anotar "Subí $1 a GitHub."
  else
    avisar "No pude subir a GitHub (queda para la próxima): $(tail -1 "$ESTADO/git.err")"
  fi
}

# Notas escritas a mano para la próxima versión (las líneas con # no cuentan). Vacío si no hay 3 o más.
leer_notas() {
  [ -f docs/NOVEDADES.txt ] || return 0
  local l
  l=$(grep -v '^[[:space:]]*#' docs/NOVEDADES.txt | sed 's/^[[:space:]]*[-·*][[:space:]]*//; s/[[:space:]]*$//' | grep -v '^$' | head -6)
  [ "$(contar "$l")" -ge 3 ] && printf '%s\n' "$l"
  return 0
}

ultima_version() { grep -oE '^## [0-9]+\.[0-9]+\.[0-9]+' docs/CHANGELOG.md 2>/dev/null | tail -1 | cut -c4- ; }

siguiente_version() {
  local v; v=$(ultima_version); [ -n "$v" ] || v=1.0.0
  IFS=. read -r ma me pa <<<"$v"
  if [ "$1" = menor ]; then echo "$ma.$((me + 1)).0"; else echo "$ma.$me.$((pa + 1))"; fi
}

armar_notas() {
  python3 - "$@" <<'PY'
import json, sys
ids, n, ret, app, total = sys.argv[1].split(), int(sys.argv[2]), int(sys.argv[3]), sys.argv[4] == "1", sys.argv[5]
nombres = []
for i in ids:
    try: nombres.append(json.load(open(f"faces/{i}/ficha.json", encoding="utf-8"))["nombre"])
    except Exception: pass
def lista(ns):
    return ns[0] if len(ns) == 1 else ", ".join(ns[:-1]) + " y " + ns[-1]
lineas = []
if n:
    lineas.append(("Una cara nueva" if n == 1 else f"{n} caras nuevas") + f": ya son {total}")
    if nombres:
        primeras, resto = nombres[:6], nombres[6:12]
        lineas.append("Entre ellas: " + lista(primeras) if n > 1 else "Se llama " + nombres[0])
        if resto: lineas.append("También: " + lista(resto))
if ret: lineas.append("Retoques en una cara" if ret == 1 else f"Retoques en {ret} caras")
if app: lineas.append("Mejoras en la app del teléfono y del reloj")
for extra in ("Llegan solas al teléfono y al reloj", "Elegilas en Mis caras y aplicalas al reloj"):
    if len(lineas) < 3: lineas.append(extra)
print("\n".join(l[:160] for l in lineas[:6]))
PY
}

main "$@"
exit $?
