# Firma de Terwatch

Claves con las que se firman **todas** las versiones (creadas el 2026-12-16 con `scripts/crear-firma.sh`). Viven
sólo en la PC (`~/.config/terwatch/firma`, permisos 600). **Nunca** se suben a ningún repo.

- **App** (teléfono y reloj): alias `terwatch-app` · RSA 4096 · válida 30 años · `CN=Terwatch, O=Casa, C=AR`

  Huella SHA-256: `B2:F2:AE:16:70:AB:8F:25:D2:19:EF:41:9D:0E:8F:DD:83:CA:9A:1E:80:97:A5:02:32:5D:12:6F:C9:A2:B8:D5`

- **Caras**: alias `terwatch-caras` · RSA 4096 · válida 30 años · `CN=Terwatch caras, O=Casa, C=AR`

  Huella SHA-256: `6E:92:42:E7:82:FD:E3:C9:86:A7:3F:90:8B:11:1B:45:9E:85:81:FC:84:3E:A1:78:E1:5E:50:93:3A:C3:CF:5C`

`scripts/publicar.sh` no publica nada que no tenga la huella de la app. Android sólo acepta actualizaciones firmadas
con la misma clave: si se pierde, hay que desinstalar y volver a instalar a mano en el teléfono y en el reloj.

Respaldo: `scripts/respaldar-firma.sh` (archivo cifrado para el pendrive + frase para el gestor de contraseñas).
