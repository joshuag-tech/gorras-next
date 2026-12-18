import "server-only"; // Este modulo usa la secret key: nunca debe llegar al navegador.
import { createClient } from "@supabase/supabase-js";

export function supabaseConfigured() {
  return Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SECRET_KEY);
}

let client;
// Cliente con la secret key (sb_secret_...). Devuelve null si falta configuracion.
export function getSupabaseAdmin() {
  if (!supabaseConfigured()) return null;
  client ??= createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SECRET_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return client;
}
