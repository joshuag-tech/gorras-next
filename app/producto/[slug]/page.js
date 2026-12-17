import { notFound } from "next/navigation";
import Link from "next/link";
import ProductDetail from "@/components/ProductDetail";
import { getProduct, products } from "@/lib/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return { title: "Producto no encontrado" };
  return { title: p.nombre, description: p.descripcion };
}

export default async function ProductoPage({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  return (
    <div className="container section">
      <nav aria-label="Migas de pan" className="crumbs">
        <Link href="/tienda">← Volver a la tienda</Link>
      </nav>
      <ProductDetail product={product} />
    </div>
  );
}
