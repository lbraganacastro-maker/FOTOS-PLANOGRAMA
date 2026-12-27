# Fotos para planograma · Category Disruptive

App para capturar medidas y fotografías de producto (frontal, posterior, lateral y superior) según GS1 México,
con recorte automático y guardado en Google Sheets / Drive.

Publicada con GitHub Pages para que funcionen la **cámara en vivo**, el **escáner de código de barras** y la
**cámara guiada** (distancia con la tarjeta de referencia y nivel de inclinación).

- `index.html`: la app.
- `sw.js`: permite abrirla sin señal.
- El backend es el Code.gs de Google Apps Script (función `doPost`), con su clave en `CONFIG.CLAVE`.
