import { HomeHero } from "@/components/home-hero";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { phone, seo, sms } from "@/lib/site";
import data from "@/lib/business.json";
export const metadata = seo("/");
export default function Home() {
  return (
    <main id="main">
      <HomeHero />
      <section className="shell split">
        <div>
          <div className="eyebrow">
            <i /> AIRPORT & ISLAND TRANSPORTATION
          </div>
          <h2>
            Affordable Flat-Rate
            <br />
            <em>Airport Transportation</em>
          </h2>
          <p>
            Sunshine Shuttle provides private, nonstop transportation throughout
            Oahu. From Honolulu International Airport to your home, hotel, or
            next island destination, we bring you door to door.
          </p>
          <a className="text-link" href="/price-list">
            Explore the price list <ArrowRight size={16} />
          </a>
        </div>
        <figure>
          <img
            src="/airport-sienna.webp"
            alt="Driver loading a family’s luggage into a Toyota Sienna at Honolulu airport"
            width="1200"
            height="670"
          />
        </figure>
      </section>
      <section className="region-band">
        <div className="shell">
          <div className="eyebrow">
            <i /> SERVICE AREAS
          </div>
          <h2>Across the island</h2>
          <p>Find your one-way airport fare by region.</p>
          <div className="regions">
            {data.regions.map((r) => (
              <a
                key={r}
                href={"/price-list#" + r.toLowerCase().replaceAll(" ", "-")}
              >
                {r} <ArrowUpRight size={16} />
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="shell about-intro">
        <div className="eyebrow">
          <i /> ABOUT SUNSHINE
        </div>
        <h2>A local welcome, every ride.</h2>
        <p>
          For over 20 years, our locally owned shuttle service has helped
          residents and visitors get around Oahu. Schedule a ride for any hour,
          seven days a week. Reservations are accepted from 8 AM to 9 PM.
        </p>
        <p>
          Text <a href={sms}>{phone}</a> to arrange your
          transportation.
        </p>
        <a className="text-link" href="/about">
          Meet Sunshine Shuttle <ArrowRight size={16} />
        </a>
      </section>
    </main>
  );
}
