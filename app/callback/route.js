import { NextResponse } from "next/server";
import { authConfigured } from "@/lib/auth";

export async function GET(request) {
  if (!authConfigured()) return NextResponse.redirect(new URL("/", request.url));
  const { handleAuth } = await import("@workos-inc/authkit-nextjs");
  return handleAuth({ returnPathname: "/mi-cuenta" })(request);
}
