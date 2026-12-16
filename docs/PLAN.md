# Terwatch: investigación y plan

Estado: **plan para aprobar** (16/12/2026). Todavía no hay código.

## 1. Lo que dice la documentación (verificado el 16/12/2026)

| Tema | Dato | Fuente |
|---|---|---|
| Tu reloj | `CP4A.261205.006` es **Wear OS 7.1** (Android 17 QPR2, API 37), salió el 2/12/2026. | developer.android.com/training/wearables/versions/7-1 |
| Watch Face Push | Anda desde **Wear OS 6 (API 36)**. Tu reloj lo tiene. Biblioteca `androidx.wear.watchfacepush:watchfacepush:1.0.0` (estable, abril 2026). | developer.android.com/training/wearables/watch-face-push |
| Watch Face Format (WFF) | Versiones 1 a 5. La 4 pide Wear OS 6, la 5 pide Wear OS 7. Tu reloj soporta hasta la 5. | developer.android.com/training/wearables/wff |
| Pantalla del Pixel Watch 3 | 41 mm: 408 × 408. 45 mm: 456 × 456. 320 ppi. WFF escala solo, así que una cara sirve para los dos. | Fichas de operadores (la página de Google no se pudo abrir desde acá) |
| Permisos en el reloj | `com.google.wear.permission.PUSH_WATCH_FACES` (instalar) y `com.google.wear.permission.SET_PUSHED_WATCH_FACE_AS_ACTIVE` (dejarla puesta, se le pide al usuario). | .../watch-face-push/wear-os-app |
| Cada APK de cara | Sin código (`hasCode="false"`), `minSdk` 33 o más, sólo manifiesto y recursos. El paquete tiene que ser `<paquete de la app>.watchfacepush.<nombre>`. | .../watch-face-push |
| Validación | Cada APK pasa por el validador oficial (`validator-push-cli`, Google Maven), que da un **token**. El token se manda junto con el APK al instalarla. No vence. | .../watch-face-push |
| Del teléfono al reloj | Wearable Data Layer: `MessageClient` para avisar y `ChannelClient` para mandar el APK. Es lo que hace Androidify, la app de ejemplo de Google. | .../watch-face-push/phone-app, github.com/android/androidify |

## 2. Lo que cambia respecto de tu pedido

1. **Un solo lugar en el reloj.** En Wear OS 6, cada app puede tener **una** cara instalada por Watch Face Push. En 7.1 no dice: lo leo en el reloj (`remainingSlotCount`). Con un lugar, "Aplicar al reloj" **reemplaza** la cara de Terwatch por la nueva. En Ajustes, la lista de "caras instaladas en el reloj" va a tener una sola, con su botón Quitar.
2. **"Dejarla puesta" se puede una sola vez.** Android deja que Terwatch ponga su cara como activa **una única vez**, y el permiso se pide **una sola vez**. Si lo rechazás, hay que darlo desde los ajustes del reloj. Desde ahí, cada "Aplicar" cambia la cara en ese lugar y **sigue puesta sola**. Si en el reloj elegís a mano otra cara (una de Google, por ejemplo), Terwatch no puede volver a ponerse sola. La app avisa así: "Tu cara está en el reloj pero no puesta. Mantené apretada la pantalla del reloj y elegí la de Terwatch."
3. **Nombres de paquete.** Cada cara se llama `<paquete>.watchfacepush.<nombre>`, por ejemplo `….watchfacepush.terminima`.
4. **La primera instalación en el reloj necesita ADB por Wi-Fi una vez**, desde la Legion, con un script y los pasos para emparejar. No hay otra forma de meter una app en el reloj sin Play. Tu criterio "sin ADB" se cumple para lo que importa: elegir y aplicar caras, y las actualizaciones.
5. **Se compila y firma en tu PC.** El token se saca del APK **ya firmado**, y las claves no salen de casa (igual que TerFlix). Por eso todo el armado se hace en la PC con un script. GitHub sólo comprueba que compile, sin firmar.

## 3. Autoactualización, como TerFlix

Es el mismo esquema que `terflix-actualizador`, pasado a Kotlin puro (Terwatch no usa React Native):

- **Teléfono.** Revisa un `version.json` por HTTPS al abrirse, cada 6 h con la app abierta y cada 15 min en segundo plano. Baja el APK y verifica cuatro cosas: SHA-256, mismo paquete, mismo certificado y versión mayor. Lo instala sin preguntar (`USER_ACTION_NOT_REQUIRED`) cuando no la estás usando, o al tocar "Instalar". La primera vez Android pregunta, porque la instalaste desde el navegador. Desde ahí Terwatch es su propia instaladora.
- **Reloj.** El mismo `version.json` trae también el APK del reloj. El teléfono lo baja, lo verifica y se lo manda al reloj por Data Layer, y la app del reloj se instala a sí misma. **Sin verificar:** no hay documentación oficial de cómo pregunta Wear OS la primera vez ("instalar apps desconocidas"), así que se prueba en tu reloj. Si no deja, queda el script de ADB por Wi-Fi como plan B.
- **Caras.** Las caras vienen adentro de la app del teléfono. Si una versión nueva trae una versión nueva de la cara que tenés puesta, el teléfono la actualiza en el reloj solo, con `updateWatchFace` en el mismo lugar, y sigue puesta. Para sumar una cara: `./new-face.sh nombre`, la diseñás, y la publicás. Te llega como actualización.
- **Dónde se publica.** Propongo el servidor de TerFlix: carpeta `app/terwatch/` servida por Caddy en `https://terflix.duckdns.org/app/terwatch/`. No es un backend nuevo: son archivos estáticos, con `scripts/publicar.sh` igual al de TerFlix.

## 4. Arquitectura

Monorepo Gradle, Kotlin. Las versiones exactas de Gradle, AGP, Kotlin y Compose se verifican al arrancar la etapa 0.

```
marca/            Biblioteca: tokens Ter (un solo archivo, Tokens.kt), TerTheme para Compose, fuente Archivo (400/600/700/800)
protocolo/        Biblioteca: rutas y mensajes del Data Layer, compartidos por teléfono y reloj
actualizador/     Biblioteca: autoactualización (version.json, verificación, PackageInstaller, trabajo en segundo plano)
faces/
  _plantilla/     Plantilla WFF que copia new-face.sh
  terminima/      WFF puro (sin código) + ficha.json (nombre, descripción, estilo, acento, complicaciones, ambiente) + previews
  tertipo/
wear/             App del reloj (minSdk 36): recibe el APK, lo instala con Watch Face Push, la deja puesta, informa
phone/            App del teléfono (Compose): Mis caras, Ficha, Aplicando, Ajustes; manda por Data Layer; se actualiza sola
scripts/          new-face.sh, compilar.sh, publicar.sh, crear-firma.sh, instalar-reloj.sh (ADB por Wi-Fi, una vez)
docs/             PLAN.md, PROGRESO.md, INSTALAR.md, FIRMA.md
```

- **Paquete:** el mismo para teléfono y reloj, que es requisito del Data Layer. También tienen que tener la misma firma.
- **Firmas:** una clave para la app (teléfono y reloj) y otra para las caras, como recomienda Google. Viven en `~/.config/terwatch/firma` en tu PC y nunca van al repo.
- **Caras:** WFF versión 4, que anda en cualquier reloj con Wear OS 6 o más. Si una cara necesita algo de la 5, esa sube a la 5.
- **Armado** (`scripts/compilar.sh`, en la PC):
  1. Compila las caras.
  2. Las firma.
  3. Corre los tres validadores: XML de WFF, memoria y Watch Face Push (este último da el token).
  4. Copia APK, token, ficha y previews a los assets de `phone`.
  5. Compila `wear` y `phone` y los firma.

### Flujo de "Aplicar al reloj"

1. El teléfono le avisa al reloj (`MessageClient`).
2. Le manda el APK de la cara (`ChannelClient`).
3. El reloj la instala: `addWatchFace` si el lugar está libre, `updateWatchFace` si ya hay una de Terwatch.
4. Si es la primera vez, pide el permiso y la deja puesta.
5. El reloj le contesta al teléfono el resultado. La pantalla Aplicando muestra "Mandando al reloj…", "Instalando…" y "Listo, ya la tenés puesta.".

## 5. Etapas (un commit por paso, cada una anotada en PROGRESO.md)

| Etapa | Qué | Pausa para vos |
|---|---|---|
| 0 | Esqueleto Gradle, `marca` con TerTheme y tokens, ícono (T en el aro), `.gitignore` y gancho que frena claves, GitHub que compila sin firmar | No |
| 1 | Plantilla WFF, **Ter Mínima** y **Ter Tipo** con modo ambiente, fichas, previews, `new-face.sh`, validadores | No |
| 2 | App del reloj: recibir, instalar, dejar puesta, pantalla mínima | No |
| 3 | App del teléfono: las 4 pantallas y el envío al reloj | No |
| 4 | Autoactualización de teléfono, reloj y caras; `publicar.sh` | No |
| 5 | Firmas en tu PC, primera instalación, prueba completa | **Sí**: crear las claves, instalar en el teléfono, emparejar el reloj por Wi-Fi una vez y probar |

## 6. Riesgos y cosas sin verificar

- La instalación sin Play de una app que usa Watch Face Push no tiene confirmación oficial. El ejemplo de Google se instala por ADB, así que es muy probable que ande. Se confirma en la etapa 5.
- No se sabe cómo pide permiso Wear OS para que el reloj se actualice solo (ver §3). Hay plan B.
- La página de Google con la pantalla del Pixel Watch 3 no se pudo abrir desde acá. Los datos salen de fichas de operadores.
- Para compilar desde esta sesión hace falta habilitar `dl.google.com` (de ahí salen Gradle para Android, AndroidX y el SDK). Sin eso, el código se escribe acá pero se compila sólo en GitHub o en tu PC.
