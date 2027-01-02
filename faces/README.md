# Caras de Terwatch

Cada cara es una carpeta con su ficha y su diseño en **Watch Face Format** (WFF): XML y recursos, sin código. Cada una
compila a su propio APK, que el reloj instala con Watch Face Push.

```
faces/<id>/
  ficha.json                     nombre, descripción, estilo, acento, complicaciones, ambiente, versión
  preview.png, preview_ambiente.png   los dibuja scripts/previews.cjs
  preview.webp                        el mismo preview.png, liviano: es el que lleva el teléfono (también previews.cjs)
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
| `anillo` | Animada | Anillo de oro con runas que laten como brasas; una ola de fuego le da la vuelta. |
| `comarca` | Animada | Puerta redonda en la loma: humo, sol y luna que cruzan, farol de noche, lluvia y nieve. |
| `ojo` | Animada | Ojo de fuego: llamas por cuadros y pupila que sigue la muñeca. |
| `viaje` | Animada | Mapa a tinta: un banderín recorre el sendero a lo largo del día. |
| `puerta` | Animada | Arco de plata en la roca que sólo brilla de noche, más con luna llena. |
| `almenaras` | Animada | Doce hogueras en las cumbres: se enciende una por hora. |
| `ventana` | Animada | Ventana con gato: afuera, la hora y el clima de verdad. |
| `horizonte` | Animada | La pampa con molino que gira, ombú y cielo según la hora y el clima. |
| `carpincho` | Animada | Carpincho con mate: anteojos con sol, paraguas con lluvia, bufanda con frío, duerme de noche. |
| `bola` | Animada | Bola de nieve: los copos se corren al inclinar la muñeca. |
| `pecera` | Animada | Peces, burbujas y plantas; el agua baja con la batería y el cofre se abre con los pasos. |
| `parrilla` | Animada | Parrilla desde arriba con brasas que laten y humo; la hora marcada a fuego. |
| `todobien` | Animada | Perro con café en un cuarto en llamas: el fuego crece cuando baja la batería. |
| `guau` | Animada | Perro que mira de reojo entre frases hechas con los datos del día. |
| `pasitos` | Animada | Pantalla de bolsa: los pasos cotizan en verde o en rojo, con cinta que corre. |
| `pantallazo` | Animada | Pantalla azul de error con el avance del día y un código por día de la semana. |
| `cargando` | Animada | Ventana de los 90 que instala el fin de semana con el avance real de la semana. |
| `michi` | Animada | Reloj de pared con forma de gato: ojos que van y vienen y cola de péndulo. |
| `codigo` | Animada | Lluvia de signos verdes en tres planos. |
| `hiperespacio` | Animada | Estelas de estrellas desde la cabina; muestra el huso horario. |
| `condensador` | Animada | Tablero de máquina del tiempo: tres renglones de LED con fechas calculadas. |
| `centinela` | Animada | Lente con núcleo rojo que respira y avisa de la lluvia, los pasos y la batería. |
| `sables` | Animada | Dos hojas de energía hacen de agujas, con resplandor que zumba. |
| `pelicula` | Animada | Cuenta regresiva de rollo de cine: barrido, rayas, temblor y perforaciones. |
| `mascota` | Animada | Mascota virtual de los 90: el bicho cambia de ánimo con los pasos, la batería y la hora. |
| `aventura` | Animada | Juego de plataformas de píxeles con fondo que corre, cielo por hora y clima. |
| `vhs` | Animada | Cinta en pausa en un televisor de tubo, con bandas de ruido. |
| `vinilo` | Animada | Bandeja giradiscos: el disco gira y el brazo entra con los minutos. |
| `truco` | Animada | Mesa de truco: la carta de la hora, fósforos por pasos y la servilleta que canta. |
| `albiceleste` | Animada | Camiseta celeste y blanca con la hora de número y papelitos que caen. |
| `esmalte` | Analógica | Esmalte tabicado: sol rojo, nubes y mar de escamas con hilo de oro. |
| `taracea` | Analógica | Rosa de los vientos en seis maderas, cada pieza con su veta. |
| `tritio` | Analógica | Carbono forjado, titanio y tubos de gas; en ambiente quedan sólo los tubos. |
| `perpetuo` | Analógica | Calendario en esfera salmón: semana, fecha y mes por aguja, y la luna en su ventana. |
| `faro` | Animada | El haz barre de noche y con niebla (`scaleX` por coseno); las olas crecen con el mal tiempo. |
| `austral` | Animada | Aurora austral con pingüinos; se aviva con los pasos y se refleja en el lago. |
| `clepsidra` | Animada | Reloj de arena por cuadros: tarda un minuto y se da vuelta solo. |
| `invasion` | Animada | Maquinita de píxeles: los pasos eliminan bichos y la batería son las vidas. |
| `domino` | Digital | Cada mitad de ficha es una cifra; sesenta fichitas caen, una por segundo. |
| `fileteado` | Digital | Fileteado porteño con un dicho por día de la semana. |
| `nacar` | Analógica | Madreperla calculada, ciruelo en flor pintado y brillantes en bisel y horas. |
| `mosaico` | Analógica | Piso romano: teselas en anillos; el dibujo sale del ángulo y el radio. |
| `soga` | Analógica | "Talabartero": cuero repujado, costura de tiento, tachas de plata y agujas facón. |
| `papel` | Analógica | Cartulina calada en capas que se corren con la muñeca (`Gyro`). |
| `tren` | Animada | Ventanilla con paisaje en cintas a distinta velocidad; gotas en el vidrio si llueve. |
| `catarata` | Animada | "Cataratas": el agua va debajo de la barranca calada; arcoíris con sol, crecida con lluvia. |
| `ciudad` | Animada | Cada cifra son ventanas prendidas de una torre; las luces del fondo van por tandas según la hora. |
| `cancha` | Animada | El tablero es la hora; la pelota va de pase en pase y hay gol en cada hora en punto. |
| `robot` | Animada | Un ojo es la hora y el otro los minutos; parpadea, se duerme de noche y la boca es la batería. |
| `torta` | Animada | La hora en crema; diez velitas que se apagan con la batería. |
| `lapis` | Analógica | "Lapislázuli": piedra azul con pirita (ruido deformado) y abanico art déco de oro. |
| `borravino` | Analógica | Esmalte rojo translúcido sobre guilloché: la luz sale de la pendiente del grabado. |
| `damasco` | Analógica | Acero plegado: curvas de nivel de un ruido con nudos; agujas tornasoladas. |
| `bolsillo` | Analógica | Reloj de bolsillo abierto; el eje va en y = 262 y las agujas están corridas. |
| `medusas` | Animada | Tres medusas en diez cuadros cada una; el plancton aumenta con los pasos. |
| `bosque` | Animada | Una escena por estación del hemisferio sur (`[MONTH]`); luciérnagas en las noches de verano. |
| `globos` | Animada | Un globo es la hora y otro los minutos; el quemador los ilumina por dentro cada tanto. |
| `bondi` | Animada | Colectivo de frente: cartel con la hora, patente con la fecha, faros de noche y limpiaparabrisas con lluvia. |
| `pool` | Digital | Una bola por cifra con su color; la blanca corre por la banda y marca los segundos. |
| `sopa` | Animada | Cifras de fideo que se mecen en el caldo; humea más si hace frío. |
| `opalo` | Analógica | "Ópalo": piedra negra por celdas; una segunda capa de fuego se enciende al inclinar la muñeca. |
| `vitral` | Analógica | Rosetón de vidrio y plomo; de noche se oscurece y queda una vela temblando en el centro. |
| `pavorreal` | Analógica | "Pavo real": plumas dibujadas barba por barba en cinco vueltas; horas de oro. |
| `bronce` | Analógica | Bisel de bronce con verdín, que se junta según la altura del relieve; fecha a las 3. |
| `glaciar` | Animada | Al segundo 40 se desprende un bloque de hielo, salpica y hace una ola; vuelve a formarse al 55. |
| `fogon` | Animada | "Fogón": el fuego se achica con la batería; Vía Láctea calculada de noche. |
| `subte` | Animada | El tren entra al segundo 30 y sale al 44; el cartel cuenta lo que falta; más gente en hora pico. |
| `vuelos` | Animada | Cartel de chapitas con datos del día (finde, pasos, batería, clima) y aviones detrás del vidrio. |
| `mate` | Animada | La bombilla son los minutos y la medialuna, la hora; sube la espuma en cada minuto. |
| `huevo` | Animada | "Huevo frito": tenedor = horas, cuchillo = minutos; la yema se achica con la batería. |
| `porcelana` | Analógica | Peonías en azul cobalto; el ruido carga o agua el color como un pincel. Horas en medallones. |
| `tigre` | Analógica | "Ojo de tigre": piedra calculada por fibras; una franja de luz corre con la muñeca (`Gyro`). |
| `campania` | Analógica | "Campaña": esmalte cachado y una rejilla de metal que va por encima de las agujas. |
| `regata` | Analógica | Esfera de tela de vela; cuenta hacia atrás cada diez minutos con cinco luces. |
| `feria` | Animada | Vuelta al mundo: un giro por minuto, cabinas derechas (seno y coseno) y la de la hora prendida. |
| `botella` | Animada | Barco en una botella: la biblioteca va encima, con el hueco del vidrio; el clima pasa adentro. |
| `balcon` | Animada | "Balcón": las plantas tienen seis etapas, una cada 2.000 pasos. |
| `kiosco` | Animada | Cartel de neón con la hora que a veces titila; el gato duerme de 1 a 6. |
| `heladeria` | Analógica | "Heladería": doce gustos como horas; cucharita y cubanito de agujas y el gusto de turno escrito. |
| `imanes` | Digital | Números de imán en la heladera, que tiemblan al cambiar el minuto; papelitos con datos vivos. |
| `kintsugi` | Analógica | Cuenco partido en pedazos calculados; costuras de oro en relieve y dos pedazos de otra vajilla. |
| `amonita` | Analógica | Fósil pulido: espiral logarítmica con tabiques; cada cámara tiene su cristal. |
| `jade` | Analógica | Relieve tallado a partir de un dibujo en grises: loto, nubes y guarda. |
| `rally` | Analógica | Cronógrafo de los 70: escala de velocidad exacta, subesferas de pasos y batería. |
| `panal` | Animada | La miel llena las celdas en ocho tandas hasta los 10.000 pasos; tres abejas dan vueltas. |
| `calesita` | Animada | Ocho caballitos en perspectiva (seno y coseno), dibujados adelante o atrás del eje. |
| `esqui` | Animada | "Esquí": aerosilla, esquiadores que bajan en eses, clima y luz del día. |
| `rocola` | Animada | Burbujas que suben por los tubos y siguen el arco; pasos y batería en las tarjetitas. |
| `escribir` | Digital | Máquina de escribir: por segundo baja una tecla, pega un martillo y se corre la hoja. |
| `tejido` | Digital | Pulóver dibujado punto por punto; la hora también está tejida. |
| `agata` | Analógica | Rodaja de ágata turquesa con bandas y cristales que chispean con la muñeca. |
| `abejas` | Analógica | Esmalte verde sobre un grabado, con abejas de oro en relieve. |
| `marinero` | Analógica | Hueso tallado y entintado: barco, cachalote y soga; arpones de agujas. |
| `acuarela` | Analógica | Doce manchas de acuarela que se mezclan; pinceles de agujas. |
| `trencito` | Animada | Tren de juguete que da una vuelta por minuto; de noche prende farol y casitas. |
| `radio` | Digital | Radio a válvulas: la aguja recorre un dial de 24 horas; de noche se enciende. |
| `dragon` | Animada | Dragón sobre su tesoro, que crece con los pasos; de noche despierta y larga fuego. |
| `empanadas` | Analógica | Una docena, una por hora; a la que toca le van dando mordiscos. |
| `pizarron` | Digital | Pizarrón de escuela con la hora en tiza y una carita según los pasos. |
| `flipper` | Digital | Mesa de flipper: la hora es el puntaje y la bola rebota en un recorrido de 10 segundos. |
| `ambar` | Analógica | Ámbar con un mosquito y burbujas en capas que se corren con la muñeca. |
| `carpas` | Analógica | Laca negra con polvo de oro; dos carpas dan una vuelta por minuto. |
| `coral` | Analógica | Ramas de coral rojo sobre esmalte turquesa y 60 perlas. |
| `bordado` | Analógica | Lino en un bastidor con flores bordadas; agujas de coser enhebradas. |
| `ascensor` | Animada | Indicador de pisos de bronce con la hora; las puertas se abren cada 20 segundos. |
| `barrilete` | Animada | Barrilete en la costanera, con viento, cielo por hora y clima. |
| `laboratorio` | Animada | Frascos que burbujean: uno se llena con los pasos y otro con la batería. |
| `periscopio` | Animada | El mar desde un submarino: carguero, gaviotas y delfín; cambia con hora y clima. |
| `asado` | Animada | Parrilla sobre las brasas; la carne se dora con los minutos de cada hora. |
| `zombis` | Animada | Persecución en el cementerio: con más pasos, los zombis quedan más atrás. |
| `amatista` | Analógica | Geoda calculada: cristales de seis caras que chispean con la muñeca y bandas de ágata. |
| `filigrana` | Analógica | Encaje de hilo de plata retorcido sobre esmalte azul, con doce zafiros. |
| `tinta` | Analógica | Montañas en tinta china; la niebla pasa entre los cerros. |
| `ajedrez` | Analógica | Tablero redondo de marquetería; las agujas son el rey y la dama. |
| `abanico` | Animada | Quince varillas que se abren con las horas: cerrado a las 12, casi abierto a las 11. |
| `tranvia` | Animada | Tranvía quieto y ciudad que corre; luces de noche y reflejos con lluvia. |
| `espacial` | Animada | "Estación espacial": la Tierra gira abajo (una vuelta cada 20 minutos), con ciudades de noche. |
| `tesoro` | Animada | Mapa que se descubre con los pasos; a los 10.000 se abre el cofre. |
| `cajamusica` | Animada | "Caja de música": bailarina en doce cuadros con su reflejo y cilindro que toca. |
| `hormiguero` | Animada | Hormigas que siguen los túneles; con más pasos salen más y juntan más comida. |
| `camafeo` | Analógica | Perfil tallado en nácar sobre coral (relieve calculado), cordón de oro y perlas. |
| `marmol` | Analógica | Guirnalda de flores de piedra incrustada en mármol negro. |
| `eclipse` | Analógica | Eclipse total: corona que respira y un destello que hace de segundero. |
| `bolsero` | Analógica | "Ferroviario": esmalte crema de reloj de bolsillo, segundero chico y caja de plata grabada. |
| `pava` | Animada | La pava larga más vapor con los minutos y tiembla en los últimos cinco; ventana con cielo y lluvia. |
| `murcielagos` | Animada | "Cueva": de día duermen colgados, de noche vuelan frente a la luna con su fase. |
| `caracoles` | Animada | Carrera: el 1 avanza con los pasos (meta a los 10.000) y los otros con la hora del día. |
| `lavadero` | Animada | Un autito pasa por el lavado cada 20 segundos; con lluvia, el cartel avisa. |
| `panchos` | Animada | Puesto de panchos: la mostaza se dibuja en 12 tramos; de noche, lamparitas. |
| `camaleon` | Animada | Ojo que sigue la muñeca; tres pieles que se funden según la hora. |
| `piramides` | Analógica | Guilloché de pirámides azules calculado; reserva de marcha con la batería y fecha. |
| `turquesa` | Analógica | Turquesa con vetas, plata martillada y gotas de coral. |
| `seda` | Analógica | Tres grullas bordadas hilo por hilo sobre seda verde noche. |
| `brujula` | Analógica | De explorador; la rosa de los vientos gira con la muñeca (de adorno, no marca el norte). |
| `tocadiscos` | Animada | Vinilo visto de arriba: la púa va de la orilla al centro en una hora. |
| `circo` | Animada | Trapecistas y un oso en monociclo que cruza la cuerda en una hora. |
| `fuegos` | Animada | Fuegos artificiales sobre el río; más en el minuto 0 de cada hora y saludo el 1 de enero. |
| `nido` | Animada | Pichones: la madre llega cada 20 segundos; de noche duermen y con lluvia los tapa una hoja. |
| `cactus` | Animada | Invernadero: una flor cada 1.000 pasos; cielo por hora y clima. |
| `lava` | Animada | Lámpara de lava: el alto de las gotas sigue la batería; otro color de noche. |
| `obsidiana` | Analógica | Vidrio de volcán partido; el resplandor dorado se corre con la muñeca. |
| `mimbre` | Analógica | Tapa de canasta tejida, borde trenzado y números en cuero cosido. |
| `azulejos` | Analógica | Azulejos pintados a mano con un sol en el medio. |
| `tabaco` | Analógica | Cronógrafo de buceo virado por el sol; contadores de pasos, batería y 24 horas. |
| `cruzdelsur` | Analógica | Estrellas del sur por coordenadas reales; gira con la hora y el día (hora oficial argentina). |
| `cucu` | Animada | Reloj cucú: péndulo, y el pajarito sale en punto (12 s) y a la media (4 s). |
| `pileta` | Animada | Pileta desde arriba con flotadores; luces de noche y gotas con lluvia. |
| `tortuga` | Animada | Tortuga que nada con una isla en el lomo; cielo por hora y clima, luz en la casa de noche. |
| `granja` | Animada | El sol cruza el cielo, el gallo canta a la mañana y en punto, de noche duermen; clima. |
| `tostadora` | Animada | La hora tostada en dos panes que bajan y saltan con cada minuto. |
| `volcan` | Analógica | Placas de basalto con grietas de lava que laten y chispas que suben. |
| `telar` | Analógica | Tejido norteño punto por punto, con guardas, llamas y agujas de lanzadera. |
| `rosainca` | Analógica | Rodocrosita tallada en cuarenta pétalos con bandas, engarzada en plata. |
| `cristal` | Analógica | Cristal tallado en facetas; los destellos de color cambian con la muñeca. |
| `relojero` | Analógica | Mesa de relojero con tres ruedas engranadas que giran; agujas destornillador y pinza. |
| `lavarropas` | Animada | Ropa que gira detrás del vidrio, centrifuga cada minuto y avisa si llueve. |
| `marea` | Animada | Playa con dos mareas por día según la hora y la luna; el bote flota o queda en seco. |
| `pulperia` | Animada | Almacén de campo con caballo en la puerta, farol de noche y la batería en la damajuana. |
| `nave` | Animada | Cabina de cartón y crayón: planetas, un marciano, meteoritos si llueve y linterna de noche. |
| `casita` | Animada | Casa de muñecas: se prende el cuarto de la hora y un duende recorre los pisos con los minutos. |

Las letras de las caras son de Google Fonts, todas con licencia SIL Open Font License 1.1 (se pueden meter recortadas en
una app): Cormorant Garamond, Barlow, Saira Condensed, IBM Plex Sans Condensed, Jost, Outfit, VT323, Share Tech Mono,
Space Mono, JetBrains Mono, Michroma, Bebas Neue, Doto, Silkscreen, Unbounded, Inter, Cinzel, Playfair Display,
EB Garamond, Oswald, Orbitron, Pinyon Script, Roboto Condensed, Saira Condensed, Comic Neue, Press Start 2P, Noto Sans Runic, Uncial Antiqua, Bangers, Anton,
MedievalSharp, Permanent Marker (Apache 2.0), Caveat, Special Elite (Apache 2.0), Pixelify Sans, IM Fell English,
Fredoka y Nunito. Los segmentos de `cuarzo` son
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
- Las imágenes y los previews se guardan con paleta (`scripts/png.cjs`): pesan cerca de la mitad y se ven igual. Para
  achicar algo suelto: `node scripts/png.cjs <carpeta>`.
- Los archivos que empiezan con `_` son piezas compartidas (`_buzo.js` arma el buzo que usan `submarino` y `bicolor`).

### Caras animadas

Las animadas son escenas, no relojes: se mueven solas y cambian con el clima, la hora, la luna, la batería, los pasos y
la inclinación de la muñeca. Todo sale de cuentas del formato (no hay video ni código).

- **Movimiento:** `T.anim.ciclo(periodo)` da un valor de 0 a 1 que se repite, `T.anim.onda(periodo)` va y viene entre
  -1 y 1, y `T.anim.cuadro(n, fps)` da el número de cuadro. Salen de `[SECOND_MILLISECOND]`, que vuelve a cero cada
  minuto: los periodos tienen que dividir 60 (1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30) o la animación pega un salto.
- **Cuadro a cuadro:** `T.xml.cuadros` pone n imágenes chicas en el mismo lugar y prende una por vez (llamas, el bicho
  de `mascota`, el hornero de `aventura`). Conviene recortar los cuadros a la zona que se mueve.
- **Cosas que pasan:** `T.xml.cinta` corre una imagen que se repite (lluvia, nubes, humo, la cinta de `pasitos`). La
  imagen se dibuja dos veces seguidas para que el empalme no se note.
- **Clima:** `T.clima.capa(nombre, [T.clima.LLUVIA, T.clima.TORMENTA], hijos)` muestra un grupo sólo con ese clima.
  Sin dato de clima no se prende ninguna capa, así que la cara base es siempre la de cielo despejado.
- **Día y noche:** `T.luz.capaNoche` y `T.luz.capaDia` funden una capa al amanecer (6 a 7) y al atardecer (19 a 20);
  `T.luz.SOL` y `T.luz.LUNA` valen de 0 a 1 para mover el sol y la luna por el cielo. Se calcula con la hora: el
  formato no da ni la ubicación ni la salida del sol. Lo que sí sigue al lugar es el clima y el huso horario.
- **Muñeca:** `T.xml.gyro()` corre una parte unos píxeles con la inclinación (pupilas, copos, reflejos).
- **Ambiente:** nada que use segundos; una silueta en línea fina y la hora.
- **Probar variantes sin tocar los previews:**
  `TW_SALIDA=/tmp/x.png TW_HORA=22:15:10 TW_CLIMA=6 TW_BATERIA=10 node scripts/previews.cjs faces/ventana`
  (también `TW_TEMP`, `TW_PASOS`, `TW_LUNA`, `TW_MES` y `TW_AMBIENTE=1`). Los códigos de clima están en `T.clima`.
- Un `Group` no corta lo que se sale de sus bordes: si algo tiene que asomar por una ventana (las puertas de `ascensor`, la
  cinta de `periscopio`), tapalo con la imagen de adelante, con el hueco calado.
- Las animadas gastan más batería que una cara quieta mientras la pantalla está prendida.

## La ficha

| Campo | Qué es |
|---|---|
| `id` | El nombre de la carpeta: minúsculas y números. **No se cambia nunca**: va en el paquete (`org.duckdns.terwatch.watchfacepush.<id>`). |
| `nombre`, `descripcion`, `estilo` | Lo que muestra el teléfono. |
| `temas` | Lista para los filtros de la app: `Clima`, `Argentina`, `Piedras y metales`, `Animales`, `Juegos`, `Retro`. Puede tener varios o ninguno. |
| `acento` | Color (`#RRGGBB`) del botón principal y del aro del preview en la ficha de esta cara. |
| `complicaciones` | Cuántas tiene (por ahora todas 0). |
| `ambiente` | Si tiene modo ambiente propio. |
| `agregada` | El día en que se sumó (`AAAA-MM-DD`). La pone el taller en las caras nuevas; las primeras 80 no la tienen. |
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
