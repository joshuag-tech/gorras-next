import Link from "next/link";
import CapArt from "@/components/CapArt";

export const metadata = { title: "Página no encontrada" };

export default function NotFound() {
  return (
    <div className="container section nf">
      <div className="nf-art"><CapArt category="bucket" color="#8a8d93" /></div>
      <h1>404: esta gorra se perdió</h1>
      <p>La página que buscas no existe o fue movida.</p>
      <Link href="/tienda" className="btn btn-primary">Ir a la tienda</Link>
    </div>
  );
}
