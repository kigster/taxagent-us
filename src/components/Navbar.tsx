"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { label: "Services", href: "/services" },
  { label: "Specializations", href: "/specializations" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-black/85 backdrop-blur-lg border-b border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-1 group">
          <span className="text-brand-green font-display font-extrabold text-2xl tracking-tight transition-all duration-300 group-hover:drop-shadow-[0_0_14px_rgba(91,186,71,0.6)]">
            TAXAGENT
          </span>
          <span className="text-white font-display font-extrabold text-2xl">.US</span>
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold uppercase tracking-wider text-gray-400 hover:text-brand-green transition-colors duration-300 relative after:content-[''] after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-brand-green after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://taxagent.taxdome.com/login"
            target="_blank"
            rel="noopener noreferrer"
            className="ml-4 px-6 py-2 bg-brand-green text-brand-black text-sm font-bold uppercase tracking-wider hover:bg-brand-green-light hover:shadow-[0_0_24px_rgba(91,186,71,0.45)] transition-all duration-300 hover:scale-105"
            style={{ clipPath: "polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))" }}
          >
            Login
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-brand-green transition-all duration-300 ${open ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-brand-green transition-all duration-300 ${open ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-brand-green transition-all duration-300 ${open ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 bg-brand-black/95 backdrop-blur-lg ${
          open ? "max-h-64 border-b border-white/[0.04]" : "max-h-0"
        }`}
      >
        <div className="px-6 py-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-gray-300 hover:text-brand-green transition-colors duration-300 font-semibold uppercase tracking-wider text-sm"
            >
              {link.label}
            </Link>
          ))}
          <a
            href="https://taxagent.taxdome.com/login"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-center px-6 py-2 bg-brand-green text-brand-black text-sm font-bold uppercase tracking-wider"
            style={{ clipPath: "polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))" }}
          >
            Login
          </a>
        </div>
      </div>
    </nav>
  );
}
