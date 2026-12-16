#!/bin/bash
# Crea una cara nueva desde faces/_plantilla en un paso.
# Uso: ./new-face.sh <id> ["Nombre visible"]
#   <id>: minúsculas y números, sin espacios (va en el paquete: org.duckdns.terwatch.watchfacepush.<id>). Ej.: terbosque
set -euo pipefail
cd "$(dirname "$0")"
ID=${1:-}; NOMBRE=${2:-}
[[ "$ID" =~ ^[a-z][a-z0-9]*$ ]] || { echo "Uso: ./new-face.sh <id> [\"Nombre visible\"]  (id en minúsculas y sin espacios, ej. terbosque)"; exit 1; }
[ -e "faces/$ID" ] && { echo "Ya existe faces/$ID."; exit 1; }
[ -n "$NOMBRE" ] || NOMBRE=$ID
cp -r faces/_plantilla "faces/$ID"
NOMBRE_SED=$(printf '%s' "$NOMBRE" | sed 's/[&/\]/\\&/g')
grep -rl "__ID__\|__NOMBRE__" "faces/$ID" | xargs sed -i "s/__ID__/$ID/g; s/__NOMBRE__/$NOMBRE_SED/g"
if node -e "require(process.env.PLAYWRIGHT || 'playwright')" 2>/dev/null; then node scripts/previews.cjs "faces/$ID" || true; fi
cat <<FIN
Lista: faces/$ID
  1. Diseñala en faces/$ID/src/main/res/raw/watchface.xml (cómo: faces/README.md).
  2. Completá faces/$ID/ficha.json (descripción, estilo, acento).
  3. scripts/compilar.sh la valida y la mete en la app; scripts/publicar.sh la manda a tu teléfono.
FIN
