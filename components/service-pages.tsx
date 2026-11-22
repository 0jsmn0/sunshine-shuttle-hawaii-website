import { ArrowUpRight, Phone, CalendarDays } from "lucide-react";
import data from "@/lib/business.json";
import { phone, tel } from "@/lib/site";
function Actions() {
  return (
    <div className="buttons">
      <a className="btn" href="/request-service">
        Request Service <ArrowUpRight size={17} />
      </a>
      <a className="btn outline" href={tel}>
        <Phone size={17} /> Call Now
      </a>
    </div>
  );
}
export function ReservationCTA() {
  return (
    <aside className="cta">
      <div className="eyebrow">
        <i /> ARRANGE YOUR RIDE
      </div>
      <h2>Travel with Sunshine</h2>
      <p>
        Call <a href={tel}>{phone}</a> between 8 AM and 9 PM, any day of the
        week.
      </p>
      <Actions />
    </aside>
  );
}
export function About() {
  return (
    <>
      <div className="eyebrow">
        <i /> ABOUT SUNSHINE SHUTTLE
      </div>
      <h2>Aloha!</h2>
      <p>
        For prompt, reliable airport transportation at affordable rates, contact
        Sunshine Shuttle. Proudly serving Oahu for over 20 years, we provide
        private airport shuttle service and transportation to destinations
        across the island.
      </p>
      <p>
        Whether you&apos;re heading home, checking in to your hotel, or
        exploring another part of Oahu, our door-to-door shuttle service makes
        getting there simple. We&apos;ll pick you up and take you where you need
        to go, with dependable service and aloha along the way.
      </p>
      <img
        className="editorial"
        src="/coast.webp"
        alt="Coastal highway along Oahu’s eastern shore"
      />
      <h2>Reliable transportation for Oahu’s kamaʻāina and visitors</h2>
      <p>
        Sunshine Shuttle specializes in affordable, prearranged, private,
        nonstop transportation for both residents and visitors. From airport
        transfers to rides between homes, hotels, and island destinations, we
        make getting around Oahu convenient and hassle-free.
      </p>
      <p>
        We believe good transportation starts with showing up on time and
        treating every passenger with care. Whether you&apos;re traveling to the
        airport or across the island, you can count on Sunshine Shuttle to get
        you there.
      </p>
      <p>
        Mahalo for visiting our website and considering Sunshine Shuttle for
        your Oahu transportation needs. We look forward to welcoming you aboard!
      </p>
    </>
  );
}
export function Charges() {
  return (
    <section className="policy">
      <h2>Additional charges & policies</h2>
      <ul>
        <li>
          Base fares include 1–4 passengers. Each additional passenger is $5, up
          to 6 passengers per vehicle.
        </li>
        <li>Surfboards, bicycles, and oversized boxes are $5 per item.</li>
        <li>
          Visa, Mastercard, and American Express are accepted. A $2 credit card
          transaction fee applies.
        </li>
        <li>
          Mention credit card payment when reserving and notify your driver
          before leaving your pickup location.
        </li>
      </ul>
    </section>
  );
}
export function FAQ() {
  return (
    <section>
      {data.faq.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          {a.split("\n\n").map((p, i) =>
            p.startsWith("- ") ? (
              <ul key={i}>
                {p.split("\n").map((s) => (
                  <li key={s}>{s.slice(2)}</li>
                ))}
              </ul>
            ) : (
              <p key={i}>
                {p.split(phone).map((s, j) => (
                  <span key={j}>
                    {j > 0 && <a href={tel}>{phone}</a>}
                    {s}
                  </span>
                ))}
              </p>
            ),
          )}
        </details>
      ))}
    </section>
  );
}
export function Contact() {
  return (
    <>
      <div className="eyebrow">
        <i /> RESERVATIONS & INQUIRIES
      </div>
      <h2>Sunshine Shuttle</h2>
      <a className="big-phone" href={tel}>
        {phone}
      </a>
      <h3>Reservation hours</h3>
      <p>Monday through Sunday · 8 AM to 9 PM (Hawaii time)</p>
      <p>
        Rides are available for scheduling 24 hours a day, 7 days a week. Please
        arrange your ride at least two days before pickup. Have your pickup
        date, time, location, destination, and number of passengers ready when
        you call.
      </p>
      <Actions />
    </>
  );
}
export function Request() {
  return (
    <>
      <p>
        Request your transportation with Sunshine Shuttle Hawaii. For assistance
        or to arrange your ride directly, call:
      </p>
      <a className="big-phone" href={tel}>
        {phone}
      </a>
      <p>
        Reservation hours: 8 AM to 9 PM daily. Please request your ride at least
        two days in advance.
      </p>
      <section className="embed">
        <CalendarDays size={28} />
        <h2>Online reservation form</h2>
        <p>
          The online form is not available here yet. Please call to request your
          shuttle; no reservation has been submitted.
        </p>
        <a className="btn" href={tel}>
          <Phone size={16} /> Call Now
        </a>
      </section>
    </>
  );
}
