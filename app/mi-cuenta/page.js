import Link from "next/link";
import { withAuth, signOut } from "@workos-inc/authkit-nextjs";
import { redirect } from "next/navigation";
import { authConfigured, displayName } from "@/lib/auth";
import { getSupabaseAdmin } from "@/lib/supabase";
import { formatCOP } from "@/lib/format";
import { cancelarPedido } from "./actions";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Mi cuenta",
  robots: { index: false, follow: false },
};

async function cargarPedidos(userId) {
  const db = getSupabaseAdmin();
  if (!db) return { enabled: false, pedidos: [] };
  const { data, error } = await db
    .from("pedidos")
    .select("id, items, total, estado, created_at")
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(50);
  if (error) console.error("Supabase: no se pudieron leer los pedidos", error.message);
  return { enabled: true, pedidos: data ?? [], error: Boolean(error) };
}

const fecha = new Intl.DateTimeFormat("es-CO", { dateStyle: "medium", timeStyle: "short", timeZone: "America/Bogota" });

export default async function MiCuenta() {
  if (!authConfigured()) redirect("/");
  const { user } = await withAuth({ ensureSignedIn: true });

  const { enabled, pedidos, error: pedidosError } = await cargarPedidos(user.id);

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
          <div><dt>Correo</dt><dd className="ph-no-capture">{user.email}</dd></div>
        </dl>
      </div>
      <div className="account-actions">
        <Link href="/tienda" className="btn btn-primary">Ir a la tienda</Link>
        <Link href="/carrito" className="btn btn-ghost">Ver carrito</Link>
        <form action={cerrarSesion} style={{ display: "inline" }}>
          <button type="submit" className="btn btn-ghost">Cerrar sesión</button>
        </form>
      </div>
      {enabled && (
        <section className="orders" aria-labelledby="pedidos-titulo">
          <h2 id="pedidos-titulo">Mis pedidos</h2>
          {pedidosError ? (
            <p className="muted">No pudimos cargar tus pedidos ahora. Intenta de nuevo en un momento.</p>
          ) : pedidos.length === 0 ? (
            <div className="empty">
              <p>Aún no tienes pedidos guardados.</p>
              <Link href="/tienda" className="btn btn-primary">Ver la tienda</Link>
            </div>
          ) : (
            <ul className="order-list">
              {pedidos.map((p) => (
                <li key={p.id} className="order">
                  <div className="order-head">
                    <strong>Pedido #{p.id.slice(0, 8).toUpperCase()}</strong>
                    <span className={`badge badge-${p.estado}`}>{p.estado === "cancelado" ? "Cancelado" : "Pendiente"}</span>
                  </div>
                  <p className="muted">{fecha.format(new Date(p.created_at))}</p>
                  <ul className="mini">
                    {(Array.isArray(p.items) ? p.items : []).map((i, n) => (
                      <li key={n}><span>{i.qty} x {i.nombre} <small className="muted">({i.color}, {i.size})</small></span></li>
                    ))}
                  </ul>
                  <p><strong>Total: {formatCOP(p.total)}</strong></p>
                  {p.estado === "pendiente" && (
                    <form action={cancelarPedido.bind(null, p.id)}>
                      <button type="submit" className="btn btn-ghost btn-sm">Cancelar</button>
                    </form>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}
