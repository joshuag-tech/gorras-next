import CheckoutForm from "@/components/CheckoutForm";
import { getCurrentUser } from "@/lib/auth";
import { supabaseConfigured } from "@/lib/supabase";

export const metadata = { title: "Finalizar pedido", description: "Completa tus datos y envía tu pedido por WhatsApp. Pago contraentrega." };

export default async function Checkout() {
  const user = await getCurrentUser();
  const nombre = user ? [user.firstName, user.lastName].filter(Boolean).join(" ") : "";
  return (
    <div className="container section">
      <h1>Finalizar pedido</h1>
      <CheckoutForm initialName={nombre} loggedIn={Boolean(user)} ordersEnabled={supabaseConfigured()} />
    </div>
  );
}
