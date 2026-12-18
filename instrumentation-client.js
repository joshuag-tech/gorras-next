import posthog from "posthog-js";

// Analitica PostHog (solo navegador). Si falta la clave, no hace nada.
// Las peticiones pasan por /ingest (rewrite en next.config.mjs) para evitar bloqueadores.
const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;

if (key) {
  posthog.init(key, {
    api_host: "/ingest",
    ui_host: "https://us.posthog.com",
    defaults: "2025-05-24", // incluye pageviews automáticos con el router de Next (history_change)
    person_profiles: "identified_only",
    // Privacidad: nada de datos personales. Los inputs se enmascaran siempre (aunque cambie el panel),
    // y los atributos (p. ej. el href de WhatsApp con nombre/dirección) no se capturan.
    mask_all_element_attributes: true,
    session_recording: { maskAllInputs: true },
    // El código de un solo uso de WorkOS (/callback?code=...) no debe quedar en las URLs.
    before_send: (event) => {
      const p = event?.properties;
      if (p && typeof p.$current_url === "string" && p.$current_url.includes("/callback")) {
        p.$current_url = p.$current_url.split("?")[0];
      }
      return event;
    },
  });
}
