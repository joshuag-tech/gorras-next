"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useCart } from "./CartProvider";
import { formatCOP } from "@/lib/format";
import { BRAND } from "@/lib/config";
import { crearPedido } from "@/app/checkout/actions";
import { track } from "@/lib/analytics";

const empty = { nombre: "", telefono: "", ciudad: "", direccion: "", notas: "" };

function validate(v) {
  const e = {};
  if (v.nombre.trim().length < 3) e.nombre = "Escribe tu nombre completo.";
  if (!/^\+?\d{10,13}$/.test(v.telefono.replace(/[\s\-().]/g, ""))) e.telefono = "Ingresa un teléfono válido (de 10 a 13 dígitos).";
  if (v.ciudad.trim().length < 2) e.ciudad = "Indica tu ciudad.";
  if (v.direccion.trim().length < 6) e.direccion = "Escribe una dirección completa.";
  return e;
}

export default function CheckoutForm({ initialName = "", loggedIn = false, ordersEnabled = false }) {
  const { lines, ready, subtotal, shipping, total, clear } = useCart();
  const [values, setValues] = useState({ ...empty, nombre: initialName });
  const [errors, setErrors] = useState({});
  const [url, setUrl] = useState(null);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState("");
  const busy = useRef(false);
  const iniciado = useRef(false);

  // checkout_iniciado: una vez por montaje, cuando ya hay productos.
  useEffect(() => {
    if (!ready || !lines.length || iniciado.current) return;
    iniciado.current = true;
    track("checkout_iniciado", { items: lines.reduce((s, l) => s + l.qty, 0), subtotal });
  }, [ready, lines, subtotal]);

  const onChange = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(Object.keys(errs)[0])?.focus();
      return;
    }
    if (busy.current) return;
    busy.current = true;
    // Abrir la ventana ANTES de cualquier await (Safari bloquea window.open tras await).
    let w = null;
    try {
      w = window.open("", "_blank");
      if (w) w.opener = null;
    } catch {
      w = null;
    }
    try {
      let orderRef = "";
      let aviso = "";
      let guardado = false;
      let motivo;
      if (ordersEnabled) {
        setSaving(true);
        const generico = "No pudimos guardar tu pedido en tu cuenta, pero puedes enviarlo por WhatsApp.";
        try {
          const r = await crearPedido({
            ...values,
            items: lines.map((l) => ({ slug: l.slug, color: l.color, size: l.size, qty: l.qty })),
          });
          guardado = Boolean(r?.ok);
          if (!r?.ok) motivo = r?.motivo || "error";
          if (r?.ok) orderRef = r.id.slice(0, 8).toUpperCase();
          else if (r?.motivo === "sesion") aviso = "Tu sesión expiró; vuelve a iniciar sesión para guardar el pedido. Aun así puedes enviarlo por WhatsApp.";
          else if (r?.motivo === "limite") aviso = "Hiciste varios pedidos seguidos; espera un minuto para guardar otro. Aun así puedes enviarlo por WhatsApp.";
          else aviso = generico;
        } catch {
          aviso = generico;
          motivo = "error";
        }
        setSaving(false);
      }
      setNotice(aviso);
      track("pedido_enviado", {
        guardado,
        ...(guardado ? {} : { motivo: ordersEnabled ? motivo : "desactivado" }),
        total,
        items: lines.reduce((s, l) => s + l.qty, 0),
        con_sesion: loggedIn,
      });
      const items = lines
        .map((l) => `• ${l.qty} x ${l.product.nombre} (${l.color}, ${l.size}) - ${formatCOP(l.total)}`)
        .join("\n");
      const msg =
        `Hola ${BRAND.name}, quiero hacer este pedido${orderRef ? ` (N.º ${orderRef})` : ""}:\n\n${items}\n\n` +
        `Subtotal: ${formatCOP(subtotal)}\nEnvío: ${shipping === 0 ? "Gratis" : formatCOP(shipping)}\nTotal: ${formatCOP(total)}\n` +
        `Pago: contraentrega\n\nDatos de envío:\nNombre: ${values.nombre.trim()}\nTeléfono: ${values.telefono.trim()}\n` +
        `Ciudad: ${values.ciudad.trim()}\nDirección: ${values.direccion.trim()}` +
        (values.notas.trim() ? `\nNotas: ${values.notas.trim()}` : "");
      const link = `https://wa.me/${BRAND.whatsapp}?text=${encodeURIComponent(msg)}`;
      setUrl(link);
      if (w) w.location.href = link;
    } finally {
      busy.current = false;
      setSaving(false);
    }
  }

  if (!ready) return <p className="muted">Cargando…</p>;

  if (url)
    return (
      <div className="empty">
        <h2>¡Pedido listo para enviar!</h2>
        {notice && <p className="error">{notice}</p>}
        <p>Se abrió WhatsApp con tu pedido. Si no se abrió, usa el botón. Confirmaremos contigo el envío y el pago contraentrega.</p>
        <a className="btn btn-primary ph-no-capture" href={url} target="_blank" rel="noopener noreferrer">Abrir WhatsApp</a>
        <button type="button" className="btn btn-ghost" onClick={() => { clear(); setUrl(null); setValues(empty); }}>Vaciar carrito y terminar</button>
      </div>
    );

  if (!lines.length)
    return (
      <div className="empty">
        <p>No tienes productos en el carrito.</p>
        <Link href="/tienda" className="btn btn-primary">Ir a la tienda</Link>
      </div>
    );

  const field = (name, label, props = {}) => (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input
        id={name} name={name} value={values[name]} onChange={onChange}
        aria-invalid={errors[name] ? "true" : undefined}
        aria-describedby={errors[name] ? `${name}-err` : undefined}
        {...props}
      />
      {errors[name] && <p id={`${name}-err`} className="error">{errors[name]}</p>}
    </div>
  );

  return (
    <div className="cart">
      <form onSubmit={onSubmit} noValidate className="form">
        {field("nombre", "Nombre completo", { autoComplete: "name" })}
        {field("telefono", "Teléfono / WhatsApp", { type: "tel", autoComplete: "tel", inputMode: "tel" })}
        {field("ciudad", "Ciudad", { autoComplete: "address-level2" })}
        {field("direccion", "Dirección de entrega", { autoComplete: "street-address" })}
        <div className="field">
          <label htmlFor="notas">Notas (opcional)</label>
          <textarea id="notas" name="notas" rows="3" value={values.notas} onChange={onChange} />
        </div>
        <button type="submit" className="btn btn-primary btn-block" disabled={saving}>{saving ? "Guardando…" : "Enviar pedido por WhatsApp"}</button>
        {!loggedIn && ordersEnabled && <p className="muted"><a href="/iniciar-sesion">Inicia sesión</a> si quieres ver tus pedidos en “Mi cuenta”.</p>}
        <p className="muted">No se hace ningún cobro en línea: pagas contraentrega.</p>
      </form>
      <aside className="summary" aria-label="Resumen del pedido">
        <h2>Tu pedido</h2>
        <ul className="mini">
          {lines.map((l) => (
            <li key={l.key}><span>{l.qty} x {l.product.nombre} <small className="muted">({l.color}, {l.size})</small></span><span>{formatCOP(l.total)}</span></li>
          ))}
        </ul>
        <dl>
          <div><dt>Subtotal</dt><dd>{formatCOP(subtotal)}</dd></div>
          <div><dt>Envío</dt><dd>{shipping === 0 ? "Gratis" : formatCOP(shipping)}</dd></div>
          <div className="total"><dt>Total</dt><dd>{formatCOP(total)}</dd></div>
        </dl>
      </aside>
    </div>
  );
}
