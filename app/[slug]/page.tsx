import { notFound } from "next/navigation";
import data from "@/lib/business.json";
import { seo } from "@/lib/site";
import { FareFinder } from "@/components/fare-finder";
import {
  About,
  Charges,
  Contact,
  FAQ,
  Request,
  ReservationCTA,
} from "@/components/service-pages";
export const dynamicParams = false;
export function generateStaticParams() {
  return data.meta.slice(1).map((m) => ({ slug: m.path.slice(1) }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!data.meta.some((m) => m.path === "/" + slug)) notFound();
  return seo("/" + slug);
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const entry = data.meta.find((m) => m.path === "/" + slug);
  if (!entry) notFound();
  const names: Record<string, string> = {
    about: "About Us",
    "price-list": "Price List",
    faq: "FAQ",
    contact: "Contact",
    "request-service": "Request Service",
  };
  return (
    <main id="main">
      <section className="page-title">
        <div className="shell">
          <nav aria-label="Breadcrumb">
            <a href="/">Home</a> / {names[slug]}
          </nav>
          <div className="eyebrow light">
            <i /> SUNSHINE SHUTTLE HAWAII
          </div>
          <h1>{entry.h1}</h1>
        </div>
      </section>
      <div className="shell article">
        {slug === "about" ? (
          <About />
        ) : slug === "faq" ? (
          <FAQ />
        ) : slug === "contact" ? (
          <Contact />
        ) : slug === "request-service" ? (
          <Request />
        ) : (
          <>
            <p>
              Sunshine Shuttle provides flat-rate, one-way private
              transportation to and from Honolulu International Airport from
              locations throughout Oahu. The fares below are base rates.
              Additional charges may apply.
            </p>
            <p>
              Schedule rides for any hour. Reservations are accepted from 8 AM
              to 9 PM. Call <a href="tel:+18087636200">808-763-6200</a> to
              arrange your shuttle.
            </p>
            <FareFinder />
            <Charges />
          </>
        )}
        {!["contact", "request-service"].includes(slug) && <ReservationCTA />}
      </div>
    </main>
  );
}
