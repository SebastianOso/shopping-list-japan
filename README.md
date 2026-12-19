# 日本 / LIST

Lista de compras para Japón. React + Vite + Tailwind.

## Correrla en tu compu

Necesitas Node 20 o más nuevo (https://nodejs.org).

```bash
npm install     # solo la primera vez
npm run dev     # abre http://localhost:5173
```

## Dónde se edita cada cosa

| Qué | Archivo |
| --- | --- |
| Artículos, precios, tallas, videos, orden de marcas japonesas | `src/data/lista.js` |
| Guía de marcas | `src/data/marcas.js` |
| Tiendas | `src/data/tiendas.js` |
| Fotos | `public/img/` (en los datos se ponen como `img/nombre.jpg`) |
| Tarjetas de la lista | `src/components/Lista.jsx` |
| Panel de detalle | `src/components/Detalle.jsx` |
| Panel de filtros | `src/components/Filtros.jsx` |
| Colores y tipografía | `src/index.css` (bloque `@theme`) |

Para poner un artículo en la sección de Japón, agrégale `japon: true`. El orden de las marcas en esa sección lo da `ORDEN_JAPON`.

## Publicarla en GitHub Pages

1. Crea un repo en GitHub y sube esta carpeta (sin `node_modules` ni `dist`, ya están en `.gitignore`).
2. En el repo: **Settings → Pages → Source: GitHub Actions**.
3. Cada push a `main` corre `.github/workflows/deploy.yml`, que hace el build y lo publica.
4. La página queda en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPO/`.

`vite.config.js` usa `base: './'`, así funciona con cualquier nombre de repo.
