import Link from "next/link";
import { authConfigured, getCurrentUser, displayName } from "@/lib/auth";

async function cerrarSesion() {
  "use server";
  const { signOut } = await import("@workos-inc/authkit-nextjs");
  await signOut();
}

// Componente servidor: se pasa al Header (cliente) como prop.
export default async function AuthButtons() {
  if (!authConfigured()) return null;
  const user = await getCurrentUser();

  if (!user) {
    return (
      <div className="auth">
        {/* <a> normal: la navegacion (no el prefetch) inicia el flujo de sesion */}
        <a href="/iniciar-sesion" className="btn btn-ghost btn-sm">Iniciar sesión</a>
      </div>
    );
  }

  return (
    <div className="auth">
      <Link href="/mi-cuenta" className="auth-user ph-no-capture">{displayName(user)}</Link>
      <form action={cerrarSesion}>
        <button type="submit" className="btn btn-ghost btn-sm">Cerrar sesión</button>
      </form>
    </div>
  );
}
