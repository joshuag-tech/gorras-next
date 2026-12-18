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

## Pedidos (Supabase)

Si Supabase está configurado, los pedidos de usuarios con sesión se guardan a su nombre y aparecen en **/mi-cuenta > Mis pedidos** (con opción de cancelar los pendientes). Sin Supabase o sin sesión, el checkout sigue funcionando solo por WhatsApp.

1. Crea un proyecto en https://supabase.com/dashboard.
2. En *SQL Editor*, pega y ejecuta `supabase/migrations/0001_pedidos.sql` (crea la tabla `pedidos` con RLS activado y sin políticas: solo el servidor accede).
3. En *Project Settings > API* copia el **Project URL** -> `SUPABASE_URL`, y en *API Keys* la **Secret key** (`sb_secret_...`) -> `SUPABASE_SECRET_KEY`. No uses prefijo `NEXT_PUBLIC_`.
4. Local: ponlas en `.env.local`. Producción: en Vercel, *Settings -> Environment Variables*, agrega ambas y haz un nuevo deploy.

Los precios y totales se recalculan en el servidor a partir de `lib/products.js` y `lib/config.js`; el cliente solo envía slug, color, talla y cantidad.

## Métricas (PostHog)

La tienda usa PostHog para analítica de producto. Es opcional: si `NEXT_PUBLIC_POSTHOG_KEY` está vacía, no se carga nada y el sitio funciona igual.

- Variables: `NEXT_PUBLIC_POSTHOG_KEY` (clave pública del proyecto, `phc_...`) y `NEXT_PUBLIC_POSTHOG_HOST` (`https://us.i.posthog.com`). En Vercel, agrégalas y vuelve a desplegar.
- Se inicia en `instrumentation-client.js`; los eventos pasan por `/ingest` (proxy en `next.config.mjs`) para evitar bloqueadores.
- Eventos propios (sin datos personales): `producto_agregado`, `checkout_iniciado` y `pedido_enviado`. Además hay pageviews automáticos.
- Usuarios con sesión: se identifican solo con el id de WorkOS (nunca correo ni nombre) y se reinicia la identidad al cerrar sesión.
