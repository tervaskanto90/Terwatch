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
- Ícono adaptativo (también monocromo): la T en el aro de 2 color borde (reemplazado el 2026-12-18 por un reloj).
- `hooks/pre-commit` frena claves y tokens (`git config core.hooksPath hooks`). Workflow de GitHub a mano, sin firmar.
- **Descubierto:**
  - Maven Central devuelve 429 si se baja mucho en paralelo desde esta sesión; en la PC no pasa.
  - Ojo en la red de casa (`terflix/docs/DISENO.md`): los aparatos Wi-Fi están detrás del Google Wifi y **la PC no
    llega a ellos por adb**. La primera instalación en el reloj se hace desde la Legion conectada al mismo Wi-Fi que
    el reloj (ver INSTALAR.md, etapa 5).
- **Pendiente:**
  - Fijar las acciones de GitHub por commit, como en TerFlix.
  - Que `terwatch.duckdns.org` apunte a la PC, como los otros dominios (hoy tiene la IP pública).

## 2026-12-16 — etapa 1: caras
- `faces/build.gradle.kts`: configuración común. Cada carpeta con `ficha.json` es una cara con:
  - paquete `org.duckdns.terwatch.watchfacepush.<id>`;
  - WFF 4, minSdk 36, sin código (`enableKotlin = false`, R8 sin dex);
  - nombre tomado de la ficha;
  - firma propia de las caras.
- **Ter Mínima** (analógica):
  - 12 marcas; agujas crema rectas, hechas con `PartDraw` + `Transform` de ángulo, sin imágenes; segundero ámbar.
  - En ambiente se apaga el segundero. Pesa 23 KB.
- **Ter Tipo** (digital):
  - Hora en Archivo 800 crema, minutos en ámbar y el día ("MIÉ. 16") en Archivo 600.
  - En ambiente: más chica, minutos en `#D98A1F` y sin el día (8,3 % prendido).
  - Fuentes recortadas a lo que usa (5 y 8 KB). Pesa 33 KB.
- `scripts/previews.cjs` dibuja los previews desde el `watchface.xml` con Chromium y mide cuánto queda prendido en
  ambiente.
- `scripts/compilar.sh` hace todo en un paso:
  - previews;
  - compila y firma las caras;
  - las valida con `wff-validator`, `memory-footprint` y `validator-push-cli` 1.1.0-alpha01 (este último da el token);
  - arma `salida/assets/caras/` (APK, token, ficha y previews), que entra como assets en la app del teléfono;
  - compila reloj y teléfono.
- `./new-face.sh <id> "Nombre"` copia `faces/_plantilla` y dibuja el preview. Guía en `faces/README.md`.
- **Descubierto:**
  - El validador de Push revisa la firma, así que el token se saca del APK ya firmado. Por eso todo se arma en la PC.
  - R8 acorta los nombres de los archivos de `res/` en las caras, y aun así pasan los tres validadores.
- **Pendiente:**
  - Ver las caras en el reloj de verdad. El preview es una aproximación y el centrado vertical del texto puede
    variar unos píxeles.

## 2026-12-16 — etapa 2: app del reloj
- `protocolo/`: lo que hablan teléfono y reloj (rutas, capacidades y mensajes en JSON). Tiene prueba.
- `wear/`:
  - `Oyente`: atiende al teléfono. Pedidos de estado, aplicar y quitar; el APK de la cara llega por canal. Atiende de
    a una cara por vez, revisa el SHA-256 y le va avisando al teléfono (recibiendo, instalando, lista o error). Todo
    el trabajo se hace dentro de la llamada del servicio, con el reloj despierto.
  - `Caras`: Watch Face Push. Terwatch usa un solo lugar. Si la cara de Terwatch está puesta, la nueva la reemplaza
    en el mismo lugar y sigue puesta. Si no, la deja puesta con `setWatchFaceAsActive` (se puede una sola vez) cuando
    el permiso está dado. Si no se puede, explica cómo ponerla a mano. Misma lógica que la app de ejemplo de Google
    (Androidify, `WatchFaceActivationStrategy`).
  - `Principal`: una sola pantalla, fondo negro puro. Muestra la cara que está en el reloj, el avance y los avisos.
    El permiso para dejarla puesta se pide la primera vez que se abre la app, así la primera cara ya queda puesta.
  - `Actualizacion`: recibe del teléfono el APK nuevo de la app del reloj, lo verifica y lo instala solo.
- `actualizador/`: verificar e instalar la versión nueva de la propia app (SHA-256, mismo paquete, versión más nueva
  y misma firma, PackageInstaller sin preguntar). Es la parte de TerFlix sin la red; la usan reloj y teléfono.
- Sólo en la versión de desarrollo: `PruebaSinTelefono` instala una cara con adb, sin teléfono (instrucciones en el
  archivo).
- **Probado en un emulador de Wear OS 7 (API 37):**
  - Al abrir la app sale el permiso "cambiar la cara activa".
  - Con el permiso dado, Ter Mínima se instaló y **quedó puesta sola**. Se ve bien y la hora es correcta.
  - Después se aplicó Ter Tipo: **reemplazó a Ter Mínima y siguió puesta**, sin preguntar nada. Se ve bien; la hora
    sigue el formato del reloj (12 o 24 h).
- **Descubierto:**
  - La compilación final borraba la capacidad `terwatch_reloj` (no la usa el código). Se conserva con
    `res/raw/conservar.xml`.
  - Las preferencias se guardan al instante (`commit`): si no, Android puede congelar el proceso antes de escribirlas.
  - **Android no deja que el reloj abra su pantalla solo** cuando llega una cara (bloqueo de actividades en segundo
    plano). El avance se ve en el teléfono; en el reloj, si la app está abierta.
  - **Si la instalación sigue después de que el servicio contesta, Android congela o cierra la app a la mitad** (en
    el emulador quedaron dos caras instaladas). Por eso se hace dentro de la llamada. Verificar en el reloj de verdad
    que una cara se aplica con la app del reloj cerrada.
  - El permiso para dejar la cara puesta conviene darlo al abrir la app la primera vez: si no, la primera cara queda
    instalada pero hay que elegirla a mano.
  - El emulador sin aceleración tarda minutos en cada paso; el reloj de verdad es mucho más rápido.

## 2026-12-16 — etapa 3: app del teléfono
- `phone/`:
  - `Catalogo`: lee las caras que trae la app (`assets/caras/`, las arma `compilar.sh`): ficha, previews, token y APK.
  - `Reloj`: encuentra al reloj por la capacidad `terwatch_reloj`, le pide el estado, le manda la cara (pedido +
    APK por canal) y escucha el avance. Si el reloj no contesta, avisa en dos frases qué pasó y qué hacer.
  - Pantallas con `TerTheme`, todo cuadrado salvo los previews:
    - **Mis caras**: símbolo y nombre, kicker "EN EL RELOJ" con el preview grande de la que está puesta, y la
      grilla de 2 columnas. La del reloj lleva el aro en su acento.
    - **Ficha**: preview (se puede ver el modo ambiente), nombre en t1, descripción, datos y "Aplicar al reloj". Usa
      el acento de la cara.
    - **Aplicando**: línea de progreso de 2 en el acento de la cara: "Mandando al reloj…", "Instalando…", "Listo, ya
      la tenés puesta.". Si falla: el aviso, "Probar de nuevo" y "Volver".
    - **Ajustes**: conexión, la cara que está en el reloj (con "Quitar del reloj") y las versiones de las dos apps.
  - El botón de la marca tiene `lleno` para ocupar todo el ancho.
- **Probado** en el emulador con la pantalla agrandada a tamaño de teléfono (sin reloj conectado): las cuatro
  pantallas se ven bien y el aviso de "No encuentro el reloj" sale donde tiene que salir.
- **Pendiente:** probar teléfono y reloj juntos (en casa: no se pueden emparejar dos emuladores acá).

## 2026-12-16 — etapa 4: autoactualización
- `actualizador/`:
  - `Publicacion` lee `https://terwatch.duckdns.org/version.json` (sólo HTTPS, sin redirecciones) y baja los APK
    revisando tamaño y SHA-256. Tiene prueba.
  - `Instalador.verificar` también revisa el APK del reloj (mismo paquete y misma clave que el teléfono).
- Teléfono (`Sincronizacion`): revisa al abrir la app, cada 6 h con la app abierta y cada 15 min en segundo plano
  (`TrabajoSegundoPlano`, sigue después de reiniciar). En cada revisión:
  1. Si hay app del reloj más nueva, la baja, la verifica y se la manda al reloj, que se instala sola (como mucho un
     intento cada 6 h por versión).
  2. Si la app trae una versión más nueva de la cara que está en el reloj, la vuelve a aplicar (sigue puesta).
  3. Si hay app del teléfono más nueva, la baja y la verifica. Se instala sola cuando no la estás usando (a los 3 s
     de salir de la app, o en la próxima revisión). En Mis caras aparece "Instalar ahora" y en Ajustes, qué pasó en
     la última revisión.
- `scripts/publicar.sh`: arma todo firmado con `compilar.sh`, comprueba la huella de docs/FIRMA.md en las dos apps,
  copia los APK a `~/catalogo/terwatch/` y escribe `version.json` de una vez. Deja las 3 últimas versiones y
  `terwatch-telefono.apk` / `terwatch-reloj.apk` (la última, para instalar a mano). Anota en `docs/CHANGELOG.md`,
  commitea y etiqueta. Las notas: 3 a 6 líneas sin palabras técnicas, como en TerFlix.
- `scripts/crear-firma.sh` (dos claves: app y caras, RSA 4096, contraseña al azar, 600, fuera del repo; anota las
  huellas en docs/FIRMA.md) y `scripts/respaldar-firma.sh` (archivo cifrado + frase). `TERWATCH_FIRMA` cambia la
  carpeta de las claves.
- **Probado acá:** `publicar.sh --ensayo` con claves de prueba, en una copia del repo. Compiló, firmó con cada clave,
  validó las caras y escribió `version.json`. Las huellas coinciden.
- **Descubierto:**
  - `adb install -i org.duckdns.terwatch` deja a la app como su propia instaladora (probado en el emulador). Así, la
    primera actualización del reloj ya no pregunta nada. Va en INSTALAR.md.
- **Pendiente (Octavio, con su OK):**
  - Que Caddy sirva `terwatch.duckdns.org` desde `~/catalogo/terwatch/` (bloque en INSTALAR.md) y que el dominio
    apunte a la PC como los otros.

## 2026-12-16 — etapa 5: instalación, README y pasos de prueba
- `docs/INSTALAR.md`: claves y respaldo, dominio, sitio de Caddy (con tu OK), primera publicación, teléfono desde
  Chrome, reloj por Wi-Fi desde la Legion y los pasos para probar que anda.
- `scripts/instalar-reloj.sh`: baja la última app del reloj, revisa su SHA-256 contra `version.json`, vincula y
  conecta por depuración inalámbrica y la instala con `-i org.duckdns.terwatch` (así se actualiza sin preguntar).
  **Probado** contra el emulador: instala y queda como su propia instaladora.
- README completo: qué es, cómo funciona, partes, caras nuevas y comandos.
- **Autoactualización del reloj en el emulador:** la instalación se verificó y arrancó, pero no terminó (no quedó
  ninguna sesión abierta ni versión nueva; el emulador acá es lentísimo). Queda para probar en el reloj real.
- **Pendiente:**
  - Octavio: crear las claves, dominio a 192.168.1.250, sitio en Caddy, primera publicación, instalar y probar
    (todo en INSTALAR.md).
  - Comprobar en el reloj real: cara con la app del reloj cerrada y la autoactualización.
  - Fijar las acciones de GitHub por SHA (hoy van por versión; el workflow es manual y sólo lee).

## 2026-12-16 — los scripts corren con Docker en la PC
- La PC de TerFlix no tiene Java ni el SDK de Android: todo lo hace con Docker. Ahora `compilar.sh`, `crear-firma.sh`
  y la revisión de firmas de `publicar.sh` corren solos en un contenedor cuando falta Java 21 o el SDK
  (`scripts/docker.sh` y `scripts/docker/Dockerfile`: Java 21 de Microsoft fijado por digest, cmdline-tools con
  SHA-256, plataforma 37.2 y build-tools 37 y 36). Tope de 2 CPU y 6 GB, y Gradle con 2 trabajadores.
  `crear-firma.sh` corre sin red.
- **Probado acá** con Docker, como usuario común (no root) y en una copia limpia: armado de la imagen, claves nuevas,
  compilación sin firma y firmada (caras validadas con su token) y la revisión de la huella.
- **Descubierto:**
  - Gradle instala solo build-tools 36 y platform-tools si faltan. Como usuario común no puede, así que van en la
    imagen.
  - `grep -m1` después de `docker run` corta la salida y, con `pipefail`, cortaba `publicar.sh`. Ahora se lee con
    `awk`.

## 2026-12-16 — puesta en marcha en la PC (con Octavio)
- Claves creadas y respaldadas en la PC (Pop!_OS, con Docker). Huellas en `docs/FIRMA.md`.
- Caddy: sitio `terwatch.duckdns.org` y carpeta `~/catalogo/terwatch` montada (detalle en INSTALAR.md). El
  certificado sale por el mismo desafío DNS de DuckDNS que terflix.
- DuckDNS: la web no guardó la IP; se cambió con la URL de actualización y el token de `~/catalogo/.env`.
- Primera publicación: 1.0.0 (26121601), compilada y firmada en Docker en la PC, sin errores.
- **Descubierto:** en `sed`, el separador `#` choca con un comentario `#` en el reemplazo; se usa `|`.
- Teléfono: instalado desde Chrome, sin trabas. Muestra las dos caras.
- Reloj: la PC no tiene Wi-Fi y la compu del trabajo no se usa (además, su red rompió la descarga de adb). Se
  instaló desde el teléfono con GeminiMan WearOS Manager, por depuración inalámbrica. **Anduvo todo**: Octavio
  aplicó una cara desde el teléfono y se puso en el reloj, sin ADB desde una compu ni la app de Google.
- Así instalada, la primera actualización del reloj va a pedir confirmar una vez en el reloj (no quedó como su propia
  instaladora). Va en INSTALAR.md.
- **Pendiente de comprobar:** que se ponga con la app del reloj cerrada y la primera actualización del reloj (en la
  próxima publicación).

## 2026-12-16 — 15 caras nuevas
- **Hecho:** Clásica, Piloto, Buzo, Cronógrafo, Bauhaus, Anillos, Terminal, Siete Segmentos, Palabras, Binario, Órbita,
  Radar, Tambor, Colectivo e Hipnosis (tabla en `faces/README.md`). Todas pasan el validador de WFF 4, la prueba de
  memoria y el validador de Watch Face Push, y en ambiente quedan bajo el 15 % prendido.
- `previews.cjs` ahora dibuja arcos, degradés, rayas, texto curvo, condiciones, brillo de letras y las funciones de las
  cuentas, así los previews salen de verdad y no a mano.
- **Descubierto:**
  - Las partes piden `x`, `y`, `width` y `height` enteros (las formas de adentro aceptan decimales).
  - El brillo (`OutGlow`), la sombra y el contorno envuelven al texto; no van sueltos dentro de `Font`.
  - Los validadores revisan la forma del XML pero no si las cuentas andan: eso se ve recién en el reloj.
  - El emulador de reloj de este entorno arranca sin aceleración pero no dibuja la pantalla; no sirve para probar
    caras.
  - Segmentos, Binario, Terminal y Colectivo arman la hora con `[HOUR_0_23]`: siempre 24 horas.
- **Pendiente:** verlas en el reloj de verdad (sobre todo las que se mueven: Radar, Tambor, Hipnosis, Colectivo,
  Palabras) y corregir lo que no ande.

## 2026-12-16 — las actualizaciones no llegaban al teléfono
- **Síntoma:** en Ajustes, "failed to connect to terwatch.duckdns.org/192.168.1.250 (port 443) … after 8000ms". Desde
  Chrome del mismo teléfono la PC contesta, el ping llega y no hay firewall.
- **Causa:** Android 17 corta las conexiones a la red local de las apps que apuntan a la API 37 y no tienen el permiso
  `ACCESS_LOCAL_NETWORK` (grupo "Dispositivos cercanos"). La conexión no da error: se queda esperando.
- **Arreglo:** la app del teléfono declara el permiso, lo pide al abrirse y, si falta, Ajustes lo dice en vez del
  error de conexión (`RedLocal.kt`). El reloj no lo necesita: recibe todo por el teléfono.
- **Ojo:** la 1.0.0 no puede actualizarse sola (no llega a la PC); la versión que trae el arreglo se instala una vez a
  mano desde Chrome (`terwatch-telefono.apk`). De ahí en adelante se actualiza sola.

## 2026-12-16 — caras premium (taller de imágenes)
- **Pedido:** las 15 primeras están bien pero "parecen de las gratuitas": hacer cosas más precisas, con referencias de
  la tienda y de relojes famosos.
- **Qué se vio:** las caras pagas no son formas de un color: son capas de imagen (esfera con textura, índices con
  relieve, agujas facetadas con su sombra en una capa aparte, luz siempre del mismo lado) y segundero que se desliza.
- **Hecho:**
  - `scripts/taller/`: dibuja esas capas con Canvas y arma el XML (cómo se usa, en `faces/README.md`).
  - `previews.cjs` muestra imágenes (`PartImage`) y agujas de imagen.
  - Nueve caras: Submarino, Bicolor, Lunar, Tapiz, Copo, Weimar, Ulm, Cuarzo y Nixie. Son homenajes sin marcas ni
    logos. Pasan el validador de WFF 4, la prueba de memoria y el validador de Watch Face Push; en ambiente quedan
    entre 2 % y 5 % prendido.
- **Descubierto:**
  - Para fijar el orden de las capas (sombra, aguja, sombra, aguja) va un `AnalogClock` por capa.
  - Un `AnalogClock` chico con un `SecondHand` sirve de segundero en una subesfera (`weimar`).
  - Dibujar en la imagen los segmentos apagados de un LCD no calza con el texto vivo; repetir el texto vivo sí.
- **Pendiente:** verlas en el reloj. Es la primera vez que se usan agujas de imagen, `Sweep` y `PartImage`; si algo
  sale corrido, se corrige en el `.js` de la cara y se vuelve a dibujar.


## 2026-12-17 — segunda tanda premium (24 caras)
- **Pedido:** "desarrollá al menos 20 más, de lo más premium que puedas armar con el mismo principio".
- **Hecho:** 24 caras con el taller, en cuatro grupos:
  - De vestir: Presidente, Gala, Tanque, Regulador, Orfebre, Sector.
  - Materiales y complicaciones: Meteorito, Malaquita, Selene, Torbellino, Esqueleto, Meridiano.
  - Deportivos e instrumentos: Panda, Regla, Portilla, Sándwich, Estación, Tablero.
  - Digitales y rarezas: Solapas, Fósforo, Rubí, Ventanas, Vúmetro, Astrolabio.
- El taller sumó piezas chicas que giran, cifras de imagen y reflejo con giroscopio, y ahora dibuja cada cara cargando
  sólo su archivo (se pueden hacer varias a la vez sin pisarse).
- Ya son 50 caras. Todas pasan el validador de WFF 4, la prueba de memoria y el validador de Watch Face Push.
- **Sin probar en el reloj** (el preview no lo puede mostrar):
  - Lo que se mueve con `[SECOND_MILLISECOND]`: volantes de Torbellino y Esqueleto (con `sin`, que se supone en
    radianes) y el segundero de Estación. Si va a saltos, Estación se pasa a `SecondHand` con `Sweep`.
  - `[MOON_PHASE_POSITION]` en Selene: se supone en días del mes lunar (0 a 28).
  - Reflejo con `Gyro` sobre una imagen (Sector, Malaquita).
  - Texto vivo que tiene que calzar con algo dibujado: odómetro de Tablero, día en arco de Presidente, plaquitas de
    Solapas, ventanas de Ventanas.
  - `OutGlow` envolviendo un `Template` (Fósforo, Rubí, Vúmetro).

## 2026-12-17 — 30 caras animadas
- **Pedido:** otras 30, animadas, que reaccionen al clima, al día y la noche y a la ubicación, de memes, fantasía y
  cultura pop: caras que se salgan de la norma.
- **Lo que deja el formato:** clima sí (`[WEATHER.*]`, WFF 2 en adelante). Ubicación y salida del sol, no: no hay
  ninguna fuente. Lo que sigue al lugar es el clima y el huso horario; el día y la noche se calculan con la hora.
- **Hecho:** 30 caras con el taller, en cinco grupos:
  - Fantasía: Anillo, Comarca, Ojo, Viaje, Puerta, Almenaras.
  - Clima, cielo y bichos: Ventana, Horizonte, Carpincho, Bola de nieve, Pecera, Parrilla.
  - Memes: Todo bien, Guau, Pasitos, Pantallazo, Cargando el finde, Michi.
  - Cine y ciencia ficción: Código, Hiperespacio, Condensador, Centinela, Sables, Película.
  - Retro, juegos y Argentina: Mascota, Aventura, VHS, Vinilo, Truco, Albiceleste.
- Dibujos propios, sin marcas, logos ni nombres de películas o personajes.
- El taller sumó `T.anim`, `T.clima`, `T.luz`, `T.xml.cuadros`, `T.xml.cinta` y `T.xml.gyro`; `previews.cjs` sabe de
  clima y huso horario y saca variantes de prueba (hora, clima, batería, pasos, luna) con variables `TW_*`.
- Ya son 80 caras. Todas pasan el validador de WFF 4, la prueba de memoria y el validador de Watch Face Push.
- La app del teléfono pasó de unos 34 MB a unos 61 MB (las animadas llevan muchas imágenes). Si molesta, lo primero
  es comprimir los PNG de las caras al escribirlos.
- **Sin probar en el reloj** (el preview muestra fotos fijas):
  - Que todo lo que usa `[SECOND_MILLISECOND]` se mueva fluido, y cuánta batería gasta.
  - Que el reloj entregue el clima (`[WEATHER.CONDITION]`, `[WEATHER.TEMPERATURE]`, `[WEATHER.CONDITION_NAME]`).
  - `Transform` sobre `scaleX` / `scaleY`, sobre `x` / `y` de un grupo, sobre el ancho de un rectángulo, sobre el
    `endAngle` de un arco y sobre el `alpha` de un grupo que envuelve un `AnalogClock`.
  - `Gyro` dentro de un grupo, junto con un `Transform` de `x` en la misma parte, y con `angle` (Vinilo).
  - `[DAYS_IN_MONTH]` (Condensador), `[TIMEZONE_ABB]` (Hiperespacio), `[MOON_PHASE_POSITION]` (Puerta, Michi, Sables).
  - Imágenes guardadas a un tercio del tamaño y estiradas por el reloj (penumbras, brillos).
  - Texto vivo que tiene que calzar con algo dibujado (pantalla de Mascota, carteles, placas).
  - `Outline`, `Shadow` y `OutGlow` envolviendo un `Template`; `PartText` girado (Guau).
  - Rendimiento de Almenaras (unas 75 cuentas por cuadro).

## 2026-12-18 — publicación automática, app más fluida y logo propio
- **Pedido:** que se publique solo cuando hay caras nuevas (al menos cada 10), que la app del teléfono sea más
  fluida y con mejores botones, y un logo propio (era el de TerFlix).
- **Publicación automática** (`scripts/autopublicar.sh`, instalada con `scripts/instalar-autopublicar.sh` en cron cada
  20 minutos). Tiene que correr en la PC: ahí están las claves de firma y la carpeta que sirve Caddy.
  - Junta en `main` las ramas `claude/*` (cada sesión con Claude trabaja en una rama distinta) cuando llevan 45 minutos
    sin cambios. Publica desde `main` y lo sube a GitHub, así las sesiones nuevas arrancan con todo.
  - Publica si hay notas en `docs/NOVEDADES.txt`, 10 caras nuevas, cambios en la app, o caras esperando hace 2 días.
    Sin notas, las arma con los nombres de las caras nuevas. `publicar.sh` vacía las notas al usarlas.
  - Si falla, lo anota y no lo reintenta hasta que cambie algo. Si una rama choca con `main`, la deja para hacer a mano.
  - Probado con una copia del repo y un `publicar.sh` de mentira: junta, espera, publica, vacía las notas, sube, y no
    reintenta lo que falló. Falta la primera corrida de verdad en la PC.
- **App del teléfono:**
  - Los previews se leían en el momento de dibujar la lista (80 imágenes): ahora se leen aparte, de a tres, y quedan en
    una caché del tamaño de un sexto de la memoria de la app; los primeros diez se leen al abrir.
  - La lista guarda dónde estabas al volver de una cara (antes volvía arriba de todo).
  - Transiciones entre pantallas, y el preview viaja de la lista a la ficha y a Aplicando.
  - Botones y tarjetas se hunden al tocarlos aunque el toque sea muy corto (en una lista Android avisa del apretado
    recién al soltar, así que el cambio de color de antes no llegaba a verse) y vibran apenas. Aplicar vibra con
    confirmación, y al terminar vibra distinto si salió o si falló.
  - Filtros por estilo arriba de Mis caras.
  - Sin probar en el teléfono: acá no hay emulador que ande. Compila y arma el APK.
- **Logo:** un reloj con malla ámbar, aro crema y agujas a las 10:10 (ícono normal, monocromo y `Simbolo()`).

## 2026-12-19 — agente diario
- **Pedido:** un agente de mejoras como el de las otras apps Ter, que mejore la app y haga 10 caras premium por día,
  y que todo se actualice solo.
- **Hecho:**
  - `docs/AGENTE.md`: las reglas de cada corrida (arranque, diagnóstico, cómo hacer y revisar las 10 caras, mejoras de
    la app, cierre con notas, notificación y resumen; zona protegida y reglas fijas).
  - `docs/mejoras.md`: la lista de trabajo (pendientes, para decidir, ideas de caras para no repetir, hechas).
  - `scripts/preparar-nube.sh`: deja lista una sesión nueva (baja el SDK de Android como el Dockerfile, escribe
    `local.properties`, instala fontTools). Probado desde cero en una carpeta aparte: 17 segundos.
  - `scripts/compilar.sh --solo a,b`: valida sólo esas caras (previews, APK, validadores) sin armar las apps ni tocar
    `salida/`. Con 2 caras tarda menos de un minuto; todas juntas, unos 15.
  - Tarea programada "Terwatch · agente de mejoras", una vez por día a la madrugada. Trabaja siempre en la rama
    `claude/agente-terwatch`; la PC la junta y publica sola.
- **Descubierto:** de los 61 MB de la app del teléfono, unos 20 son los previews y el resto las caras. Con 10 caras
  por día crece unos 6 MB diarios: achicarla es lo primero de la lista.
- **Pendiente:** que la PC tenga instalada la publicación automática; si no, lo del agente se acumula sin publicarse
  (el agente avisa si pasa más de un día).

## 2026-12-22 — por qué el agente no hizo nada
- **Qué pasó:** la tarea abría cada noche una sesión nueva sin el repo asignado. Podía leerlo (es público) pero no
  guardar, y ahí no existe `add_repo`: frenó en un minuto, sin caras ni mejoras.
- **Arreglo:** una sesión fija creada con el repo y la rama `claude/agente-terwatch`, y la tarea programada apunta a
  esa sesión. `docs/AGENTE.md` pide probar que se puede guardar antes de empezar.
- **Sin resolver:** desde la 1.4.0 (19/12) la PC no juntó en `main` las ramas nuevas en GitHub. Hay que ver
  `~/.local/state/terwatch/autopublicar.log` en la PC.

## 2026-12-22 — agente diario, primera corrida
- **Caras (10):** Esmalte, Taracea, Tritio, Perpetuo, Faro, Austral, Clepsidra, Invasión, Dominó y Fileteado. Revisadas
  en los previews y, las animadas, con otras horas, climas, pasos y batería. Pasan los tres validadores.
- **Mejoras:** imágenes con paleta (`scripts/png.cjs`) en todas las caras: de 75,5 a 31 MB en el repo. La app del teléfono, de 61 MB con 80 caras a 31 MB con 90. Buscador en
  Mis caras (`Busqueda.kt`, con sus pruebas; es la primera prueba del módulo `phone`: `./gradlew :phone:test`).
- **Descubierto:**
  - Las imágenes con mucha textura son las que más ganan; el control de `png.cjs` compara cuadritos de 4 × 4.
  - Las primeras compilaciones en una máquina nueva pueden fallar porque el repositorio de Maven frena los pedidos
    (error 429). Se arregla reintentando al minuto, con `--max-workers=2`.
  - En `phone` las pruebas corren con `:phone:test` (no existe `testReleaseUnitTest`).
- **Sin probar en el reloj o el teléfono:** el buscador a mano; el giro del reloj de arena (`angle` de un grupo); el haz del
  faro (`scaleX` con `pivotX` 0 y 1); las 120 fichitas de Dominó; que las caras viejas se vean igual con la paleta.

## 2026-12-22 — agente diario, segunda corrida
- **Caras (10):** Nácar, Mosaico, Talabartero (`soga`), Papel, Tren, Cataratas (`catarata`), Ciudad, Cancha, Robot y
  Torta. Revisadas en los previews y, las animadas, con otras horas, climas y batería. Pasan los tres validadores.
- **Mejoras:** etiqueta "Nueva" y filtro "Nuevas"; favoritas con su filtro. Todo en `Preferidas.kt`, con pruebas.
  - Las nuevas salen de comparar las caras de esta versión con las que el teléfono recordaba. La primera vez no hay
    con qué comparar: se usa `agregada` de la ficha (la pone el taller), que sólo tienen las 20 del 22/12.
- **Descubierto:**
  - `T.clima.NUBLADO` incluye "parcialmente nublado" (14): en una escena con sol conviene dejarlo afuera, si no el
    cielo queda gris en un día lindo. Las tres nuevas con cielo usan sólo el 2.
  - En los previews un grupo no recorta lo que tiene adentro (en el reloj, sin comprobar). Para que algo se vea por un hueco, va primero en el XML y se tapa lo
    que sobra con las capas de encima (el agua de `catarata`).
- **Sin probar en el reloj o el teléfono:** la etiqueta, los filtros y favoritas a mano; el agua de Cataratas, los pases de
  Cancha (la cuenta de la pelota es larga) y el parpadeo de Robot en movimiento.
- **Peso:** armada entera con las 100 caras (todas validan), la app del teléfono pesa 38 MB (31 con 90): unos 7 MB más por día. Conviene decidir pronto lo de bajar las caras del servidor.
- **Sin resolver:** `main` sigue en la 1.4.0; todavía no juntó ninguna de las dos corridas.

## 2026-12-23 — agente diario
- **Diagnóstico:** `main` sigue en la 1.4.0 del 19/12: lo del 22/12 lleva casi un día sin juntarse, cuando alcanzan 45
  minutos. `autopublicar.sh`, leído entero, no muestra un error que lo explique. Aun si falla la publicación, en la
  corrida siguiente sube `main` con las ramas juntadas: que no haya subido nada apunta a que la PC no lo está
  corriendo, tiene cambios sin guardar o no puede hablar con GitHub. Se ve en
  `~/.local/state/terwatch/autopublicar.log`. Desde la nube no se puede mirar la PC ni la página de la app.
- **Caras (10):** Lapislázuli (`lapis`), Borravino, Damasco, Bolsillo, Medusas, Bosque, Globos, Bondi, Pool y Sopa.
  Revisadas en los previews; las animadas, con otras horas, climas, meses, temperatura y pasos. Pasan los validadores.
- **Mejoras:** orden de Mis caras (`ordenar` en `Preferidas.kt`, con prueba) y cantidad de caras en Ajustes.
- **Descubierto:**
  - `previews.cjs` acepta `TW_MES` para probar caras que cambian con la estación.
  - Cormorant dibuja el 1 como una I y Pixelify el 5 como una S: no usarlas para la hora.
  - `T.luz.LUNA` vale 1 antes de las 19:30, así que la luna asoma por la derecha al anochecer. En `globos` está
    corregido; otras caras con luna pueden tener el mismo detalle.
- **Peso:** con las 110 caras (todas validan), la app del teléfono pesa 45 MB. Eran 38 con 100.
- **Sin probar en el reloj o el teléfono:** el botón de orden; el vaivén de Medusas y Sopa, los limpiaparabrisas de
  Bondi, la bola blanca de Pool y las agujas corridas de Bolsillo.

## 2026-12-23 — la publicación automática se destraba sola
- Desde el 19/12 la PC no juntó ni publicó nada (el teléfono seguía en la 1.4.0 con 80 caras). La causa exacta está en
  la PC y falta confirmarla con lo que muestre `scripts/destrabar.sh`.
- `autopublicar.sh` ya no se queda frenada por: restos de un corte de luz (traba de git, junta a medias), archivos
  cambiados que nadie toca hace 45 minutos (los aparta con `git stash`, no los borra), GitHub pidiendo usuario para bajar
  (baja sin identificarse, el repo es público) o una publicación que falló (prueba de nuevo a las 6 horas).
- **Calor:** la PC se apaga si se calienta. `scripts/calor.sh`: con 65 grados o más no empieza; a los 70 pausa el
  contenedor que compila y a los 62 lo sigue.
- `instalar-autopublicar.sh`: si no hay cron andando usa systemd del usuario, y no se corta si GitHub pide usuario.
- `scripts/destrabar.sh`: diagnóstico, puesta al día, instalación y publicación en un solo paso.
- Probado con una PC simulada (publicación, docker y cron de mentira): caso normal, archivos sueltos con traba de git,
  calor en el medio, corrida sola con falla y reintento. El camino de systemd y la bajada sin usuario por ssh no se
  probaron de punta a punta.
- **Pendiente:** correrlo en la PC de verdad y ver que la versión con 110 caras llegue al teléfono.
- **Corrido en la PC de verdad (23/12, 13:09 a 13:23):** publicó la 1.5.0 con 110 caras, la subió a GitHub y dejó la
  tarea instalada. El registro no tiene ninguna línea entre el 19/12 11:25 y ese momento: la tarea automática no corrió
  nunca en esos días (no era una falla al publicar). Lo más probable es que no estuviera instalada.
- **Pendiente:** ver que corra sola. Esta nota sirve de prueba: tiene que aparecer en `main` sin que nadie toque nada.

## 2026-12-24 — agente diario
- **Diagnóstico:** la 1.5.0 salió el 23/12 con las 110 caras y `main` tenía todo lo de la corrida anterior.
- **Caras (10):** Ópalo, Vitral, Pavo real (`pavorreal`), Bronce, Glaciar, Fogón, Subte, Vuelos, Mate y Huevo frito
  (`huevo`). Revisadas en los previews; las que cambian, con otras horas, climas, batería y pasos. Las 120 validan.
- **Mejoras:** accesibilidad (`Boton` ahora le dice su nombre al lector de pantalla; antes los de sólo ícono quedaban
  mudos) y corazón en las favoritas de la lista. Pasan las 17 pruebas y compilan las dos apps.
- **Descubierto:**
  - Maven Central frena a ratos las descargas de la nube (error 429). Lo ya bajado queda guardado: esperar 40 a 60
    segundos y repetir hasta que salga (hoy, tres intentos para la app).
  - Las pruebas del teléfono se corren con `:phone:testDebugUnitTest` (no hay `testReleaseUnitTest`), y
    `docs/AGENTE.md` no las nombra: conviene sumarlas a mano.
  - Press Start 2P dibuja las mayúsculas con tilde como minúsculas: evitar esas palabras en los carteles de luces.
  - En los previews, un texto con tilde queda un par de píxeles más abajo que sus vecinos (se ve en Vuelos).
- **Peso:** la app del teléfono pesa 55 MB con 120 caras (45 con 110). Ópalo, Vitral y Pavo real rondan los 800 KB cada
  una, más de lo ideal para una cara quieta: la textura fina no se deja achicar.
- **Sin probar en el reloj o el teléfono:** el lector de pantalla y el corazón; la caída del bloque de Glaciar, la
  entrada del tren en Subte, las chapitas de Vuelos, la espuma de Mate y el fuego de Ópalo al mover la muñeca.

## 2026-12-25 — agente diario
- **Diagnóstico:** la 1.6.0 salió sola el 24/12 a las 5:14 con las 120 caras: la publicación automática ya anda sin que
  nadie la toque.
- **Caras (10):** Porcelana, Ojo de tigre (`tigre`), Campaña (`campania`), Regata, Feria, Botella, Balcón (`balcon`),
  Kiosco, Heladería (`heladeria`) e Imanes. Revisadas en los previews; las que cambian, con otras horas, climas y pasos.
  Las 130 validan.
- **Mejoras:** "Una al azar" en la lista, "Otra al azar" y "Parecidas" en la ficha (`Descubrir.kt`, con 6 pruebas). Pasan
  las 23 pruebas y compilan las dos apps.
- **Descubierto:**
  - En `previews.cjs`, `TW_PASOS` es el porcentaje de la meta de pasos, no la cantidad.
  - Para abrir un hueco en una imagen (`destination-out`) hay que poner antes un relleno opaco: con uno transparente el
    hueco queda a medias.
  - Algo que pase por encima de las agujas (la rejilla de `campania`) va en otro grupo activo, después de ellas.
- **Peso:** la app del teléfono pesa 62 MB con 130 caras (55 con 120).
- **Sin probar en el reloj o el teléfono:** los botones al azar y las parecidas; la franja de luz de Ojo de tigre al mover
  la muñeca, el giro de Feria, el mar de Botella, el neón que titila en Kiosco y el temblor de los imanes.

## 2026-12-26 — agente diario
- **Diagnóstico:** la 1.7.0 salió sola el 25/12 a las 4:55 con las 130 caras.
- **Caras (10):** Kintsugi, Amonita, Jade, Rally, Panal, Calesita, Esquí (`esqui`), Rocola, Escribir y Tejido. Revisadas en
  los previews; Panal, Calesita, Esquí, Rocola, Escribir y Tejido también con otras horas, climas o pasos. Las 140 validan.
- **Mejoras:** botón "Volver arriba" en la lista y Volver que pasa por las fichas ya miradas (`Camino.kt`, con 4 pruebas).
  Pasan las 27 pruebas y compilan las dos apps.
- **Descubierto:**
  - `T.B.ruido` sólo sirve de 0 a 450: fuera de ahí la textura sale rayada. Para otras escalas, espejar la coordenada
    (`esp` en `esqui.js`).
  - Para que algo gire alrededor de un eje: dibujarlo dos veces, atrás y adelante del eje, y prender una u otra según el
    coseno (`calesita.js`).
- **Peso:** la app del teléfono pesa 67 MB con 140 caras (62 con 130).
- **Sin probar en el reloj o el teléfono:** el botón "Volver arriba" y el Volver entre fichas; el movimiento de las abejas,
  los caballitos, la aerosilla, los esquiadores, las burbujas y las teclas.

## 2026-12-27 — agente diario
- La 1.8.0 salió sola el 26/12 con las 140 caras.
- 10 caras nuevas (van 150): Ágata, Abejas, Marinero, Acuarela, Trencito, Radio, Dragón, Empanadas, Pizarrón y Flipper.
- Teléfono: filtros por tema (Clima, Piedras y metales, Argentina, Retro, Animales y Juegos). Las fichas de las caras viejas
  que tienen tema suman `temas`; no cambia su versión, así que el reloj no las vuelve a bajar.
- **Descubierto:** `previews.cjs` no entiende `min()` en las expresiones; conviene escribirlo con `abs`. Un cuerpo de
  dibujo grande (el dragón) necesita algo que lo tape por delante para que se vea apoyado.
- **Pendiente:** ver las caras nuevas y los filtros en el reloj y el teléfono de verdad. La app del teléfono pesa 74 MB (67 ayer) y crece con
  cada tanda (decisión en `docs/mejoras.md`).

## 2026-12-28 — agente diario
- La 1.9.0 salió sola el 27/12 con las 150 caras.
- 10 caras nuevas (van 160): Ámbar, Carpas, Coral, Bordado, Ascensor, Barrilete, Laboratorio, Periscopio, Asado y Zombis.
- Teléfono: en la ficha se pasa de una cara a otra deslizando (`Camino.kt`: `reemplazar` y `vecina`) y "Parecidas" también usa
  los temas.
- **Descubierto:** en el preview un `Group` no corta lo que se sale; lo que asoma por una ventana va detrás de una imagen
  calada. Sin dato de clima no hay gris, pero "parcialmente nublado" (15) cae en `T.clima.NUBLADO`: para cielo cubierto de
  verdad usar sólo el 2.
- **Pendiente:** probar el deslizar en el teléfono de verdad (que no moleste al bajar por la ficha ni al gesto de volver del
  borde) y las caras nuevas en el reloj. La app del teléfono pesa 80 MB (74 ayer).

## 2026-12-29 — agente diario
- La 1.10.0 salió sola el 28/12 con las 160 caras.
- 10 caras nuevas (van 170): Amatista, Filigrana, Tinta, Ajedrez, Abanico, Tranvía, Estación espacial, Tesoro, Caja de música y
  Hormiguero.
- Teléfono: en la ficha, los temas son botones que abren la lista filtrada, y se ve el lugar en la lista ("3 de 170",
  `Camino.kt`: `lugar`).
- **Descubierto:** para que algo siga un camino con curvas (las hormigas), sumar un `clamp` por tramo en `x` y en `y`, y
  elegir el ángulo con `? :`. Ver `anda` en `hormiguero.js`.
- **Pendiente:** probar en el teléfono los botones de tema (que la lista arranque arriba) y las caras nuevas en el reloj. La app del teléfono pesa 87 MB (80 ayer).

## 2026-12-30 — agente diario
- La 1.11.0 salió sola el 29/12 con las 170 caras.
- 10 caras nuevas (van 180): Camafeo, Mármol, Eclipse, Ferroviario, Pava, Cueva, Caracoles, Lavadero, Panchos y Camaleón.
- Teléfono: los números de los filtros cuentan sólo lo que se está buscando (`Preferidas.kt`: `contarPorFiltro`) y los que
  quedan en cero se esconden.
- **Descubierto:** una cinta de lluvia o papelitos se sale por arriba de su grupo; hace falta una tapa por encima (`lavadero`).
  Cada piel completa con muchas escamas pesa cerca de 280 KB: no pasar de tres por cara (`camaleon`).
- **Pendiente:** probar en el teléfono la fila de filtros mientras se escribe en el buscador, y las caras nuevas en el reloj
  (sobre todo el ojo de Camaleón con la muñeca). La app del teléfono pesa 93 MB (87 ayer).

## 2026-12-31 — agente diario
- La 1.12.0 salió sola el 30/12 a las 21:09 con las 180 caras (unas 17 horas después de quedar lista: la PC habrá estado apagada).
- 10 caras nuevas (van 190): Pirámides, Turquesa, Seda, Brújula, Tocadiscos, Circo, Fuegos, Nido, Cactus y Lava.
- Teléfono: compartir una cara desde la ficha (`Compartir.kt`, con `FileProvider` que sólo ve la carpeta `compartir` de la
  memoria temporal) y "Ver en todas" cuando la búsqueda no encuentra nada con el filtro puesto.
- **Descubierto:** al calar un hueco con `destination-out` hay que poner antes un `fillStyle` opaco: con un degradé
  transparente no corta nada (pasó en `lava`). Un saludo por fecha se prueba con una copia de la cara y la fecha cambiada.
- **Pendiente:** probar en el teléfono el botón Compartir (que la imagen llegue bien a otra app) y las caras nuevas en el reloj
  (sobre todo que la rosa de Brújula gire suave con la muñeca). La app del teléfono pesa 99 MB (93 ayer).
- **Ojo:** el actualizador no acepta más de 100 MB (104.857.600 bytes). Hoy entra; mañana, primero achicar (ver `docs/mejoras.md`).

## 2027-01-01 — agente diario
- La 1.13.0 salió sola el 31/12 a las 5:09 con las 190 caras.
- Peso: los previews del teléfono pasan a WebP. Los escribe `previews.cjs` con el mismo navegador que los dibuja y quedan en el repo,
  así la PC de casa no necesita ninguna herramienta nueva. `compilar.sh` ahora corta si la app pasa los 100 MB del actualizador.
- 10 caras nuevas (van 200): Obsidiana, Mimbre, Azulejos, Tabaco, Cruz del Sur, Cucú, Pileta, Tortuga, Granja y Tostadora.
- Teléfono: "Las últimas que miraste" en Mis caras.
- **Descubierto:** un anillo con dos `arc` y "evenodd" hay que cerrarlo en `Math.PI * 2` justo: con 7 queda una cuña de más. El giro
  del cielo de Cruz del Sur es la hora sidérea para Buenos Aires con la hora oficial argentina (UTC − 3): en otro país queda corrido.
- **Pendiente:** mirar en el teléfono que las imágenes se vean bien y la fila de últimas; en el reloj, las caras nuevas. La app del teléfono pesa 77 MB (99 ayer) antes del cambio de abajo.

### Las caras se bajan de a una (mismo día, con el OK de Octavio)
- La app ya no lleva los APK de las caras: trae ficha, token, imágenes y `apk.txt` (SHA-256 y tamaño). Al aplicar una, el teléfono
  baja `terwatch-cara-<id>-<sha>.apk` de la PC, comprueba el SHA-256 y la guarda (`CarasGuardadas.kt`). El SHA-256 viene en la app,
  que está firmada, así que no hizo falta tocar `version.json`, el actualizador ni el reloj.
- En cada revisión en casa deja bajadas las favoritas y las últimas cinco miradas, y borra las que cambiaron.
- `publicar.sh`: copia las caras antes que `version.json`; si el servidor contesta pero no entrega una cara, no publica; guarda las de
  las 10 últimas versiones.
- **Descubierto:** el mismo código daba un APK distinto cada vez, porque Android le mete el commit y una lista cifrada de dependencias.
  Se sacaron las dos cosas (`faces/build.gradle.kts`): sin eso, cada versión obligaba a bajar todo de nuevo.
- **Pendiente:** probar en el teléfono: poner una cara nueva en casa, poner una ya bajada sin Wi-Fi, y ver el aviso al poner una
  nueva afuera.
- La app del teléfono pasó de 77 a 13,7 MB. Ensayado en una copia con claves de mentira: publicar, servidor que no entrega caras, y
  bajada sana, dañada y faltante. Las 200 caras validadas.

## 2027-01-02 — agente diario
- La 1.14.0 salió sola el 01/01 a las 5:31 con las 200 caras.
- 10 caras nuevas (van 210): Volcán, Telar, Rosa del Inca, Cristal tallado, Relojero, Lavarropas, Marea, Pulpería, Nave de cartón y
  Casa de muñecas.
- Teléfono: "Qué trajo cada versión" al final de Ajustes. `compilar.sh` arma `assets/novedades.md` con `docs/CHANGELOG.md` más las
  notas de la versión en curso, y `Novedades.kt` lo lee (con pruebas; una lee la lista de verdad, por si cambia el formato).
- **Descubierto:** las mareas de Marea son aproximadas (dos por día lunar, con la alta cuando la luna está arriba): no sirven para
  saber la marea de un lugar. `CL_P.madera` no abre un trazo nuevo: si antes quedó uno abierto, también lo pinta (poner `beginPath`).
  Si la PC arma las notas sola, sin nada en `NOVEDADES.txt`, esa versión recién aparece en la lista con la siguiente.
- **Pendiente:** mirar las caras nuevas en el reloj y la sección nueva en el teléfono. Sigue pendiente probar ahí la bajada de caras.
- La app del teléfono pesa 14,4 MB (13,7 ayer). Las 210 caras validadas.
