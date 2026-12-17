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

## Las caras

| Cara | Estilo | Qué tiene de particular |
|---|---|---|
| `terminima`, `tertipo` | Analógica, Digital | Las dos de ejemplo, con los colores Ter. |
| `clasica` | Analógica | Números romanos, agujas doradas, segundero chico abajo. |
| `piloto` | Analógica | De aviador: triángulo con dos puntos a las 12 (un cuadrado girado, tapado a medias). |
| `buzo` | Analógica | Bisel de minutos, índices que brillan, fecha a las 3, segundero con chupetín. |
| `cronografo` | Analógica | Tres esferas chicas: batería, 24 horas y pasos. |
| `bauhaus` | Analógica | Barras y círculos en colores primarios. |
| `anillos` | Digital | Anillos de horas, minutos y segundos (`Arc` con `Transform` sobre `endAngle`). |
| `terminal` | Digital | Pantalla verde: brillo en las letras (`OutGlow`), líneas de barrido, cursor que titila. |
| `segmentos` | Digital | Dígitos de siete segmentos: cada segmento se prende con una cuenta sobre la cifra. |
| `palabras` | Palabras | La hora escrita en una grilla de letras; cada letra sabe en qué palabras está. |
| `binario` | Digital | Una columna por cifra; cada punto vale 8, 4, 2 o 1. |
| `orbita` | Analógica | Planetas como agujas, una luna que gira sobre el de los minutos y la fecha en curva. |
| `radar` | Analógica | Barrido que gira cada minuto; la hora y los minutos son ecos que se apagan. |
| `tambor` | Analógica | Dos discos de números que giran; se lee en la ventana roja. |
| `colectivo` | Digital | Cartel de LEDs naranjas; abajo rota fecha, batería y pasos cada 4 segundos. |
| `hipnosis` | Analógica | Anillos rayados que giran en sentidos opuestos y se corren al inclinar el reloj (`Gyro`). |

Las **premium** están hechas con capas de imagen (ver "El taller" más abajo). Son homenajes a relojes famosos, sin
marcas ni logos: cada una lleva su propio nombre en la esfera.

| Cara | Estilo | Qué tiene de particular |
|---|---|---|
| `submarino` | Analógica | Buzo de acero: bisel de cerámica negra con números grabados, índices aplicados, lupa en la fecha. |
| `bicolor` | Analógica | El buzo con bisel de 24 horas azul y rojo y una cuarta aguja que da una vuelta por día. |
| `lunar` | Analógica | Cronógrafo con escala de taquímetro (cada número en su ángulo exacto) y tres subesferas hundidas: pasos, batería y 24 horas. |
| `tapiz` | Analógica | Bisel octogonal cepillado con ocho tornillos y esfera azul con relieve de cuadraditos. |
| `copo` | Analógica | Esfera blanca con textura de nieve, agujas e índices facetados, segundero azulado y reserva de marcha (batería). |
| `weimar` | Analógica | Bauhaus alemán: esfera plateada, números finos, agujas azuladas y segundero chico a las 6. |
| `ulm` | Analógica | Negro mate, números blancos y segundero amarillo. |
| `cuarzo` | Digital | El digital de resina de los 80: LCD con segmentos apagados de fondo y sombra de cada segmento. |
| `nixie` | Digital | Válvulas de neón: cada número es una imagen con su resplandor, que se prende con una cuenta. |
| `presidente` | Analógica | Oro amarillo, bisel estriado, esfera champagne, día entero a las 12 (texto en arco) y fecha con lupa. |
| `gala` | Analógica | De vestir en oro rosa: bisel de pirámides, esfera opalina, perlitas en los minutos y segundero chico. |
| `tanque` | Analógica | Caja rectangular de oro con largueros, romanos radiales y agujas espada azuladas. |
| `regulador` | Analógica | Esmalte blanco: minutos al centro, horas en subesfera a las 12 y segundos a las 6. |
| `orfebre` | Analógica | Plata con guilloché, romanos, fecha por aguja y reserva de marcha (batería). |
| `sector` | Analógica | Años 30, esfera de sectores en dos tonos; el reflejo del cristal sigue a la muñeca (`Gyro`). |
| `meteorito` | Analógica | Esfera de meteorito (bandas cruzadas hechas por cuenta) con oro rosa y fecha. |
| `malaquita` | Analógica | Piedra verde pulida con bandas, oro amarillo, dos agujas; reflejo con `Gyro`. |
| `selene` | Analógica | Aventurina con estrellas y fase de luna: un disco que gira con `[MOON_PHASE_POSITION]` debajo de la esfera calada. |
| `torbellino` | Analógica | Jaula de tourbillon que da una vuelta por minuto (es un `SecondHand`) y volante que late. |
| `esqueleto` | Analógica | Movimiento a la vista: engranajes que giran con la hora, los minutos y los segundos. |
| `meridiano` | Analógica | Hora mundial: 24 ciudades fijas (Buenos Aires arriba) y anillo de 24 horas que gira. |
| `panda` | Analógica | Cronógrafo crema con subesferas negras y taquímetro; pasos, batería y 24 horas. |
| `regla` | Analógica | Cronógrafo de aviador con regla de cálculo: escalas en 360 · log10(x / 10). |
| `portilla` | Analógica | Ojo de buey: bisel octogonal redondeado con orejas y esfera azul de estrías horizontales. |
| `sandwich` | Analógica | Buzo militar: caja cojín, números calados con el lume hundido, segundero chico a las 9. |
| `estacion` | Analógica | Reloj de andén suizo: el segundero rojo da la vuelta en 58,5 s y espera arriba. |
| `tablero` | Analógica | Tacómetro de deportivo: odómetro con los pasos y medidor de combustible con la batería. |
| `solapas` | Digital | Reloj de solapas: cada cifra es la imagen de la chapa entera (`T.xml.cifra`). |
| `fosforo` | Digital | Pantalla fluorescente de equipo de audio: cifras con resplandor detrás de una malla, barras de pasos y batería. |
| `rubi` | Digital | LED rojo de los 70 en caja de oro cepillado, detrás de un rubí. |
| `ventanas` | Digital | Hora saltante: dos ventanas en un puente de alpaca, segundero chico y reserva de marcha. |
| `vumetro` | Analógica | Dos vúmetros de alta fidelidad: una aguja para las horas y otra para los minutos. |
| `astrolabio` | Analógica | Latón grabado: una regla marca el día del año y la red gira una vuelta por día. |

Las letras de las caras son de Google Fonts, todas con licencia SIL Open Font License 1.1 (se pueden meter recortadas en
una app): Cormorant Garamond, Barlow, Saira Condensed, IBM Plex Sans Condensed, Jost, Outfit, VT323, Share Tech Mono,
Space Mono, JetBrains Mono, Michroma, Bebas Neue, Doto, Silkscreen, Unbounded, Inter, Cinzel, Playfair Display,
EB Garamond, Oswald, Orbitron, Pinyon Script, Roboto Condensed y Saira Condensed. Los segmentos de `cuarzo` son
DSEG (de keshikan), también con licencia SIL Open Font License 1.1.

## Sumar una cara

```bash
./new-face.sh terbosque "Ter Bosque"
```

Después: diseñarla en `watchface.xml`, completar `ficha.json`, y correr `scripts/compilar.sh` (valida y la mete en la
app). Con `scripts/publicar.sh` llega sola al teléfono.

## El taller (caras premium)

Una cara hecha sólo con formas de un color se ve plana. Las premium arman la esfera, el bisel, los índices y las
agujas como **imágenes** con textura, relieve y sombras, y dejan en el XML sólo lo que se mueve.

```bash
node scripts/taller/taller.cjs            # dibuja todas
node scripts/taller/taller.cjs lunar      # dibuja una
```

- Cada cara es un archivo en `scripts/taller/caras/<id>.js`. Dibuja con Canvas (las herramientas están en
  `scripts/taller/lib.js`: metales, rayos de sol, grano, índices aplicados, agujas con su sombra, cristal) y devuelve
  las imágenes, el XML y la ficha. El taller escribe todo en `faces/<id>/`: **esas imágenes y ese XML no se editan a
  mano**, se cambia el `.js` y se vuelve a correr.
- Hace falta Node con Playwright y `pyftsubset` (sólo para dibujar; para compilar y publicar no: las imágenes van al
  repo).
- La luz viene siempre de arriba a la izquierda. Cada aguja lleva su sombra en una capa aparte, corrida hacia abajo a
  la derecha; cuanto más alta la aguja, más lejos la sombra.
- Las agujas son `AnalogClock` con `HourHand`, `MinuteHand` y `SecondHand` de imagen; el segundero usa `Sweep`
  (se desliza en vez de saltar). En ambiente se apagan las sombras y el segundero, y la esfera se cambia por una
  versión de pocos píxeles prendidos.
- Lo que cambia (fecha, batería, pasos) va por encima de la imagen: texto vivo, o una aguja chica (`PartImage` con
  `Transform` sobre `angle`).
- Truco del LCD (`cuarzo`): los segmentos apagados y la sombra son el mismo texto vivo repetido en la misma caja, casi
  transparente; así calzan justo con los prendidos.
- Truco de las válvulas (`nixie`): diez imágenes de números con resplandor; en cada válvula se prende una con
  `<Transform target="alpha" value="([MINUTE] % 10) == 7 ? 255 : 0"/>`.
- Piezas que giran: `T.chica` dibuja una pieza cuadrada con su sombra; `T.xml.giro` la hace girar con una cuenta
  (aguja de subesfera, puntero de fecha, engranaje) y `T.xml.vueltaPorMinuto` la hace dar una vuelta por minuto
  deslizándose (segundero chico, jaula de tourbillon). Para otras velocidades sin saltos, `[SECOND_MILLISECOND]`.
- Algo que asoma por una abertura (la luna de `selene`, los medidores de `vumetro`): la pieza que se mueve va antes en
  el XML y la esfera, con el hueco recortado, encima.
- `T.xml.reflejoVivo`: el cristal se corre unos píxeles al inclinar la muñeca (`sector`, `malaquita`).
- Los archivos que empiezan con `_` son piezas compartidas (`_buzo.js` arma el buzo que usan `submarino` y `bicolor`).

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
- Las partes (`Group`, `PartDraw`, `PartText`) piden `x`, `y`, `width` y `height` enteros; las formas de adentro no.
- Para prender o apagar algo según la hora: `<Transform target="alpha" value="[MINUTE] % 5 >= 2 ? 255 : 0"/>`. En las
  cuentas hay `floor`, `clamp`, `sin`, `cos`, `%`, `? :`, `&&`, `||`, `!`, `==`, `>` y `>=` (el `<` hay que escribirlo
  `&lt;`, mejor evitarlo).
- El brillo, la sombra y el contorno de un texto **envuelven** el texto: `<Font ...><OutGlow color="#8033FF66"
  radius="7">hola</OutGlow></Font>`.
- `previews.cjs` no es el motor del reloj: entiende lo que usan estas caras. Si avisa que no sabe dibujar algo,
  poné los PNG a mano (450 × 450, círculo).
