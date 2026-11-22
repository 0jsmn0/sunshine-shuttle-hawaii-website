import type { Metadata, Viewport } from "next";
import { Header } from "@/components/header";
import { origin, phone, tel } from "@/lib/site";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  icons: { icon: "/monogram.webp" },
};
export const viewport: Viewport = {
  themeColor: "#fbf9f3",
  colorScheme: "light",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        {children}
        <footer>
          <div className="shell footer-in">
            <img
              src="/mono.webp"
              width="140"
              height="70"
              alt="Sunshine Shuttle Hawaii"
            />
            <div>
              <b>Locally owned on Oahu</b>
              <br />
              Private, prearranged transportation
            </div>
            <nav aria-label="Footer navigation">
              <a href="/about">About Us</a>
              <a href="/price-list">Price List</a>
              <a href="/faq">FAQ</a>
              <a href="/contact">Contact</a>
              <a href="/request-service">Request Service</a>
            </nav>
            <a href={tel}>{phone}</a>
          </div>
        </footer>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "TaxiService",
              name: "Sunshine Shuttle Hawaii",
              url: origin + "/",
              telephone: "+1-808-763-6200",
              areaServed: "Oahu, Hawaii",
              provider: {
                "@type": "LocalBusiness",
                name: "Sunshine Shuttle Hawaii",
                telephone: "+1-808-763-6200",
                url: origin + "/",
              },
            }),
          }}
        />
      </body>
    </html>
  );
}
