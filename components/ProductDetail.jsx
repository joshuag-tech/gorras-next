"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import CapArt from "./CapArt";
import { useCart } from "./CartProvider";
import { formatCOP } from "@/lib/format";
import { getCategory } from "@/lib/products";
import { track } from "@/lib/analytics";

export default function ProductDetail({ product }) {
  const { addItem } = useCart();
  const [color, setColor] = useState(product.colores[0]);
  const [size, setSize] = useState(product.tallas[0]);
  const [qty, setQty] = useState("1");
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  const norm = (v) => Math.max(1, Math.min(99, Math.trunc(Number(v)) || 1));
  const [added, setAdded] = useState(false);

  function handleAdd() {
    const n = norm(qty);
    setQty(String(n));
    addItem({ slug: product.slug, color: color.nombre, size, qty: n });
    track("producto_agregado", { slug: product.slug, categoria: product.categoria, color: color.nombre, talla: size, cantidad: n, precio: product.precio });
    setAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 4000);
  }

  return (
    <div className="detail">
      <div className="detail-art" style={{ background: `radial-gradient(circle at 50% 38%, ${color.hex}44, ${color.hex}14 72%)` }}>
        <CapArt category={product.categoria} color={color.hex} accent={color.acento} label={`${product.nombre} en ${color.nombre}`} />
      </div>
      <div className="detail-info">
        <p className="card-cat">{getCategory(product.categoria)?.name}</p>
        <h1>{product.nombre}</h1>
        <p className="price big">{formatCOP(product.precio)}</p>
        <p>{product.descripcion}</p>

        <fieldset className="field">
          <legend>Color: <strong>{color.nombre}</strong></legend>
          <div className="options">
            {product.colores.map((c) => (
              <label key={c.nombre} className="color-opt">
                <input type="radio" name="color" checked={c.nombre === color.nombre} onChange={() => setColor(c)} />
                <span className="swatch lg" style={{ background: c.hex }} />
                <span className="sr-only">{c.nombre}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="field">
          <legend>Talla</legend>
          <div className="options">
            {product.tallas.map((t) => (
              <label key={t} className="chip">
                <input type="radio" name="talla" checked={t === size} onChange={() => setSize(t)} />
                <span>{t}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="field">
          <label htmlFor="qty">Cantidad</label>
          <div className="qty">
            <button type="button" aria-label="Disminuir cantidad" onClick={() => setQty((q) => String(norm(q) - 1 < 1 ? 1 : norm(q) - 1))}>−</button>
            <input id="qty" type="number" min="1" max="99" value={qty} onChange={(e) => setQty(e.target.value)} onBlur={() => setQty(String(norm(qty)))} />
            <button type="button" aria-label="Aumentar cantidad" onClick={() => setQty((q) => String(Math.min(99, norm(q) + 1)))}>+</button>
          </div>
        </div>

        <button type="button" className="btn btn-primary btn-block" onClick={handleAdd}>Agregar al carrito</button>
        <p role="status" className="notice">
          {added && (<>Agregado al carrito. <Link href="/carrito">Ver carrito</Link></>)}
        </p>
      </div>
    </div>
  );
}
