import { redirect } from "next/navigation";
import { authConfigured } from "@/lib/auth";

// Inicia el flujo de AuthKit (getSignInUrl crea una cookie PKCE, por eso va en un Route Handler).
export async function GET() {
  if (!authConfigured()) redirect("/");
  const { getSignInUrl } = await import("@workos-inc/authkit-nextjs");
  redirect(await getSignInUrl());
}
