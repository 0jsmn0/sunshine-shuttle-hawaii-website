"use client";
import { useState } from "react";
import { Search } from "lucide-react";
import data from "@/lib/business.json";
const clean = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{M}/gu, "")
    .toLowerCase()
    .replace(/[ʻʼ‘’'`\s]+/g, "");
export function FareFinder() {
  const [query, setQuery] = useState("");
  const key = clean(query),
    rows = data.fares.filter((f) =>
      [f.name, f.label, ...f.aliases].some((x) => clean(x).includes(key)),
    );
  return (
    <section className="finder">
      <h2>Find your fare</h2>
      <label htmlFor="search">Search your pickup or drop-off area</label>
      <div className="search">
        <Search size={20} />
        <input
          id="search"
          type="search"
          placeholder="Try Waikīkī, Kāneʻohe, or a neighborhood…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        {query && <button onClick={() => setQuery("")}>Clear</button>}
      </div>
      <p role="status">
        {rows.length
          ? `${rows.length} ${rows.length === 1 ? 'fare' : 'fares'} found`
          : "No matching fares. Try a nearby town or call 808-763-6200 for assistance."}
      </p>
      <nav className="region-links" aria-label="Fare regions">
        {data.regions
          .filter((r) => rows.some((f) => f.region === r))
          .map((r) => (
            <a key={r} href={"#" + r.toLowerCase().replaceAll(" ", "-")}>
              {r}
            </a>
          ))}
      </nav>
      {data.regions.map((r) => {
        const group = rows.filter((f) => f.region === r);
        return (
          group.length > 0 && (
            <section
              key={r}
              id={r.toLowerCase().replaceAll(" ", "-")}
              className="fare-region"
            >
              <h3>{r}</h3>
              <dl>
                {group.map((f) => (
                  <div key={f.name}>
                    <dt>{f.label}</dt>
                    <dd>${f.fare}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )
        );
      })}
    </section>
  );
}
