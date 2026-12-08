# Mantenimiento TI

App del teléfono del sistema de mantenimiento de equipos de la Municipalidad de Olanchito
(Departamento de Tecnología de la Información).

No guarda datos: abre el sistema de Apps Script a pantalla completa y le presta la cámara
para las fotos de registro y la lectura de etiquetas QR.

- `index.html`: marco del sistema, cámara, lector de QR, botón «atrás» y aviso sin conexión.
  La única línea que cambia si cambia la implementación es `URL_SISTEMA`.
- `manifest.webmanifest`: nombre, íconos y colores de la app.
- `service-worker.js`: guarda solo la portada. Al cambiar algo de la portada, suba `VERSION`.
- `iconos/`, `js/jsQR.min.js`: íconos y lector de QR.
