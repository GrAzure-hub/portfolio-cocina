# Portfolio de restaurante

Demo personalizable de un sitio para restaurante, creada con React, TypeScript y Vite. Muestra una carta, opciones de experiencia y un formulario de demostración; no representa un negocio real ni envía datos.

## Desarrollo

```bash
npm install
npm run dev
```

## Validación y compilación

```bash
npm run lint
npm run typecheck
npm run build
```

## Estructura

- `src/components/`: piezas reutilizables de la interfaz.
- `src/data/menu.ts`: contenido de ejemplo con tipos de TypeScript.
- `public/images/`: imágenes optimizadas usadas por la demo.
- `.github/workflows/deploy.yml`: compilación y publicación automática en GitHub Pages.

Los textos, imágenes, precios y canales de contacto se reemplazan por los datos acordados con cada cliente. La ruta base de Vite está configurada para `/portfolio-cocina/`.
