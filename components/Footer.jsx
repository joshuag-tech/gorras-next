import Link from "next/link";
import { BRAND } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <p className="logo">▲ {BRAND.name}</p>
          <p>{BRAND.tagline}</p>
        </div>
        <div>
          <p className="footer-title">Tienda</p>
          <ul>
            <li><Link href="/tienda">Todas las gorras</Link></li>
            <li><Link href="/carrito">Carrito</Link></li>
          </ul>
        </div>
        <div>
          <p className="footer-title">Contacto</p>
          <ul>
            <li>{BRAND.city}</li>
            <li><a href={`https://wa.me/${BRAND.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp</a></li>
            <li><a href={`https://instagram.com/${BRAND.instagram}`} target="_blank" rel="noopener noreferrer">@{BRAND.instagram}</a></li>
          </ul>
        </div>
      </div>
      <p className="footer-copy">© {new Date().getFullYear()} {BRAND.name}. Todos los derechos reservados.</p>
    </footer>
  );
}
