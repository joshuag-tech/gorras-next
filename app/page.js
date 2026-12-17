import Link from "next/link";
import CapArt from "@/components/CapArt";
import ProductCard from "@/components/ProductCard";
import { BRAND, SHIPPING } from "@/lib/config";
import { CATEGORIES, products } from "@/lib/products";
import { formatCOP } from "@/lib/format";

const beneficios = [
  { t: "Envíos a toda Colombia", d: "Llegamos a tu ciudad con transportadora aliada." },
  { t: "Pago contraentrega", d: "Pagas cuando recibes tu gorra, sin riesgos." },
  { t: `Envío gratis desde ${formatCOP(SHIPPING.freeFrom)}`, d: `Por debajo de ese valor el envío cuesta ${formatCOP(SHIPPING.cost)}.` },
  { t: "Atención por WhatsApp", d: "Resolvemos tus dudas y cambios de talla rápido." },
];

export default function Home() {
  const destacados = products.filter((p) => p.destacado).slice(0, 4);
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div>
            <p className="eyebrow">Nueva colección</p>
            <h1>Tu gorra ideal, lista para llegar a tu puerta</h1>
            <p className="lead">{BRAND.tagline}. Elige color, talla y recibe en toda Colombia pagando contraentrega.</p>
            <div className="hero-cta">
              <Link href="/tienda" className="btn btn-primary">Ver la tienda</Link>
              <Link href="/#dest" className="btn btn-ghost-light">Ver destacados</Link>
            </div>
          </div>
          <div className="hero-art" aria-hidden="true">
            <CapArt category="snapback" color="#ff2e2e" accent="#16161a" />
          </div>
        </div>
      </section>

      <section className="container section" aria-labelledby="cats">
        <h2 id="cats">Categorías</h2>
        <div className="cats">
          {CATEGORIES.map((c) => {
            const p = products.find((x) => x.categoria === c.id);
            return (
              <Link key={c.id} href={`/tienda?cat=${c.id}`} className="cat">
                <CapArt category={c.id} color={p.colores[0].hex} accent={p.colores[0].acento} label={`Categoría ${c.name}`} />
                <strong>{c.name}</strong>
                <span className="muted">{c.desc}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="container section" aria-labelledby="dest">
        <h2 id="dest">Productos destacados</h2>
        <div className="grid">{destacados.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
      </section>

      <section className="band">
        <div className="container section" role="region" aria-labelledby="ben">
          <h2 id="ben">Comprar es fácil</h2>
          <div className="benefits">
            {beneficios.map((b) => (
              <div key={b.t} className="benefit"><h3>{b.t}</h3><p>{b.d}</p></div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
