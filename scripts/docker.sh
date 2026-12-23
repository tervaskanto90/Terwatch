# Si la PC no tiene Java 21 y el SDK de Android, los scripts corren en un contenedor (como TerFlix): no hay que
# instalar nada más que Docker. Se usa con "source scripts/docker.sh" desde la raíz del repo.
#   hace_falta_docker     si faltan las herramientas acá (dentro del contenedor, nunca)
#   en_docker [--sin-red] [--firma-escribible] comando…
#       corre el comando en el contenedor, con el repo y la carpeta de las claves en la misma ruta que en la PC.
# Lo bajado (Gradle, validadores) queda en ~/.cache/terwatch, así la segunda vez es rápida.
TW_IMAGEN=terwatch-herramientas:1
TW_FIRMAS=${TERWATCH_FIRMA:-$HOME/.config/terwatch/firma}
TW_CACHE=$HOME/.cache/terwatch

hace_falta_docker() {
  [ -n "${TERWATCH_EN_DOCKER:-}" ] && return 1
  java -version 2>&1 | grep -q 'version "21' || return 0
  [ -n "${ANDROID_HOME:-}" ] || grep -q '^sdk.dir=' local.properties 2>/dev/null || return 0
  return 1
}

en_docker() {
  local red=() modo=ro
  while [ $# -gt 0 ]; do
    case "$1" in
      --sin-red) red=(--network none); shift ;;
      --firma-escribible) modo=rw; shift ;;
      *) break ;;
    esac
  done
  command -v docker >/dev/null || { echo "Falta Docker (o Java 21 y el SDK de Android)."; exit 1; }
  if ! docker image inspect "$TW_IMAGEN" >/dev/null 2>&1; then
    echo "Preparando las herramientas de compilación (una sola vez, unos minutos)…"
    docker build -q -t "$TW_IMAGEN" scripts/docker >/dev/null
  fi
  mkdir -p "$TW_CACHE/gradle" "$TW_CACHE/herramientas" "$TW_FIRMAS"; chmod 700 "$TW_FIRMAS"
  # Topes de CPU y memoria: la PC también es el servidor de TerFlix.
  # shellcheck disable=SC2086
  docker run --rm --label terwatch-compila "${red[@]}" --user "$(id -u):$(id -g)" --cpus 2 --memory 6g ${TERWATCH_DOCKER_ARGS:-} \
    -e HOME=/tmp -e TERWATCH_EN_DOCKER=1 -e TERWATCH_FIRMA="$TW_FIRMAS" \
    -e GRADLE_USER_HOME=/cache/gradle -e TERWATCH_HERRAMIENTAS=/cache/herramientas \
    -v "$PWD:$PWD" -w "$PWD" -v "$TW_CACHE:/cache" -v "$TW_FIRMAS:$TW_FIRMAS:$modo" \
    "$TW_IMAGEN" "$@"
}
