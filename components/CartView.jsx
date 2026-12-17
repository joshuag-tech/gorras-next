"use client";

import Link from "next/link";
import CapArt from "./CapArt";
import { useCart } from "./CartProvider";
import { formatCOP } from "@/lib/format";
import { SHIPPING } from "@/lib/config";

export default function CartView() {
  const { lines, ready, subtotal, shipping, total, setQty, removeItem } = useCart();

  if (!ready) return <p className="muted">Cargando carrito…</p>;
  if (!lines.length)
    return (
      <div className="empty">
        <p>Tu carrito está vacío.</p>
        <Link href="/tienda" className="btn btn-primary">Ver la tienda</Link>
      </div>
    );

  const missing = SHIPPING.freeFrom - subtotal;

  return (
    <div className="cart">
      <ul className="cart-list">
        {lines.map((l) => {
          const col = l.product.colores.find((c) => c.nombre === l.color) || l.product.colores[0];
          const hex = col.hex;
          return (
            <li key={l.key} className="cart-item">
              <div className="cart-art" style={{ background: `radial-gradient(circle at 50% 38%, ${hex}44, ${hex}14 72%)` }}>
                <CapArt category={l.product.categoria} color={hex} accent={col.acento} label={`${l.product.nombre} en ${l.color}`} />
              </div>
              <div className="cart-info">
                <Link href={`/producto/${l.slug}`}><strong>{l.product.nombre}</strong></Link>
                <span className="muted">{l.color} · Talla {l.size}</span>
                <span>{formatCOP(l.product.precio)} c/u</span>
                <div className="qty">
                  <button type="button" aria-label={`Disminuir cantidad de ${l.product.nombre}`} onClick={() => setQty(l.key, l.qty - 1)}>−</button>
                  <span aria-live="polite" className="qty-n">{l.qty}</span>
                  <button type="button" aria-label={`Aumentar cantidad de ${l.product.nombre}`} onClick={() => setQty(l.key, l.qty + 1)}>+</button>
                </div>
              </div>
              <div className="cart-side">
                <strong>{formatCOP(l.total)}</strong>
                <button type="button" className="link-btn" onClick={() => removeItem(l.key)} aria-label={`Eliminar ${l.product.nombre} del carrito`}>Eliminar</button>
              </div>
            </li>
          );
        })}
      </ul>
      <aside className="summary" aria-label="Resumen del pedido">
        <h2>Resumen</h2>
        <dl>
          <div><dt>Subtotal</dt><dd>{formatCOP(subtotal)}</dd></div>
          <div><dt>Envío</dt><dd>{shipping === 0 ? "Gratis" : formatCOP(shipping)}</dd></div>
          <div className="total"><dt>Total</dt><dd>{formatCOP(total)}</dd></div>
        </dl>
        {missing > 0 && <p className="muted">Te faltan {formatCOP(missing)} para envío gratis.</p>}
        <Link href="/checkout" className="btn btn-primary btn-block">Finalizar pedido</Link>
        <Link href="/tienda" className="btn btn-ghost btn-block">Seguir comprando</Link>
      </aside>
    </div>
  );
}
