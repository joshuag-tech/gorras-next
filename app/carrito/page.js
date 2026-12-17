import CartView from "@/components/CartView";

export const metadata = { title: "Carrito", description: "Revisa tus gorras, cantidades y el total de tu pedido." };

export default function Carrito() {
  return (
    <div className="container section">
      <h1>Carrito</h1>
      <CartView />
    </div>
  );
}
