"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BRAND } from "@/lib/config";
import { useCart } from "./CartProvider";

const links = [
  { href: "/", label: "Inicio" },
  { href: "/tienda", label: "Tienda" },
  { href: "/carrito", label: "Carrito" },
];

export default function Header({ auth = null }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { count, ready } = useCart();

  const burgerRef = useRef(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        burgerRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="header">
      <div className="container header-inner">
        <Link href="/" className="logo" aria-label={`${BRAND.name}, ir al inicio`}>
          <span className="logo-mark" aria-hidden="true">▲</span> {BRAND.name}
        </Link>
        <nav id="menu" className={`nav ${open ? "open" : ""}`} aria-label="Principal">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={pathname === l.href ? "page" : undefined}
              aria-label={l.href === "/carrito" ? `Carrito, ${ready ? count : 0} artículos` : undefined}
              className={pathname === l.href ? "active" : ""}
            >
              {l.label}
              {l.href === "/carrito" && (
                <span className="badge" aria-hidden="true">
                  {ready ? count : 0}
                </span>
              )}
            </Link>
          ))}
          {auth}
        </nav>
        <button
          ref={burgerRef}
          type="button"
          className="burger"
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}
