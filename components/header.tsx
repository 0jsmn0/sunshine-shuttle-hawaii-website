"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
export const links = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Price List", "/price-list"],
  ["FAQ", "/faq"],
  ["Contact", "/contact"],
];
export function Header() {
  const path = usePathname(),
    [open, setOpen] = useState(false);
  return (
    <header>
      <div className="header-in">
        <a href="/" aria-label="Sunshine Shuttle Hawaii home">
          <img
            className="brand"
            src="/logo.webp"
            width="158"
            height="79"
            alt="Sunshine Shuttle Hawaii"
          />
        </a>
        <nav
          aria-label="Main navigation"
          className={open ? "nav open" : "nav"}
          id="navigation"
        >
          {links.map(([name, href]) => (
            <a
              key={href}
              href={href}
              aria-current={path === href ? "page" : undefined}
            >
              {name}
            </a>
          ))}
          <a className="mobile-request" href="/request-service">
            Request Service
          </a>
        </nav>
        <div className="header-actions">
          <a className="tel" href="tel:+18087636200">
            <Phone size={17} />
            808-763-6200
          </a>
          <a className="btn header-request" href="/request-service">
            Request Service <ArrowUpRight size={17} />
          </a>
          <button
            className="toggle"
            aria-controls="navigation"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
