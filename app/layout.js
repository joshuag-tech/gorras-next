import "./globals.css";
import { BRAND, SITE_URL } from "@/lib/config";
import { CartProvider } from "@/components/CartProvider";
import Header from "@/components/Header";
import AuthButtons from "@/components/AuthButtons";
import Footer from "@/components/Footer";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  openGraph: { type: "website", locale: "es_CO", siteName: BRAND.name, title: BRAND.name, description: BRAND.tagline },
  title: { default: `${BRAND.name} | Gorras en Colombia`, template: `%s | ${BRAND.name}` },
  description: `${BRAND.tagline}. Snapback, trucker, dad hat, bucket y beanie con envíos a toda Colombia y pago contraentrega.`,
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#14213d" };

export default function RootLayout({ children }) {
  return (
    <html lang="es-CO">
      <body>
        <a href="#contenido" className="skip">Saltar al contenido</a>
        <CartProvider>
          <Header auth={<AuthButtons />} />
          <main id="contenido">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
