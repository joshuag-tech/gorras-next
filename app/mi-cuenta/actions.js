"use server";

import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth";
import { getSupabaseAdmin } from "@/lib/supabase";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function cancelarPedido(id) {
  if (typeof id !== "string" || !UUID.test(id)) return;
  const user = await getCurrentUser();
  const db = getSupabaseAdmin();
  if (!user || !db) return;
  const { error } = await db
    .from("pedidos")
    .update({ estado: "cancelado" })
    .eq("id", id)
    .eq("user_id", user.id)
    .eq("estado", "pendiente");
  if (error) console.error("Supabase: no se pudo cancelar", error.message);
  revalidatePath("/mi-cuenta");
}
