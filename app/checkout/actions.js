"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth";
import { getSupabaseAdmin } from "@/lib/supabase";
import { getProduct } from "@/lib/products";
import { SHIPPING } from "@/lib/config";

const MAX_LINES = 50;
const str = (v, max) => (typeof v === "string" ? v.trim().slice(0, max + 1) : "");

// Misma logica que sanitize() del carrito, pero estricta: si algo es invalido, se rechaza.
function buildItems(raw) {
  if (!Array.isArray(raw) || raw.length === 0 || raw.length > MAX_LINES) return null;
  const map = new Map();
  for (const i of raw) {
    if (!i || typeof i.slug !== "string" || typeof i.color !== "string" || typeof i.size !== "string") return null;
    const p = getProduct(i.slug);
    if (!p || !p.colores.some((c) => c.nombre === i.color) || !p.tallas.includes(i.size)) return null;
    const qty = Number(i.qty);
    if (!Number.isInteger(qty) || qty < 1 || qty > 99) return null;
    const k = `${i.slug}|${i.color}|${i.size}`;
    const prev = map.get(k);
    const total = Math.min(99, (prev?.qty ?? 0) + qty);
    map.set(k, { slug: p.slug, nombre: p.nombre, color: i.color, size: i.size, qty: total, precio: p.precio });
  }
  return [...map.values()];
}

export async function crearPedido(datos) {
  const r = await crearPedidoInterno(datos);
  // Sin datos personales: solo el motivo, para poder diagnosticar en los logs de Vercel.
  if (!r.ok) console.warn("crearPedido: no guardado, motivo =", r.motivo);
  return r;
}

async function crearPedidoInterno(datos) {
  try {
    // Sin sesion tambien se guarda (pedido de invitado, user_id vacio).
    const user = await getCurrentUser();
    const db = getSupabaseAdmin();
    if (!db) return { ok: false, motivo: "no-configurado" };

    const nombre = str(datos?.nombre, 100);
    const telefono = str(datos?.telefono, 20);
    const ciudad = str(datos?.ciudad, 80);
    const direccion = str(datos?.direccion, 200);
    const notas = str(datos?.notas, 500);
    if (
      nombre.length < 3 || nombre.length > 100 ||
      !/^\+?\d{10,13}$/.test(telefono.replace(/[\s\-().]/g, "")) || telefono.length > 20 ||
      ciudad.length < 2 || ciudad.length > 80 ||
      direccion.length < 6 || direccion.length > 200 ||
      notas.length > 500
    )
      return { ok: false, motivo: "datos" };

    const items = buildItems(datos?.items);
    if (!items) return { ok: false, motivo: "carrito" };

    const subtotal = items.reduce((s, l) => s + l.precio * l.qty, 0);
    const envio = subtotal >= SHIPPING.freeFrom ? 0 : SHIPPING.cost;

    // Limites anti-spam: por usuario (o por telefono si es invitado) y un tope global de invitados.
    const desde = new Date(Date.now() - 60_000).toISOString();
    const recientes = () => db.from("pedidos").select("id", { count: "exact", head: true }).gte("created_at", desde);
    const { count, error: errCount } = await (user
      ? recientes().eq("user_id", user.id)
      : recientes().eq("telefono", telefono));
    if (errCount) throw new Error(errCount.message);
    if ((count ?? 0) >= 3) return { ok: false, motivo: "limite" };
    if (!user) {
      const { count: invitados } = await recientes().is("user_id", null);
      if ((invitados ?? 0) >= 20) return { ok: false, motivo: "limite" };
    }

    const { data, error } = await db
      .from("pedidos")
      .insert({
        user_id: user?.id ?? null,
        user_email: user?.email ?? null,
        nombre, telefono, ciudad, direccion,
        notas: notas || null,
        items,
        subtotal, envio, total: subtotal + envio,
      })
      .select("id")
      .single();
    if (error) {
      console.error("Supabase: no se pudo guardar el pedido", error.message);
      return { ok: false, motivo: "error" };
    }
    revalidatePath("/mi-cuenta");
    return { ok: true, id: data.id };
  } catch (e) {
    console.error("crearPedido falló", e);
    return { ok: false, motivo: "error" };
  }
}
