import {
  ArrowUpRight,
  MessageSquareText,
  MapPin,
  CarFront,
  Banknote,
  Clock3,
  Sun,
} from "lucide-react";
import { sms } from "@/lib/site";
export function HomeHero() {
  return (
    <>
      <section className="hero">
        <img
          className="hero-img"
          src="/hero-sienna.webp"
          alt="White Toyota Sienna minivan driving along Waikīkī with Diamond Head behind"
          fetchPriority="high"
        />
        <div className="shell hero-inner">
          <div className="eyebrow light">
            <i /> LOCALLY OWNED & OPERATED
          </div>
          <h1>
            Island-Wide Shuttle
            <br />
            Service on <em>Oahu</em>
          </h1>
          <p>
            Private, nonstop airport transfers and island rides.
            <br className="wide" /> Door to door, with aloha.
          </p>
          <div className="buttons">
            <a className="btn" href="/request-service">
              Request Service <ArrowUpRight size={19} />
            </a>
            <a className="btn glass" href={sms}>
              <MessageSquareText size={16} /> Text Us
            </a>
          </div>
        </div>
        <span className="location">
          <MapPin size={13} /> WAIKĪKĪ, OAHU
        </span>
      </section>
      <div className="benefits">
        <div className="shell feature-grid">
          {[
            [CarFront, "Private & nonstop", "Just you and your party"],
            [Banknote, "Flat-rate fares", "Know your base fare upfront"],
            [Clock3, "24/7 scheduled rides", "Prearranged for any hour"],
            [Sun, "20+ years on Oahu", "Locally owned and operated"],
          ].map(([Icon, title, desc]) => {
            const I = Icon as typeof Sun;
            return (
              <div className="feature" key={String(title)}>
                <I strokeWidth={1.4} />
                <div>
                  <strong>{String(title)}</strong>
                  <small>{String(desc)}</small>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
