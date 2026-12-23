# La PC se apaga si se calienta mucho, y armar todas las caras la hace trabajar un buen rato. Esto mira la temperatura
# del procesador y, mientras se compila, frena el contenedor cuando se calienta y lo sigue cuando se enfría.
# Se usa con "source scripts/calor.sh".
#   temperatura       grados del procesador (vacío si la PC no lo informa)
#   cuidar_calor PID  mientras viva ese proceso, pausa y sigue los contenedores de Terwatch según la temperatura
# Se puede cambiar con variables: TERWATCH_CALOR_ARRANCA (65), TERWATCH_CALOR_FRENA (70), TERWATCH_CALOR_SIGUE (62).
CALOR_ARRANCA=${TERWATCH_CALOR_ARRANCA:-65}
CALOR_FRENA=${TERWATCH_CALOR_FRENA:-70}
CALOR_SIGUE=${TERWATCH_CALOR_SIGUE:-62}
TW_ETIQUETA=terwatch-compila

temperatura() {
  local raiz=${TERWATCH_SYS:-/sys/class} d t max=""
  for d in "$raiz"/hwmon/hwmon*; do
    case "$(cat "$d/name" 2>/dev/null)" in coretemp|k10temp|zenpower) ;; *) continue ;; esac
    for t in "$d"/temp*_input; do
      t=$(cat "$t" 2>/dev/null) || continue
      [[ "$t" =~ ^[0-9]+$ ]] || continue
      t=$((t / 1000)); if [ -z "$max" ] || [ "$t" -gt "$max" ]; then max=$t; fi
    done
  done
  echo "$max"
}

cuidar_calor() {
  local pid=$1 t pausado=0 ids
  while kill -0 "$pid" 2>/dev/null; do
    t=$(temperatura)
    [ -n "$t" ] || return 0
    if [ "$t" -ge "$CALOR_FRENA" ]; then
      # Se pide en cada vuelta: puede haber arrancado otro contenedor.
      ids=$(docker ps -q --filter "label=$TW_ETIQUETA" --filter status=running 2>/dev/null)
      if [ -n "$ids" ] && docker pause $ids >/dev/null 2>&1; then pausado=1; fi
    elif [ "$pausado" = 1 ] && [ "$t" -le "$CALOR_SIGUE" ]; then
      seguir_contenedores; pausado=0
    fi
    sleep "${TERWATCH_CALOR_CADA:-3}"
  done
  seguir_contenedores
  return 0
}

seguir_contenedores() {
  local ids
  ids=$(docker ps -q --filter "label=$TW_ETIQUETA" --filter status=paused 2>/dev/null)
  [ -z "$ids" ] || docker unpause $ids >/dev/null 2>&1
  return 0
}
