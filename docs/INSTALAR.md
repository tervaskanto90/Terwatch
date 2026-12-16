# Instalar Terwatch

Terwatch son dos apps: una en el teléfono (el catálogo de caras) y una en el reloj (recibe la cara y la pone). Las
dos se actualizan solas desde **`https://terwatch.duckdns.org/`**, igual que TerFlix. Esta guía se hace una sola vez.

Orden: 1 y 2 en la PC de TerFlix, 3 en el teléfono, 4 en la Legion (o cualquier compu en el Wi-Fi de casa).

## 1. En la PC: claves y servidor (una sola vez)

**Lo que hace falta:** Docker y git, los mismos de TerFlix. Java y el SDK de Android no se instalan: la primera vez
que hacen falta, los scripts arman un contenedor con todo (unos minutos, una sola vez) y lo usan con tope de CPU y
memoria, porque la PC también es el servidor. No publiques mientras alguien juega en la PC.

0. **Bajar el código** (una vez):

   ```bash
   git clone -b claude/cool-clarke-t0i4i3 https://github.com/tervaskanto90/Terwatch.git ~/Terwatch
   ```

   Después, para traer lo nuevo: `cd ~/Terwatch && git pull`.
1. **Claves de firma.** `scripts/crear-firma.sh` crea las dos claves en `~/.config/terwatch/firma/` (fuera del repo,
   con permisos 600) y escribe `docs/FIRMA.md` con las huellas. Commiteá `docs/FIRMA.md` (las huellas no son secretas).
2. **Respaldo.** `scripts/respaldar-firma.sh` arma un archivo cifrado con una frase. Guardá el archivo y la frase en
   lugares distintos (por ejemplo, el archivo en un pendrive y la frase en tu gestor de contraseñas). Si se pierde la
   clave de la app, hay que desinstalar Terwatch del teléfono y del reloj y volver a empezar.
3. **Dominio** (hecho el 2026-12-16). `terwatch` apunta a la PC (`192.168.1.250`), como `terflix`. La web de DuckDNS
   no lo guardó; se cambió con el token que ya usa Caddy, sin mostrarlo:

   ```bash
   cd ~/catalogo && T=$(grep '^DUCKDNS_TOKEN=' .env | cut -d= -f2- | tr -d "\"' "); curl -s "https://www.duckdns.org/update?domains=terwatch&token=$T&ip=192.168.1.250"; echo; unset T
   ```

   Responde OK. Para ver qué IP ve el resto del mundo:
   `curl -s 'https://dns.google/resolve?name=terwatch.duckdns.org&type=A'`.
4. **Caddy** (hecho el 2026-12-16). Caddy corre en Docker desde `~/catalogo`. Se agregaron:
   - en `~/catalogo/docker-compose.yml`, en los `volumes` de `caddy`, debajo de `./app`:
     `- ./terwatch:/srv/terwatch:ro   # Terwatch: APK y version.json (terwatch.duckdns.org)`;
   - al final de `~/catalogo/caddy/Caddyfile`, el sitio con el mismo certificado que terflix (desafío DNS de DuckDNS):

   ```
   terwatch.duckdns.org {
       tls {
           dns duckdns {env.DUCKDNS_TOKEN}
       }
       root * /srv/terwatch
       header Cache-Control "no-cache"
       file_server
   }
   ```

   Las copias de antes quedaron en `caddy/Caddyfile.antes-terwatch` y `docker-compose.yml.antes-terwatch`. Antes de
   reiniciar Caddy, revisá el Caddyfile sin tocar el que anda:
   `docker run --rm -v "$PWD/caddy/Caddyfile:/etc/caddy/Caddyfile:ro" -e DUCKDNS_TOKEN=prueba -e TF_CADDY_SECRETO=prueba caddy-duckdns:local caddy validate --config /etc/caddy/Caddyfile`.
   Se aplica con `docker compose up -d caddy` (tiene que decir Recreated o Started; "Running" quiere decir que no vio
   cambios). Sin publicar nada, `https://terwatch.duckdns.org/` da 404: está bien.
5. **Primera publicación.**

   ```bash
   scripts/publicar.sh 1.0.0 $'Primera versión.\nDos caras: Ter Mínima y Ter Tipo.\nSe actualiza sola.'
   ```

   Compila, firma, revisa que las dos apps tengan la huella de `docs/FIRMA.md`, copia todo a `~/catalogo/terwatch/`,
   anota en `docs/CHANGELOG.md`, commitea y etiqueta. Para probar sin publicar: `--ensayo`.

## 2. Cada versión nueva

Lo mismo del paso 5 con un número más alto y notas de 3 a 6 líneas cortas, sin palabras técnicas. Los teléfonos la
toman solos: al abrir la app, cada 6 horas con la app abierta y cada 15 minutos en segundo plano. El teléfono le pasa
al reloj su app nueva y vuelve a aplicar la cara puesta si cambió.

## 3. En el teléfono (S25 FE)

1. En Chrome, abrí **`https://terwatch.duckdns.org/terwatch-telefono.apk`** (en casa, o afuera con Tailscale).
2. Permití que Chrome instale apps, instalá y abrí Terwatch.
3. Trabas posibles:
   - **Play Protect:** Más detalles → **Instalar de todas formas**.
   - **Samsung no deja instalar:** Ajustes → Seguridad y privacidad → **Bloqueador automático** → apagado. Instalá y
     volvé a prenderlo.
4. Al terminar, sacale a Chrome el permiso de instalar apps (Ajustes → Apps → Chrome → Instalar apps desconocidas).
5. **La primera actualización** te pregunta una vez: permitile a Terwatch instalar apps y tocá Actualizar. Desde ahí
   Terwatch queda como su propia instaladora y no pregunta más.

## 4. En el reloj (Pixel Watch 3), desde la Legion

La app del reloj no se puede bajar desde el reloj, así que la primera vez va por Wi-Fi desde una compu. La compu
tiene que estar **en el mismo Wi-Fi que el reloj** (el de casa, no el cable de la PC: la PC no llega a los aparatos
del Wi-Fi).

1. En la Legion: bajá "SDK Platform-Tools" de `developer.android.com/tools/releases/platform-tools` y descomprimilo
   (por ejemplo en `C:\platform-tools`). Necesitás también este repo y Git Bash.
2. En el reloj, **modo desarrollador:** Ajustes → Sistema → Información → Versiones → tocá 7 veces "Número de
   compilación".
3. En el reloj: Ajustes → **Opciones para desarrolladores** → prendé **Depuración por ADB** y **Depuración
   inalámbrica**. Entrá a Depuración inalámbrica → **Vincular nuevo dispositivo**. Si el Wi-Fi del reloj se apaga solo,
   abrí Ajustes → Conectividad → Wi-Fi y prendelo.
4. En la Legion, en Git Bash, dentro del repo:

   ```bash
   ADB=/c/platform-tools/adb.exe scripts/instalar-reloj.sh
   ```

   Baja la última versión, revisa que no esté dañada y te pide la dirección y el código que muestra el reloj, y
   después la dirección de la pantalla "Depuración inalámbrica" (el puerto es otro). Instala la app de forma que las
   actualizaciones no pregunten nada en el reloj.
5. En el reloj, **abrí Terwatch** y aceptá **"Permitir que Terwatch cambie la cara del reloj"**. Es una sola vez: con
   eso las caras se ponen solas.
6. Apagá la Depuración inalámbrica (y, si querés, las opciones para desarrolladores).

## 5. Probar que anda

1. Con el reloj cerca y Terwatch cerrada en el reloj, abrí Terwatch en el teléfono. En Ajustes, Conexión tiene que
   decir el nombre del reloj.
2. Tocá **Ter Mínima** → **Aplicar al reloj**. Tiene que pasar por "Mandando al reloj…" e "Instalando…" y terminar en
   "Listo, ya la tenés puesta.". En el reloj, la cara cambia sola.
3. Volvé y aplicá **Ter Tipo**: reemplaza a la anterior y queda puesta, sin preguntar nada.
4. Con "Pantalla siempre encendida" prendida en el reloj, bajá la muñeca y esperá: tiene que verse el modo ambiente.
5. En Ajustes del teléfono, "En el reloj" muestra Ter Tipo. **Quitar del reloj** la saca.
6. **Actualización:** publicá una versión nueva (paso 2). Abrí Terwatch en el teléfono y, en Ajustes, tocá **Buscar
   ahora**. En unos minutos tiene que cambiar el número de versión del teléfono (al salir de la app) y el del reloj
   (en el reloj: Ajustes → Apps → Terwatch).

Si algo falla, anotá qué dice la pantalla: cada aviso dice qué pasó y qué hacer.

## Qué falta comprobar en el reloj de verdad

- Que la cara se ponga con la app del reloj cerrada (en el emulador anduvo; falta con Bluetooth de por medio).
- Que el reloj se actualice solo. En el emulador la instalación arrancó bien pero no terminó (el emulador acá es muy
  lento). Si en el reloj tampoco termina, se vuelve a instalar con `scripts/instalar-reloj.sh` y se revisa.
