import Link from "next/link";
import TriangleDecor from "@/components/TriangleDecor";

export default function Footer() {
  return (
    <footer className="relative bg-brand-black border-t border-brand-green/10 overflow-hidden">
      {/* Diagonal line texture */}

      {/* Floating chevron */}
      <TriangleDecor
        variant="large"
        className="absolute -right-16 top-1/2 -translate-y-1/2 w-64 h-64 text-brand-green opacity-[0.06]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block">
              <span className="text-brand-green font-display font-extrabold text-2xl">TAXAGENT</span>
              <span className="text-white font-display font-extrabold text-2xl">.US</span>
            </Link>
            <p className="mt-4 text-sm text-gray-500 leading-relaxed max-w-xs">
              A tax strategy team for growing businesses, founders, and startups across all 50 states.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-green mb-5">Navigate</h4>
            <div className="flex flex-col gap-3">
              <Link href="/services" className="text-sm text-gray-500 hover:text-brand-green transition-colors duration-300">Services</Link>
              <Link href="/specializations" className="text-sm text-gray-500 hover:text-brand-green transition-colors duration-300">Specializations</Link>
              <a
                href="https://taxagent.taxdome.com/login"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-gray-500 hover:text-brand-green transition-colors duration-300"
              >
                Client Portal
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-green mb-5">Contact</h4>
            <div className="flex flex-col gap-3">
              <a href="mailto:hello@taxagent.us" className="text-sm text-gray-500 hover:text-brand-green transition-colors duration-300">
                hello@taxagent.us
              </a>
              <p className="text-sm text-gray-500">San Francisco Bay Area</p>
              <p className="text-sm text-gray-500">Serving all 50 states + International</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/[0.04] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-600">
            &copy; {new Date().getFullYear()} TaxAgent.US. All rights reserved.
          </p>
          <p className="text-xs text-gray-600">
            Tax Strategy &middot; Preparation &middot; Advisory
          </p>
        </div>
      </div>
    </footer>
  );
}
