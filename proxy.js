import { NextResponse } from "next/server";
import { authConfigured } from "@/lib/auth";

// Next 16: el archivo se llama proxy.js. El SDK exporta authkitProxy().
// Si faltan las claves de WorkOS, deja pasar todo (la tienda sigue publica).
// Solo /mi-cuenta exige sesion, y eso lo hace la propia pagina (withAuth ensureSignedIn).
let handler;

export default async function proxy(request, event) {
  if (!authConfigured()) return NextResponse.next();
  if (!handler) {
    const { authkitProxy } = await import("@workos-inc/authkit-nextjs");
    handler = authkitProxy();
  }
  return handler(request, event);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)"],
};
