# Changelog

## [0.2.0] - 2026-12-07

### Añadido

- Pruebas unitarias con Vitest y pruebas E2E con Playwright.
- Error boundaries independientes para vistas y formularios, con opción para reintentar.
- Diálogo de citas con Radix Dialog, trampa de foco y restauración del foco al cerrar.

### Mejorado

- Carga diferida de vistas para reducir el JavaScript inicial a menos de 200 kB gzip.
- Constantes compartidas para duración por defecto, paginación y columnas del calendario.
- CI fijado en Ubuntu 24.04 para evitar fallos al instalar Chromium en `ubuntu-latest`.
