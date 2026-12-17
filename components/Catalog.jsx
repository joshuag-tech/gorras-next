"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "./ProductCard";
import { CATEGORIES, products } from "@/lib/products";

export default function Catalog() {
  const params = useSearchParams();
  const initial = params.get("cat");
  const [cat, setCat] = useState(CATEGORIES.some((c) => c.id === initial) ? initial : "todas");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState("relevancia");

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    let r = products.filter((p) => (cat === "todas" || p.categoria === cat) && (!term || p.nombre.toLowerCase().includes(term)));
    if (sort === "relevancia") r = [...r].sort((a, b) => Number(b.destacado) - Number(a.destacado));
    if (sort === "asc") r = [...r].sort((a, b) => a.precio - b.precio);
    if (sort === "desc") r = [...r].sort((a, b) => b.precio - a.precio);
    return r;
  }, [cat, q, sort]);

  return (
    <>
      <div className="filters">
        <div className="field">
          <label htmlFor="buscar">Buscar por nombre</label>
          <input id="buscar" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ej. trucker" />
        </div>
        <div className="field">
          <label htmlFor="cat">Categoría</label>
          <select id="cat" value={cat} onChange={(e) => setCat(e.target.value)}>
            <option value="todas">Todas</option>
            {CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="orden">Ordenar por precio</label>
          <select id="orden" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="relevancia">Destacados</option>
            <option value="asc">Menor a mayor</option>
            <option value="desc">Mayor a menor</option>
          </select>
        </div>
      </div>
      <p role="status" className="muted">{list.length} {list.length === 1 ? "producto" : "productos"}</p>
      {list.length ? (
        <div className="grid">{list.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
      ) : (
        <p className="empty">No encontramos gorras con esos filtros. Prueba con otra búsqueda.</p>
      )}
    </>
  );
}
