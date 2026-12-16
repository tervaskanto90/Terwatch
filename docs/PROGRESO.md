# Progreso de Terwatch

## 2026-12-16 — investigación y plan
- Leída la documentación oficial de Watch Face Push, Watch Face Format y las versiones de Wear OS. Resumen y fuentes en `docs/PLAN.md` §1.
- Copiado de TerFlix el esquema de autoactualización (`version.json`, verificación de SHA-256, paquete, certificado y versión, PackageInstaller sin preguntar, trabajo cada 15 min).
- **Descubierto:**
  - El reloj (`CP4A.261205.006`) tiene Wear OS 7.1 (API 37), así que Watch Face Push anda.
  - Cada app tiene un solo lugar para caras (en Wear OS 6).
  - Poner la cara como activa se puede una sola vez. Después, `updateWatchFace` en el mismo lugar la mantiene puesta.
  - El token de validación se saca del APK firmado.
  - Esta sesión no llega a `dl.google.com`, así que todavía no puede compilar.
- **Pendiente:** el OK de Octavio al plan y sus respuestas (nombre del paquete, servidor de publicación).
