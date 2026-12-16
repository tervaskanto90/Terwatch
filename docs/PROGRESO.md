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

## 2026-12-16 — etapa 0: esqueleto
- Plan aprobado por Octavio. Paquete **`org.duckdns.terwatch`** (para siempre), el mismo en teléfono y reloj. Las
  actualizaciones se publican en `terwatch.duckdns.org` (dominio creado por Octavio).
- Monorepo Gradle 9.9.4 con AGP 9.5.3 (Kotlin incluido en AGP), Kotlin 2.5.0 y Compose BOM 2026.12.00. Son las
  estables más nuevas, verificadas hoy. compileSdk 37.2 (Compose 1.13 la pide), targetSdk 37. minSdk 33 en el
  teléfono y 36 en el reloj (Watch Face Push).
- `marca/`:
  - `Tokens.kt`: los tokens de TerFlix tal cual, en un solo archivo.
  - `TerTheme`: sin Material, sin onda al tocar, sin elevación y con acento por pantalla (`ConAcento`).
  - Componentes: Texto, Kicker, Regla, Icono (Lucide, trazo 2, uniones en ángulo), Boton (primario, secundario y
    fantasma, estados en 120 ms, área de 48), LineaProgreso, PreviewRedondo, Simbolo y NombreTerwatch.
- Archivo 400/600/700/800 estáticas, recortadas a latín (unos 31 KB cada una). Las genera `scripts/fuentes.sh` desde
  la variable de TerFlix. Licencia OFL en `marca/fuente/`.
- Íconos: `scripts/iconos.sh` genera `Lucide.kt` desde lucide-static 1.93.0.
- Ícono adaptativo (también monocromo): la T en el aro de 2 color borde.
- `hooks/pre-commit` frena claves y tokens (`git config core.hooksPath hooks`). Workflow de GitHub a mano, sin firmar.
- **Descubierto:**
  - Maven Central devuelve 429 si se baja mucho en paralelo desde esta sesión; en la PC no pasa.
  - Ojo en la red de casa (`terflix/docs/DISENO.md`): los aparatos Wi-Fi están detrás del Google Wifi y **la PC no
    llega a ellos por adb**. La primera instalación en el reloj se hace desde la Legion conectada al mismo Wi-Fi que
    el reloj (ver INSTALAR.md, etapa 5).
- **Pendiente:**
  - Fijar las acciones de GitHub por commit, como en TerFlix.
  - Que `terwatch.duckdns.org` apunte a la PC, como los otros dominios (hoy tiene la IP pública).
