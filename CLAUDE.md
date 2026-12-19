# Terwatch: cómo trabajar acá

- Quien usa esto no programa: explicaciones cortas, en castellano rioplatense (vos), sin jerga. Nunca usar "¿".
- Nada de datos personales ni de trabajo en el repo (ni en caras, textos, commits o notas).
- Un commit por paso. Anotar en `docs/PROGRESO.md` qué se hizo, qué quedó pendiente y lo descubierto.
- Nunca subir claves, tokens ni la clave de firma (`*.keystore`, `*.jks`). Preguntar antes de algo que no se pueda
  deshacer.

## Publicar es automático

La PC de casa corre `scripts/autopublicar.sh` cada 20 minutos: junta en `main` las ramas `claude/*` que lleven 45 minutos
sin commits y publica una versión nueva (llega sola al teléfono y al reloj) si:

- hay notas escritas en `docs/NOVEDADES.txt`, o
- hay 10 caras nuevas o más, o cambió la app (`phone`, `wear`, `marca`, `protocolo`, `actualizador`), o
- hay caras nuevas o retocadas esperando hace 2 días.

Entonces:

- Al empezar, traer lo publicado: `git fetch origin main && git merge --no-edit origin/main`.
- Commitear sólo cosas que compilan y están terminadas: a los 45 minutos de quietud la PC lo junta y puede publicarlo.
- Al terminar algo que tiene que llegar al teléfono, escribir en `docs/NOVEDADES.txt` de 3 a 6 líneas cortas para quien
  usa la app, sin palabras técnicas (las rechaza `publicar.sh`). Si ya hay notas, sumarse a ellas.
- Las caras se dibujan con el taller (`scripts/taller/`, ver `faces/README.md`) y se prueban con
  `scripts/compilar.sh --sin-firma`.

## Agente diario

Una tarea programada corre todos los días el agente de `docs/AGENTE.md`: 10 caras premium nuevas y una o dos mejoras
de `docs/mejoras.md`, en la rama `claude/agente-terwatch`. Si trabajás en la app, mirá esa lista y anotá ahí lo que
hagas o lo que se te ocurra.
