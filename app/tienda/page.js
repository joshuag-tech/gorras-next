import { Suspense } from "react";
import Catalog from "@/components/Catalog";

export const metadata = {
  title: "Tienda",
  description: "Catálogo de gorras: snapback, trucker, dad hat, bucket y beanie. Filtra por categoría, busca y ordena por precio.",
};

export default function Tienda() {
  return (
    <div className="container section">
      <h1>Tienda</h1>
      <Suspense fallback={<p className="muted">Cargando catálogo…</p>}>
        <Catalog />
      </Suspense>
    </div>
  );
}
