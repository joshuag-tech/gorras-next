"use client";

import posthog from "posthog-js";

// Helper mínimo: no hace nada si PostHog no está inicializado (sin clave).
// Nunca enviar nombres, correos, teléfonos, direcciones ni notas.
export function track(evento, props = {}) {
  try {
    if (posthog.__loaded) posthog.capture(evento, props);
  } catch {
    /* la analítica nunca debe romper la tienda */
  }
}

const FLAG = "ph_identificado";

// Identifica solo con el id de WorkOS; al cerrar sesión (userId null) reinicia la identidad.
export function syncIdentity(userId) {
  try {
    if (!posthog.__loaded) return;
    if (userId) {
      posthog.identify(userId);
      window.localStorage.setItem(FLAG, "1");
    } else if (window.localStorage.getItem(FLAG)) {
      posthog.reset();
      window.localStorage.removeItem(FLAG);
    }
  } catch {
    /* ignorar */
  }
}
