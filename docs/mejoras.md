# Mejoras de Terwatch

Lista de trabajo del agente diario (`docs/AGENTE.md`). Arriba, lo más importante. Cada ítem dice qué y por qué.

## Pendientes

1. **Otra al azar.** Un botón que abra una cara cualquiera que no sea la puesta: con más de 100, ayuda a descubrirlas.
2. **Parecidas.** Al pie de la ficha, dos o tres caras del mismo estilo para seguir mirando sin volver a la lista.
3. **Volver arriba.** Con 120 caras la lista es larga: un botón que aparezca al bajar y lleve al principio.

## Para decidir (Octavio)

- **Bajar las caras del servidor en vez de llevarlas adentro de la app.** La app pesaría unos pocos MB y cada cara se
  bajaría al aplicarla. Es el arreglo de fondo para el peso, pero cambia `publicar.sh`, el servidor y el
  actualizador (zona protegida).
- **Complicaciones** (que una cara muestre datos que elijas, como pasos o el próximo evento): hoy ninguna tiene.

## Ideas de caras

Para no repetir. Tachar (`~~así~~`) al usarlas y sumar las nuevas.

- Clásicas y deportivas: esmalte crema con números de reloj de bolsillo · guilloché de pirámides azul · aventurina con
  estrellas · ~~lapislázuli~~ · ~~esfera salmón de los años 40~~ · ~~calendario perpetuo con cuatro subesferas~~ · hora mundial
  con anillo de ciudades que gira · reloj de campaña militar · ~~carbono forjado~~ · ~~titanio cepillado con tubos de tritio~~
  · ~~esfera de madera~~ · ~~papel japonés~~ · reserva de marcha con fase lunar · ~~reloj de bolsillo con tapa abierta~~ · ~~esmalte
  tabicado con hilos de oro~~ · ~~mosaico de piedritas~~ · ~~nácar con flores pintadas~~ · ~~cuero repujado con hebilla~~.
- Animadas: ~~aurora austral~~ · ~~faro en la tormenta~~ · ~~reloj de arena que cae en un minuto~~ · mareas · pájaros que migran
  según la hora · ~~fogón en la Patagonia~~ · ~~lluvia en la ventana de un tren~~ · ~~ciudad de noche con luces que se prenden~~ ·
  ~~glaciar que se parte~~ · ~~cataratas con arcoíris cuando hay sol~~ · ~~subte que pasa cada minuto~~.
- Cultura pop, memes y Argentina (dibujos propios, sin nombres): dragón sobre su tesoro · cabina de nave espacial ·
  ~~robot amigable~~ · zombis que avanzan con los pasos · mago con reloj de arena · ~~invasores de píxeles~~ · ~~mate que se ceba
  solo~~ · ~~cancha de fútbol con pelota que gira~~ · pareja de tango · ~~colectivo a la madrugada~~ · ~~fileteado porteño~~ · kiosco de
  noche · heladería con gustos según la temperatura.
- Sumadas: ajedrez con la hora en jugada · ~~acuario de medusas~~ · ~~mesa de pool con la hora en las bolas~~ · ~~bosque con ciervos según
  la estación~~ · tetera japonesa con vapor · ~~tablero de aeropuerto con vuelos~~ · casa de muñecas con un cuarto por hora.
- Hechas sin estar en la lista: ~~esmalte borravino sobre guilloché~~ · ~~acero de Damasco~~ · ~~globos aerostáticos~~ · ~~sopa de letras~~ · ~~ópalo negro~~ · ~~vitral~~ ·
  ~~plumas de pavo real~~ · ~~bronce con verdín~~.
- Nuevas: porcelana azul y blanca pintada a mano · ojo de tigre con su franja de luz que sigue la muñeca · tejido de crochet ·
  tormenta en una botella · feria con vuelta al mundo que gira con los minutos · tablero de ascensor antiguo.
- Locas: ~~huevo frito con la yema que baja con la batería~~ · heladera con imanes que forman la hora · ~~la hora escrita con fichas de dominó~~ · un ojo de pez que sigue la muñeca · plantas que crecen con los pasos ·
  ~~una torta con velitas que se apagan con la batería~~.

## Hechas

- 2026-12-24 · **Accesibilidad.** Los botones que son sólo un ícono ahora dicen su nombre al lector de pantalla (antes no
  decían nada), los filtros avisan cuál está elegido, los títulos sirven para saltar de sección, el nombre de cada cara no
  se lee dos veces y al aplicar se avisa cada paso. Todo lo que se toca ya medía 48 dp o más.
- 2026-12-24 · **Favoritas a la vista.** Un corazón al lado del nombre en la lista.
- 2026-12-23 · **Orden de Mis caras.** Botón arriba de la lista: más nuevas primero (por defecto) o por nombre. Queda guardado.
- 2026-12-23 · **Ajustes.** Dice cuántas caras trae la app.
- 2026-12-22 · **Marcar las nuevas.** El teléfono recuerda qué caras había y marca con "Nueva" las que llegaron con la
  última versión; filtro "Nuevas" primero en la fila. Si una versión no trae caras, siguen marcadas las anteriores.
- 2026-12-22 · **Favoritas.** Botón en la ficha y filtro "Favoritas" (aparece cuando hay alguna). Quedan en el teléfono.
- 2026-12-22 · **Achicar la app del teléfono.** `scripts/png.cjs` guarda las imágenes con paleta de 256 colores y tramado
  (sin instalar nada); lo usan el taller y los previews. La app pasó de unos 61 MB con 80 caras a 31 MB con 90. Si en alguna la diferencia se notaría, la deja como
  estaba.
- 2026-12-22 · **Buscador en Mis caras.** Filtra mientras escribís por nombre, estilo y descripción, sin importar tildes,
  y convive con los filtros por estilo.
- 2026-12-18 · Publicación automática desde la PC, app más fluida (botones, listas, transiciones), filtros por estilo
  y logo propio. Detalle en `docs/PROGRESO.md`.
