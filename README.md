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
- **Marca, WhatsApp, ciudad, Instagram, envío:** `lib/config.js` (el número va con indicativo, sin `+`).
- **Productos y categorías:** `lib/products.js` (slug, nombre, categoría, precio en COP, colores, tallas, destacado).
- **Dibujo de las gorras:** `components/CapArt.jsx` (SVG propio por categoría; no hay imágenes).
- **Estilos:** `app/globals.css`.

## Notas
- El carrito se guarda en `localStorage` del navegador.
- Envío: gratis desde 150.000 COP, si no 12.000 COP.

## Cuentas (WorkOS)

La tienda usa [WorkOS AuthKit](https://workos.com/docs/authkit) para que los clientes inicien sesión (correo/contraseña y Google). Todas las páginas son públicas; solo `/mi-cuenta` exige sesión. Si no hay claves configuradas, la tienda funciona normal y el botón "Iniciar sesión" no aparece.

1. Crea una cuenta en https://dashboard.workos.com y entra a tu entorno (Staging para pruebas).
2. **Client ID**: en el Dashboard, sección *Quick start* o *API Keys*, copia el `client_...` -> `WORKOS_CLIENT_ID`.
3. **API Key**: en *API Keys*, copia la `sk_...` -> `WORKOS_API_KEY` (opcional si solo inicias sesión).
4. **Redirects** (Dashboard > Redirects): registra estas *Redirect URIs*:
   - `http://localhost:3010/callback`
   - `https://gorras-next.vercel.app/callback`

   Configura también el *Sign-out redirect* (p. ej. `https://gorras-next.vercel.app`) y el *Initiate login URI* `https://gorras-next.vercel.app/iniciar-sesion`.
5. **Google**: Dashboard > Authentication > Social/OAuth providers > activa Google (en Staging funciona con credenciales de demo de WorkOS).
6. Local: copia `.env.example` a `.env.local` y pega los valores (`WORKOS_COOKIE_PASSWORD` mínimo 32 caracteres).
7. Producción: en Vercel, *Settings -> Environment Variables*, agrega `WORKOS_API_KEY`, `WORKOS_CLIENT_ID`, `WORKOS_COOKIE_PASSWORD` y `NEXT_PUBLIC_WORKOS_REDIRECT_URI` (`https://gorras-next.vercel.app/callback`) y haz un nuevo deploy.

Nota técnica: como el encabezado muestra la sesión, las páginas se renderizan dinámicamente cuando las cuentas están activas.
