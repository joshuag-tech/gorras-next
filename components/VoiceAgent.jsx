import Script from "next/script";

// Agente de voz de ElevenLabs (widget oficial). Solo usa el id PÚBLICO del agente;
// la API key de ElevenLabs nunca va en este proyecto. Si falta el id, no se muestra nada.
const agentId = process.env.NEXT_PUBLIC_ELEVENLABS_AGENT_ID;

export default function VoiceAgent() {
  if (!agentId) return null;
  return (
    <>
      <elevenlabs-convai agent-id={agentId} override-language="es" class="ph-no-capture"></elevenlabs-convai>
      <Script src="https://unpkg.com/@elevenlabs/convai-widget-embed" strategy="afterInteractive" />
    </>
  );
}
