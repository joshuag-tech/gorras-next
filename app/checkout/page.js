import CheckoutForm from "@/components/CheckoutForm";

export const metadata = { title: "Finalizar pedido", description: "Completa tus datos y envía tu pedido por WhatsApp. Pago contraentrega." };

export default function Checkout() {
  return (
    <div className="container section">
      <h1>Finalizar pedido</h1>
      <CheckoutForm />
    </div>
  );
}
