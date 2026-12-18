"use client";

import { useEffect } from "react";
import { syncIdentity } from "@/lib/analytics";

// Recibe solo el id de WorkOS desde el servidor (nunca correo ni nombre).
export default function PostHogIdentify({ userId = null }) {
  useEffect(() => {
    syncIdentity(userId);
  }, [userId]);
  return null;
}
