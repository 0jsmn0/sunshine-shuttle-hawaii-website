"use client";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, MessageSquareText, X } from "lucide-react";
import { phone, sms } from "@/lib/site";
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
            src="/logo-sienna.webp"
            width="640"
            height="494"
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
          <a className="tel" href={sms} aria-label={`Text ${phone}`}>
            <MessageSquareText size={17} />
            {phone}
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
