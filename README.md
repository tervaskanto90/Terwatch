# Terwatch

App de la familia Ter para guardar mis caras de reloj y ponerlas en el Pixel Watch 3 desde el teléfono, sin Play,
sin ADB y sin la app de Google. Se actualiza sola desde `https://terwatch.duckdns.org/`, como TerFlix.

- **Instalar y probar:** [`docs/INSTALAR.md`](docs/INSTALAR.md).
- **Plan y decisiones:** [`docs/PLAN.md`](docs/PLAN.md). **Avance y lo descubierto:** [`docs/PROGRESO.md`](docs/PROGRESO.md).

## Cómo funciona

1. Las caras están hechas en Watch Face Format (XML, sin código). Se compilan en la PC. La app del teléfono trae
   la ficha y las imágenes de todas; la cara en sí se baja de la PC la primera vez que se aplica y queda guardada.
2. En el teléfono elegís una y tocás **Aplicar al reloj**. El teléfono le manda la cara al reloj por Bluetooth.
3. La app del reloj la instala con Watch Face Push (la forma oficial de Wear OS 6 en adelante) y la pone.
   Hay un solo lugar: la cara nueva reemplaza a la anterior y queda puesta.
4. Cuando sale una versión, el teléfono se actualiza, le pasa al reloj su app nueva y vuelve a aplicar la cara
   puesta si cambió. La PC las publica sola (`scripts/autopublicar.sh`): las notas de la próxima van en
   `docs/NOVEDADES.txt`.

## Partes

| Carpeta | Qué es |
|---|---|
| `phone/` | App del teléfono: Mis caras, Ficha, Aplicando, Ajustes. Busca versiones nuevas. |
| `wear/` | App del reloj: una sola pantalla, fondo negro. Recibe, instala y pone las caras. |
| `faces/` | Las caras: `terminima` (Ter Mínima, analógica), `tertipo` (Ter Tipo, digital) y `_plantilla`. |
| `marca/` | TerTheme: los tokens de TerFlix (colores, letra Archivo, medidas), componentes e íconos Lucide. |
| `protocolo/` | Lo que se dicen el teléfono y el reloj. |
| `actualizador/` | Bajar, verificar e instalar versiones nuevas (lo usan las dos apps). |
| `scripts/` | Compilar, publicar, crear y respaldar las claves, instalar en el reloj. |

## Una cara nueva

```bash
./new-face.sh terbosque "Ter Bosque"
```

Crea `faces/terbosque/` desde la plantilla. Editá `src/main/res/raw/watchface.xml` (y el acento en `ficha.json`),
y publicá: la cara aparece en el teléfono. Si cambiás una cara que ya existe, subí `version` en su `ficha.json`: así
el teléfono la vuelve a aplicar sola. Más detalles en [`faces/README.md`](faces/README.md).

## Comandos

| Comando | Para qué |
|---|---|
| `scripts/compilar.sh --sin-firma` | Compilar todo para probar (clave de depuración). |
| `scripts/compilar.sh --sin-firma --solo a,b` | Validar sólo esas caras, sin armar las apps. |
| `scripts/preparar-nube.sh` | Dejar lista una sesión nueva en la nube (SDK de Android, fontTools). |
| `scripts/crear-firma.sh` | Crear las claves definitivas (una vez). |
| `scripts/respaldar-firma.sh` | Respaldo cifrado de las claves. |
| `scripts/publicar.sh <versión> "notas"` | Publicar una versión (`--ensayo` para probar sin publicar). |
| `scripts/instalar-autopublicar.sh` | Que la PC publique sola cada vez que hay novedades (una vez). |
| `scripts/autopublicar.sh --mirar` | Ver qué publicaría la PC ahora (`--ya` publica en el momento). |
| `scripts/destrabar.sh` | Si la PC dejó de publicar: muestra por qué, lo arregla y publica lo que esperaba. |
| `scripts/instalar-reloj.sh` | Primera instalación en el reloj por Wi-Fi. |

Las claves de firma nunca entran al repo: viven en `~/.config/terwatch/firma/`. El gancho `hooks/pre-commit`
(se activa con `git config core.hooksPath hooks`) frena commits con claves o tokens.
