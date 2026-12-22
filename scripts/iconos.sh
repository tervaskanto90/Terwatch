#!/bin/bash
# Regenera marca/src/main/kotlin/org/duckdns/terwatch/marca/Lucide.kt con los íconos de la lista. Para sumar uno,
# agregalo a ICONOS (nombre de lucide.dev/icons) y corré esto. Necesita Node y npm.
set -euo pipefail
cd "$(dirname "$0")/.."
ICONOS="settings chevron-left watch check x trash-2 refresh-cw download moon sun bluetooth-off circle-alert info search heart"
VERSION=${LUCIDE:-1.93.0}
tmp=$(mktemp -d); trap 'rm -rf "$tmp"' EXIT
(cd "$tmp" && npm pack "lucide-static@$VERSION" --silent >/dev/null && tar xzf lucide-static-*.tgz)
node scripts/iconos.mjs "$tmp/package/icons" marca/src/main/kotlin/org/duckdns/terwatch/marca/Lucide.kt $ICONOS
sed -i "s/desde lucide-static/desde lucide-static $VERSION/" marca/src/main/kotlin/org/duckdns/terwatch/marca/Lucide.kt
cp "$tmp/package/LICENSE" marca/fuente/LICENSE-lucide.txt
echo "Lucide.kt listo ($VERSION)"
