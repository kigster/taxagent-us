import Image from "next/image";
import Link from "next/link";
import TriangleDecor, { DiagonalDivider } from "@/components/TriangleDecor";
import VantaRings from "@/components/VantaRings";
import Countdown from "@/components/Countdown";

const services = [
  {
    title: "Tax Strategy & Planning",
    desc: "Proactive, year-round tax strategies that align with how you actually build and scale your business.",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5" />
      </svg>
    ),
  },
  {
    title: "Tax Preparation & Filing",
    desc: "Accurate, timely filings for individuals, businesses, partnerships, and multi-entity structures.",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
  },
  {
    title: "U.S. Market Entry & Expansion",
    desc: "Entity formation, state registration, EIN setup, and tax-efficient structures for foreign founders entering the U.S.",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
      </svg>
    ),
  },
  {
    title: "International Taxes",
    desc: "Cross-border compliance, treaty optimization, GILTI, FDII, and Subpart F planning for global operations.",
    icon: (
      <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.893 13.393l-1.135-1.135a2.252 2.252 0 01-.421-.585l-1.08-2.16a.414.414 0 00-.663-.107.827.827 0 01-.812.21l-1.273-.363a.89.89 0 00-.738 1.595l.587.39c.59.395.674 1.23.172 1.732l-.2.2c-.212.212-.33.498-.33.796v.41c0 .409-.11.809-.32 1.158l-1.315 2.191a2.11 2.11 0 01-1.81 1.025 1.055 1.055 0 01-1.055-1.055v-1.172c0-.92-.56-1.747-1.414-2.089l-.655-.261a2.25 2.25 0 01-1.383-2.46l.007-.042a2.25 2.25 0 01.29-.787l.09-.15a2.25 2.25 0 012.37-1.048l1.178.236a1.125 1.125 0 001.302-.795l.208-.73a1.125 1.125 0 00-.578-1.315l-.665-.332-.091.091a2.25 2.25 0 01-1.591.659h-.18a.94.94 0 00-.662.274.931.931 0 01-1.458-1.137l1.411-2.353a2.25 2.25 0 00.286-.76M11.25 2.25c1.155 0 2.274.174 3.323.5" />
      </svg>
    ),
  },
];

const specializations = [
  { title: "Real Estate", desc: "1031 exchanges, cost segregation, rental portfolio optimization, and opportunity zones." },
  { title: "E-Commerce", desc: "Multi-state nexus, sales tax compliance, inventory accounting, and platform seller strategies." },
  { title: "Tech & Startups", desc: "R&D credits, Section 174 amortization, equity compensation, and venture-backed structures." },
  { title: "Logistics", desc: "Fleet depreciation, fuel credits, interstate compliance, and multi-state apportionment." },
  { title: "International", desc: "Transfer pricing, treaty planning, foreign tax credits, and expatriate compliance." },
];

export default function Home() {
  return (
    <>
      {/* ══════════ HERO ══════════ */}
      <VantaRings className="min-h-[92vh] flex flex-col justify-center overflow-hidden">

        {/* Centered countdown */}
        <div className="relative z-10 w-full pt-28 pb-10">
          <Countdown />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 pb-28 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="animate-fade-in-up">
            <div>
              <p className="text-brand-green font-bold text-xs uppercase tracking-[0.3em] mb-5 flex items-center gap-3">
                <span className="w-8 h-px bg-brand-green inline-block" />
                Your Strategic Partner In
              </p>
              <h1 className="font-display font-extrabold text-5xl md:text-6xl lg:text-7xl leading-[1.02] mb-6">
                Corporate{" "}
                <span className="text-brand-green">Tax</span>
                <br />
                Solutions
              </h1>
            </div>
            <p className="text-gray-400 text-lg leading-relaxed max-w-lg mb-10">
              Tailored corporate tax solutions for entrepreneurs, startups, and growing businesses — leveraging tax strategy as a powerful tool for growth and your financial efficiency.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                href="/services"
                className="group px-8 py-3.5 bg-brand-green text-brand-black font-bold uppercase text-sm tracking-wider hover:bg-brand-green-light hover:shadow-[0_0_30px_rgba(91,186,71,0.5)] transition-all duration-300 hover:scale-[1.03] flex items-center gap-2"
                style={{ clipPath: "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))" }}
              >
                Our Services
                <TriangleDecor variant="icon" className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <a
                href="mailto:hello@taxagent.us"
                className="px-8 py-3.5 border-2 border-brand-green/30 text-brand-green font-bold uppercase text-sm tracking-wider hover:bg-brand-green/10 hover:border-brand-green/60 transition-all duration-300"
                style={{ clipPath: "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))" }}
              >
                Free 30-Min Call
              </a>
            </div>
          </div>

          <div className="hidden lg:flex justify-center animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <div className="relative">
              {/* Green angular frame */}
              <div className="absolute -inset-3 border-2 border-brand-green/20" style={{ clipPath: "polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px))" }} />
              <div className="absolute -inset-6 border border-brand-green/8" style={{ clipPath: "polygon(0 0, calc(100% - 32px) 0, 100% 32px, 100% 100%, 32px 100%, 0 calc(100% - 32px))" }} />
              <Image
                src="/images/ellen-bond.webp"
                alt="Ellen Bond — Founder of TaxAgent.US"
                width={440}
                height={440}
                className="relative shadow-2xl object-cover"
                style={{ clipPath: "polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))" }}
                priority
              />
            </div>
          </div>
        </div>
      </VantaRings>

      {/* ══════════ DIAGONAL: dark → slate ══════════ */}
      <DiagonalDivider from="#111111" to="#3a3a3a" />

      {/* ══════════ SERVICES ══════════ */}
      <section className="relative bg-brand-slate py-24 overflow-hidden">

        {/* Large background chevron */}
        <TriangleDecor
          variant="large"
          className="absolute -right-20 top-1/2 -translate-y-1/2 w-[500px] h-[500px] text-brand-green opacity-[0.05]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="mb-16 animate-fade-in-up">
            <p className="text-brand-green font-bold text-xs uppercase tracking-[0.3em] mb-3 flex items-center gap-3">
              <span className="w-8 h-px bg-brand-green inline-block" />
              What We Do
            </p>
            <h2 className="font-display font-extrabold text-4xl md:text-5xl">Services</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 stagger-children">
            {services.map((s) => (
              <Link
                key={s.title}
                href="/services"
                className="group relative bg-brand-mid/80 backdrop-blur-sm p-8 border border-white/[0.04] hover:border-brand-green/30 transition-all duration-500 hover:shadow-[0_0_50px_rgba(91,186,71,0.1)] hover:-translate-y-1 animate-fade-in-up card-angular"
              >
                {/* Green accent line */}
                <div className="absolute top-0 left-0 w-1 h-0 bg-brand-green transition-all duration-500 group-hover:h-full" />

                <div className="flex items-start gap-5">
                  <div className="flex-shrink-0 w-12 h-12 border border-brand-green/20 flex items-center justify-center text-brand-green group-hover:border-brand-green/50 group-hover:bg-brand-green/5 transition-all duration-300" style={{ clipPath: "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))" }}>
                    {s.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display font-bold text-lg mb-2 group-hover:text-brand-green transition-colors duration-300">
                      {s.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{s.desc}</p>
                    <span className="inline-flex items-center gap-1 mt-4 text-brand-green text-sm font-semibold opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-0 group-hover:translate-x-1">
                      Learn more
                      <TriangleDecor variant="icon" className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ DIAGONAL: slate → dark ══════════ */}
      <DiagonalDivider from="#3a3a3a" to="#1c1c1c" flip />

      {/* ══════════ SPECIALIZATIONS ══════════ */}
      <section className="relative bg-brand-dark py-24 overflow-hidden">

        <TriangleDecor
          variant="large"
          className="absolute -left-24 bottom-0 w-80 h-80 text-brand-green opacity-[0.04] rotate-180"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="mb-16 animate-fade-in-up">
            <p className="text-brand-green font-bold text-xs uppercase tracking-[0.3em] mb-3 flex items-center gap-3">
              <span className="w-8 h-px bg-brand-green inline-block" />
              Industries We Serve
            </p>
            <h2 className="font-display font-extrabold text-4xl md:text-5xl">Specializations</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 stagger-children">
            {specializations.map((s) => (
              <Link
                key={s.title}
                href="/specializations"
                className="group relative bg-brand-card p-7 border border-white/[0.04] hover:border-brand-green/30 transition-all duration-500 hover:shadow-[0_0_40px_rgba(91,186,71,0.08)] hover:-translate-y-1 animate-fade-in-up card-angular"
              >
                <div className="absolute top-0 left-0 w-1 h-0 bg-brand-green transition-all duration-500 group-hover:h-full" />
                <div className="w-10 h-10 border border-brand-green/20 flex items-center justify-center mb-5 group-hover:border-brand-green/50 transition-colors duration-300" style={{ clipPath: "polygon(0 0, calc(100% - 5px) 0, 100% 5px, 100% 100%, 5px 100%, 0 calc(100% - 5px))" }}>
                  <TriangleDecor variant="icon" className="w-5 h-5 text-brand-green" />
                </div>
                <h3 className="font-display font-bold text-lg mb-2 group-hover:text-brand-green transition-colors duration-300">
                  {s.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ DIAGONAL: dark → mid ══════════ */}
      <DiagonalDivider from="#1c1c1c" to="#2e2e2e" />

      {/* ══════════ TAX LAW INSIGHTS ══════════ */}
      <section className="relative bg-brand-mid py-24 overflow-hidden">

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="text-center mb-16 animate-fade-in-up">
            <p className="text-brand-green font-bold text-xs uppercase tracking-[0.3em] mb-3">Stay Ahead</p>
            <h2 className="font-display font-extrabold text-4xl md:text-5xl">2025&ndash;2026 Tax Law Changes</h2>
            <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
              Ellen monitors every legislative shift so her clients capture maximum savings. Here are the key changes she&rsquo;s applying right now.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 stagger-children">
            {[
              {
                title: "TCJA Provisions Expiring",
                body: "Many Tax Cuts & Jobs Act provisions sunset after 2025 — including lower individual rates, the doubled standard deduction, and the 20% QBI deduction. Ellen is restructuring clients now so they're ready for either extension or expiration.",
              },
              {
                title: "Section 174 R&D Amortization",
                body: "Since 2022, R&D expenses must be amortized over 5 years (15 for foreign). Ellen helps tech founders quantify the cash-flow impact and layer in the R&D tax credit to offset it.",
              },
              {
                title: "Corporate Transparency Act",
                body: "Beneficial Ownership Information (BOI) reporting is now required for most LLCs and corporations. Ellen ensures every entity in your structure is compliant — before penalties hit.",
              },
              {
                title: "Clean Energy Credits (IRA)",
                body: "The Inflation Reduction Act unlocked transferable energy credits. Ellen identifies which credits your business qualifies for and structures the election to maximize dollar-for-dollar tax reduction.",
              },
              {
                title: "SALT Deduction Cap",
                body: "The $10K SALT cap remains in effect through 2025. Ellen uses entity-level tax elections (PTE taxes) to help business owners deduct state taxes above the cap — legally.",
              },
              {
                title: "Estate & Gift Exemption",
                body: "The doubled $13.61M exemption sunsets after 2025. Ellen coordinates with estate attorneys to lock in lifetime gifts and trust structures before the window closes.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-brand-dark/60 p-7 border border-white/[0.04] animate-fade-in-up card-angular"
              >
                <h3 className="font-display font-bold text-lg mb-3 text-brand-green">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ DIAGONAL: mid → dark ══════════ */}
      <DiagonalDivider from="#2e2e2e" to="#1c1c1c" flip />

      {/* ══════════ ABOUT ELLEN ══════════ */}
      <section className="relative bg-brand-dark py-24 overflow-hidden">
        <TriangleDecor
          variant="large"
          className="absolute -right-32 top-[10%] w-96 h-96 text-brand-green opacity-[0.04]"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="animate-slide-in-left">
              <div className="relative inline-block">
                {/* Angular frame lines */}
                <div className="absolute -inset-4 border border-brand-green/15" style={{ clipPath: "polygon(0 0, calc(100% - 28px) 0, 100% 28px, 100% 100%, 28px 100%, 0 calc(100% - 28px))" }} />
                <div className="absolute -inset-8 border border-brand-green/[0.06]" style={{ clipPath: "polygon(0 0, calc(100% - 36px) 0, 100% 36px, 100% 100%, 36px 100%, 0 calc(100% - 36px))" }} />
                <Image
                  src="/images/ellen-bond.jpg"
                  alt="Ellen Bond"
                  width={480}
                  height={480}
                  className="relative shadow-2xl object-cover"
                  style={{ clipPath: "polygon(0 0, calc(100% - 24px) 0, 100% 24px, 100% 100%, 24px 100%, 0 calc(100% - 24px))" }}
                />
              </div>
            </div>
            <div className="animate-slide-in-right">
              <p className="text-brand-green font-bold text-xs uppercase tracking-[0.3em] mb-3 flex items-center gap-3">
                <span className="w-8 h-px bg-brand-green inline-block" />
                Meet the Founder
              </p>
              <h2 className="font-display font-extrabold text-4xl md:text-5xl mb-6">Ellen Bond</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Serial entrepreneur and CTEC-certified tax strategist with 17+ years of experience building, scaling, and exiting businesses across the U.S. and Europe.
              </p>
              <p className="text-gray-500 leading-relaxed mb-6">
                After working closely with founders, CEOs, and investors, Ellen identified a recurring gap: fast-growing entrepreneurs lacked strategic, business-minded tax guidance aligned with how they actually build companies. That insight led to TaxAgent.US.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Founder of BrandTerra — 17-year global branding agency serving Heineken, Heinz, Ferrero & more",
                  "Pentawards winner for packaging design excellence",
                  "Speaker and author — personal branding framework adopted by 300+ entrepreneurs",
                  "Full entrepreneurial journey: zero to exit across food production, CPG, beauty & EdTech",
                  "Led and scaled teams of 100+ professionals in high-growth environments",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-gray-400">
                    <TriangleDecor variant="icon" className="mt-0.5 w-3.5 h-3.5 text-brand-green flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <a
                href="mailto:hello@taxagent.us"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-brand-green text-brand-black font-bold uppercase text-sm tracking-wider hover:bg-brand-green-light hover:shadow-[0_0_30px_rgba(91,186,71,0.5)] transition-all duration-300 hover:scale-[1.03]"
                style={{ clipPath: "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))" }}
              >
                Schedule a Free Consultation
                <TriangleDecor variant="icon" className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ DIAGONAL: dark → black ══════════ */}
      <DiagonalDivider from="#1c1c1c" to="#111111" />


      {/* ══════════ CTA ══════════ */}
      <VantaRings className="py-28 overflow-hidden">
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center animate-fade-in-up">
          <h2 className="font-display font-extrabold text-4xl md:text-5xl mb-6">
            Ready to Build a{" "}
            <span className="text-brand-green">Smarter</span>{" "}
            Tax Strategy?
          </h2>
          <p className="text-gray-500 text-lg mb-10 max-w-xl mx-auto">
            Whether you&rsquo;re launching your first startup or managing a multi-entity empire, we make tax work for your growth — not against it.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="mailto:hello@taxagent.us"
              className="group inline-flex items-center gap-2 px-8 py-3.5 bg-brand-green text-brand-black font-bold uppercase text-sm tracking-wider hover:bg-brand-green-light hover:shadow-[0_0_30px_rgba(91,186,71,0.5)] transition-all duration-300 hover:scale-[1.03]"
              style={{ clipPath: "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))" }}
            >
              Contact Us
              <TriangleDecor variant="icon" className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="https://taxagent.taxdome.com/login"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 border-2 border-brand-green/30 text-brand-green font-bold uppercase text-sm tracking-wider hover:bg-brand-green/10 hover:border-brand-green/60 transition-all duration-300"
              style={{ clipPath: "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))" }}
            >
              Client Portal Login
            </a>
          </div>
        </div>
      </VantaRings>
    </>
  );
}
