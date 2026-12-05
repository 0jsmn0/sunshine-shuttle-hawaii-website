"use client";
import { useState } from "react";
import { Copy, MessageSquareText, Send } from "lucide-react";
import { phone, smsWithBody } from "@/lib/site";

function formatDate(value: string) {
  if (!value) return "";
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatTime(value: string) {
  if (!value) return "";
  const [h, min] = value.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  return `${((h + 11) % 12) + 1}:${String(min).padStart(2, "0")} ${suffix}`;
}

function buildMessage(f: FormData) {
  const get = (k: string) => String(f.get(k) ?? "").trim();
  const lines = [
    "NEW SHUTTLE BOOKING",
    `Name: ${get("name")}`,
    `Phone: ${get("phone")}`,
    `Date: ${formatDate(get("date"))}`,
    `Time: ${formatTime(get("time"))}`,
    `Pickup: ${get("pickup")}`,
    `Drop-off: ${get("dropoff")}`,
    `Passengers: ${get("passengers")}`,
  ];
  if (get("flight")) lines.push(`Flight: ${get("flight")}`);
  if (get("items") !== "0") lines.push(`Surfboards/bikes/boxes: ${get("items")}`);
  lines.push(`Payment: ${get("payment")}`);
  if (get("notes")) lines.push(`Notes: ${get("notes")}`);
  return lines.join("\n");
}

export function BookingForm() {
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const body = buildMessage(new FormData(e.currentTarget));
    setMessage(body);
    setCopied(false);
    window.location.href = smsWithBody(body);
  }

  async function copy() {
    await navigator.clipboard.writeText(message);
    setCopied(true);
  }

  const today = new Date().toISOString().slice(0, 10);

  return (
    <section className="booking" aria-labelledby="booking-title">
      <h2 id="booking-title">Book by text message</h2>
      <p className="booking-note">
        Fill in your trip. Your phone will open a text message to {phone} with
        everything written out. Just press send.
      </p>
      <form onSubmit={onSubmit}>
        <div className="booking-grid">
          <div className="field">
            <label htmlFor="name">Full name</label>
            <input id="name" name="name" autoComplete="name" required />
          </div>
          <div className="field">
            <label htmlFor="phone">Your mobile number</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              required
            />
          </div>
          <div className="field">
            <label htmlFor="date">Pickup date</label>
            <input id="date" name="date" type="date" min={today} required />
          </div>
          <div className="field">
            <label htmlFor="time">Pickup time</label>
            <input id="time" name="time" type="time" required />
          </div>
          <div className="field full">
            <label htmlFor="pickup">Pickup location</label>
            <input
              id="pickup"
              name="pickup"
              placeholder="Airport, hotel name, or street address"
              required
            />
          </div>
          <div className="field full">
            <label htmlFor="dropoff">Drop-off location</label>
            <input
              id="dropoff"
              name="dropoff"
              placeholder="Airport, hotel name, or street address"
              required
            />
          </div>
          <div className="field">
            <label htmlFor="passengers">Passengers</label>
            <select id="passengers" name="passengers" defaultValue="2">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="items">
              Surfboards, bikes, or large boxes <span>($5 each)</span>
            </label>
            <select id="items" name="items" defaultValue="0">
              {[0, 1, 2, 3, 4].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="flight">
              Flight number <span>(optional)</span>
            </label>
            <input id="flight" name="flight" placeholder="e.g. HA 12" />
          </div>
          <div className="field">
            <label htmlFor="payment">Payment</label>
            <select id="payment" name="payment" defaultValue="Cash">
              <option>Cash</option>
              <option>Credit card (+$2 fee)</option>
            </select>
          </div>
          <div className="field full">
            <label htmlFor="notes">
              Notes <span>(optional)</span>
            </label>
            <textarea id="notes" name="notes" maxLength={300} />
          </div>
        </div>
        <div className="booking-actions">
          <button className="btn" type="submit">
            <Send size={17} /> Create text message
          </button>
          <p>Your ride is confirmed once the driver texts you back.</p>
        </div>
      </form>
      {message && (
        <div className="sent" role="status">
          <h3>Press send in your messaging app</h3>
          <p>
            If it did not open (for example on a computer), copy this message
            and text it to {phone}.
          </p>
          <pre>{message}</pre>
          <div className="buttons">
            <a className="btn" href={smsWithBody(message)}>
              <MessageSquareText size={17} /> Open text message
            </a>
            <button className="btn outline" type="button" onClick={copy}>
              <Copy size={17} /> {copied ? "Copied" : "Copy message"}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
