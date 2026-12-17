import { unstable_rethrow } from "next/navigation";

// Utilidades de autenticacion (WorkOS AuthKit).
// La tienda funciona sin claves: si faltan las variables, las cuentas se desactivan.
export function authConfigured() {
  return Boolean(
    process.env.WORKOS_CLIENT_ID &&
      process.env.WORKOS_COOKIE_PASSWORD &&
      process.env.WORKOS_COOKIE_PASSWORD.length >= 32 &&
      process.env.NEXT_PUBLIC_WORKOS_REDIRECT_URI,
  );
}

// Devuelve el usuario actual o null (sin lanzar nunca).
export async function getCurrentUser() {
  if (!authConfigured()) return null;
  try {
    const { withAuth } = await import("@workos-inc/authkit-nextjs");
    const { user } = await withAuth();
    return user ?? null;
  } catch (e) {
    unstable_rethrow(e); // deja pasar los errores internos de Next (render dinámico, redirect)
    console.error("WorkOS: no se pudo leer la sesión", e);
    return null;
  }
}

export function displayName(user) {
  const full = [user?.firstName, user?.lastName].filter(Boolean).join(" ");
  return full || user?.email || "Mi cuenta";
}
