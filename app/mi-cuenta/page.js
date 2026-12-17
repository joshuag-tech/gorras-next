import Link from "next/link";
import { withAuth, signOut } from "@workos-inc/authkit-nextjs";
import { redirect } from "next/navigation";
import { authConfigured, displayName } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Mi cuenta",
  robots: { index: false, follow: false },
};

export default async function MiCuenta() {
  if (!authConfigured()) redirect("/");
  const { user } = await withAuth({ ensureSignedIn: true });

  async function cerrarSesion() {
    "use server";
    await signOut();
  }

  return (
    <div className="container section">
      <h1>Hola, {user.firstName || displayName(user)}</h1>
      <div className="account-card">
        {user.profilePictureUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="avatar" src={user.profilePictureUrl} alt="" width="72" height="72" referrerPolicy="no-referrer" />
        )}
        <dl>
          <div><dt>Nombre</dt><dd>{displayName(user)}</dd></div>
          <div><dt>Correo</dt><dd>{user.email}</dd></div>
        </dl>
      </div>
      <div className="account-actions">
        <Link href="/tienda" className="btn btn-primary">Ir a la tienda</Link>
        <Link href="/carrito" className="btn btn-ghost">Ver carrito</Link>
        <form action={cerrarSesion} style={{ display: "inline" }}>
          <button type="submit" className="btn btn-ghost">Cerrar sesión</button>
        </form>
      </div>
    </div>
  );
}
