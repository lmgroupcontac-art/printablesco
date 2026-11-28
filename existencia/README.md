# Existencia Rayovac en puntos de venta (carpeta `existencia/`)

Página web (GitHub Pages) para que las promotoras carguen la existencia de productos Rayovac por PDV.

## Configurar el envío a Google Sheets
1. Creá una planilla de Google nueva.
2. Extensiones → Apps Script → pegá el contenido de `apps-script/Code.gs`.
3. Implementar → Nueva implementación → Aplicación web → "Ejecutar como: yo" y "Acceso: cualquier persona" → copiá la URL.
4. Pegala en `config.js` (`ENDPOINT`) y guardá el cambio en GitHub.

Sin `ENDPOINT`, la página descarga el reporte como CSV.

## Cambiar productos o PDVs
Editá `data.js`.
