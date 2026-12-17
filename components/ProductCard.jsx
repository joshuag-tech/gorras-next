import Link from "next/link";
import CapArt from "./CapArt";
import { formatCOP } from "@/lib/format";
import { getCategory } from "@/lib/products";

export default function ProductCard({ product }) {
  const cat = getCategory(product.categoria);
  return (
    <article className="card">
      <Link href={`/producto/${product.slug}`} className="card-link">
        <div className="card-art" style={{ background: `${product.colores[0].hex}22` }}>
          <CapArt category={product.categoria} color={product.colores[0].hex} label={`${product.nombre} en ${product.colores[0].nombre}`} />
        </div>
        <div className="card-body">
          <p className="card-cat">{cat?.name}</p>
          <h3>{product.nombre}</h3>
          <p className="price">{formatCOP(product.precio)}</p>
          <div className="swatches" role="img" aria-label={`Colores: ${product.colores.map((c) => c.nombre).join(", ")}`}>
            {product.colores.map((c) => (
              <span key={c.nombre} className="swatch" style={{ background: c.hex }} title={c.nombre} />
            ))}
          </div>
        </div>
      </Link>
    </article>
  );
}
