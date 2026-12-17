# Cumbre Caps – tienda de gorras

Tienda web con Next.js 16 (App Router), React 19 y JavaScript. Sin backend ni pagos: el pedido se envía por WhatsApp.

## Cómo correrlo
```bash
cd gorras-next
npm install
npm run dev     # http://localhost:3010
npm run build && npm start   # producción
```

## Qué cambiar
- **Marca, WhatsApp, ciudad, Instagram, envío:** `lib/config.js` (el número va con indicativo, sin `+`; ahora es el placeholder `573000000000`).
- **Productos y categorías:** `lib/products.js` (slug, nombre, categoría, precio en COP, colores, tallas, destacado).
- **Dibujo de las gorras:** `components/CapArt.jsx` (SVG propio por categoría; no hay imágenes).
- **Estilos:** `app/globals.css`.

## Notas
- El carrito se guarda en `localStorage` del navegador.
- Envío: gratis desde 150.000 COP, si no 12.000 COP.
