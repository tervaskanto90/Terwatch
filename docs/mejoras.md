# Mejoras de Terwatch

Lista de trabajo del agente diario (`docs/AGENTE.md`). Arriba, lo más importante. Cada ítem dice qué y por qué.

## Pendientes

1. **Achicar la app del teléfono.** Con 10 caras por día crece unos 6 MB diarios (hoy pesa unos 61 MB con 80
   caras), y cada versión se baja entera. Lo que más pesa: los previews (`preview.png`, unos 20 MB entre todos) y las
   imágenes de las caras (unos 51 MB en PNG). Probar, en el taller y en `previews.cjs`, guardar los PNG con paleta
   cuando no se note la diferencia (fontTools no sirve; Pillow `quantize` o `pngquant` por pip/npm) y ver en la hoja
   de muestra que no aparezcan escalones en los degradés. Medir el APK del teléfono antes y después. Si sólo cambia la
   compresión y la cara se ve igual, no hace falta subir su `version`.
2. **Buscador en Mis caras.** Con cientos de caras, los filtros por estilo no alcanzan: un campo arriba que filtre por
   nombre y descripción mientras escribís, que conviva con los filtros por estilo.
3. **Marcar las nuevas.** Una etiqueta "Nueva" en las caras que llegaron con la última versión y un filtro "Nuevas"
   primero en la fila de filtros, para encontrar las 10 del día sin buscar.
4. **Favoritas.** Un corazón en la ficha que la guarde en el teléfono, y un filtro "Favoritas".
5. **Orden.** Elegir el orden de Mis caras: más nuevas primero (por defecto) o por nombre.
6. **Accesibilidad.** Que todo lo que se toca diga qué es para el lector de pantalla y tenga al menos 48 dp de lado.
7. **Ajustes.** Mostrar la versión instalada de la app y cuántas caras trae.

## Para decidir (Octavio)

- **Bajar las caras del servidor en vez de llevarlas adentro de la app.** La app pesaría unos pocos MB y cada cara se
  bajaría al aplicarla. Es el arreglo de fondo para el peso, pero cambia `publicar.sh`, el servidor y el
  actualizador (zona protegida).
- **Complicaciones** (que una cara muestre datos que elijas, como pasos o el próximo evento): hoy ninguna tiene.

## Ideas de caras

Para no repetir. Tachar (`~~así~~`) al usarlas y sumar las nuevas.

- Clásicas y deportivas: esmalte crema con números de reloj de bolsillo · guilloché de pirámides azul · aventurina con
  estrellas · lapislázuli · esfera salmón de los años 40 · calendario perpetuo con cuatro subesferas · hora mundial
  con anillo de ciudades que gira · reloj de campaña militar · carbono forjado · titanio cepillado con tubos de tritio
  · esfera de madera · papel japonés · reserva de marcha con fase lunar · reloj de bolsillo con tapa abierta.
- Animadas: aurora austral · faro en la tormenta · reloj de arena que cae en un minuto · mareas · pájaros que migran
  según la hora · fogón en la Patagonia · lluvia en la ventana de un tren · ciudad de noche con luces que se prenden ·
  glaciar que se parte · cataratas con arcoíris cuando hay sol · subte que pasa cada minuto.
- Cultura pop, memes y Argentina (dibujos propios, sin nombres): dragón sobre su tesoro · cabina de nave espacial ·
  robot amigable · zombis que avanzan con los pasos · mago con reloj de arena · invasores de píxeles · mate que se ceba
  solo · cancha de fútbol con pelota que gira · pareja de tango · colectivo a la madrugada.
- Locas: la hora escrita con fichas de dominó · un ojo de pez que sigue la muñeca · plantas que crecen con los pasos ·
  una torta con velitas que se apagan con la batería.

## Hechas

- 2026-12-18 · Publicación automática desde la PC, app más fluida (botones, listas, transiciones), filtros por estilo
  y logo propio. Detalle en `docs/PROGRESO.md`.
