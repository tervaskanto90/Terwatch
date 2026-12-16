# Caras de Terwatch

Cada cara es una carpeta con su ficha y su diseño en **Watch Face Format** (WFF): XML y recursos, sin código. Cada una
compila a su propio APK, que el reloj instala con Watch Face Push.

```
faces/<id>/
  ficha.json                     nombre, descripción, estilo, acento, complicaciones, ambiente, versión
  preview.png, preview_ambiente.png   los dibuja scripts/previews.cjs (los ve el teléfono)
  src/main/AndroidManifest.xml   no se toca (versión de WFF: 4)
  src/main/res/raw/watchface.xml el diseño
  src/main/res/xml/watch_face_info.xml
  src/main/res/drawable-nodpi/preview.png   el que muestra el reloj al elegir (lo escribe previews.cjs)
  src/main/res/font/             fuentes propias, si usa (recortadas, ver abajo)
```

## Sumar una cara

```bash
./new-face.sh terbosque "Ter Bosque"
```

Después: diseñarla en `watchface.xml`, completar `ficha.json`, y correr `scripts/compilar.sh` (valida y la mete en la
app). Con `scripts/publicar.sh` llega sola al teléfono.

## La ficha

| Campo | Qué es |
|---|---|
| `id` | El nombre de la carpeta: minúsculas y números. **No se cambia nunca**: va en el paquete (`org.duckdns.terwatch.watchfacepush.<id>`). |
| `nombre`, `descripcion`, `estilo` | Lo que muestra el teléfono. |
| `acento` | Color (`#RRGGBB`) del botón principal y del aro del preview en la ficha de esta cara. |
| `complicaciones` | Cuántas tiene (por ahora todas 0). |
| `ambiente` | Si tiene modo ambiente propio. |
| `version`, `versionNombre` | **Subí `version` en 1 cada vez que cambies la cara**: así el teléfono sabe que tiene que actualizarla en el reloj. |

## Reglas que chequea compilar.sh

- El XML valida contra WFF 4 (`wff-validator`).
- Memoria: menos de 10 MB en ambiente y 100 MB activa (`memory-footprint`).
- Watch Face Push: sólo recursos, `minSdk` 36, paquete correcto, firma. Si pasa, da el **token** que el reloj necesita.
- En ambiente, que no quede prendido más del 15 % de la pantalla (lo mide `previews.cjs`).

## Consejos

- Lienzo de 450 × 450; el reloj lo escala (Pixel Watch 3: 408 o 456 píxeles).
- Fondo negro puro: la pantalla es OLED.
- Ambiente: un `Group` con `<Variant mode="AMBIENT" target="alpha" value="0" />` lo apaga; otro con `alpha="0"` y
  `value="255"` lo prende. Ver `tertipo`.
- Agujas sin imágenes: un `PartDraw` del tamaño del lienzo con un `Rectangle` y
  `<Transform target="angle" value="[SECOND] * 6" />`. Ver `terminima`.
- Fuentes: van en `res/font/` y se usan por el nombre del archivo (`family="archivo_extrabold"`). Recortalas a los
  caracteres que usa la cara para que pese poco (se manda por Bluetooth):
  `pyftsubset fuente.ttf --text="0123456789" --output-file=faces/<id>/src/main/res/font/mi_fuente.ttf`.
- Las caras **no** llevan la marca Ter: cada una tiene su estilo. Sólo las dos de ejemplo usan los colores Ter.
- `previews.cjs` no es el motor del reloj: entiende lo que usan estas caras. Si avisa que no sabe dibujar algo,
  poné los PNG a mano (450 × 450, círculo).
