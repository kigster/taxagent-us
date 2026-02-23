import type { Metadata } from "next";
import TriangleDecor, { DiagonalDivider } from "@/components/TriangleDecor";

export const metadata: Metadata = {
  title: "Specializations | TaxAgent.US",
  description:
    "Industry-specific tax strategy for real estate, e-commerce, tech startups, logistics, and international businesses.",
};

const specializations = [
  {
    title: "Real Estate",
    tagline: "Build wealth through property — and keep more of it.",
    description:
      "Real estate is one of the most tax-advantaged asset classes in the U.S. tax code — but only if you structure it right. Ellen works with real estate investors, developers, and portfolio managers to capture every available deduction, deferral, and credit.",
    strategies: [
      "1031 like-kind exchanges for tax-deferred dispositions",
      "Cost segregation studies to accelerate depreciation on commercial and residential properties",
      "Opportunity Zone fund structuring for capital gains deferral and exclusion",
      "Passive activity loss planning and material participation analysis",
      "Real estate professional status (REPS) election strategy",
      "Short-term rental (STR) loophole planning and compliance",
    ],
  },
  {
    title: "E-Commerce",
    tagline: "Sell everywhere. File correctly. Pay only what you owe.",
    description:
      "Multi-channel sellers face a maze of nexus rules, marketplace facilitator laws, and inventory accounting questions. We simplify the complexity so you can focus on growth, not tax anxiety.",
    strategies: [
      "Economic nexus analysis across all 50 states post-Wayfair",
      "Sales tax registration, filing, and exemption certificate management",
      "Inventory costing methods (FIFO, LIFO, weighted average) for Amazon/Shopify sellers",
      "FBA inventory nexus and state-by-state exposure mapping",
      "Dropshipping and digital goods tax classification",
      "International VAT/GST compliance for cross-border e-commerce",
    ],
  },
  {
    title: "Tech & Startups",
    tagline: "From garage to growth stage — with a tax strategy built for speed.",
    description:
      "Startup founders think in runway, MRR, and dilution. Your tax advisor should too. We align tax strategy with your funding rounds, equity comp, and R&D cycles to protect cash and maximize incentives.",
    strategies: [
      "R&D tax credit calculation and documentation (Section 41)",
      "Section 174 R&D expense amortization planning and cash-flow modeling",
      "QSBS (Section 1202) exclusion — up to $10M in tax-free gain",
      "83(b) election filing for founders with restricted stock",
      "Stock option planning (ISOs vs. NSOs) and AMT analysis",
      "Convertible note and SAFE tax treatment guidance",
    ],
  },
  {
    title: "Logistics & Transportation",
    tagline: "Move freight. Manage fleet. Minimize tax.",
    description:
      "Whether you run a trucking company, freight brokerage, or last-mile delivery operation, the tax landscape for logistics is unique. We handle multi-state compliance, fuel credits, and asset depreciation strategy.",
    strategies: [
      "Bonus depreciation and Section 179 for fleet and equipment purchases",
      "Fuel tax credits and IFTA compliance optimization",
      "Multi-state apportionment and payroll factor analysis",
      "Per diem deductions for long-haul drivers",
      "Entity structuring for owner-operators vs. fleet companies",
      "Interstate commerce nexus and state tax filing requirements",
    ],
  },
  {
    title: "International Business",
    tagline: "Think globally. Comply locally. Pay strategically.",
    description:
      "International tax is where the biggest risks and biggest savings collide. Ellen navigates the intersection of U.S. and foreign tax law so you can operate across borders with confidence — and without double taxation.",
    strategies: [
      "Inbound structuring for foreign founders entering the U.S. market",
      "Outbound planning for U.S. companies expanding overseas",
      "GILTI, FDII, and Subpart F income analysis and planning",
      "Foreign tax credit optimization and treaty elections",
      "Transfer pricing documentation and intercompany agreements",
      "FBAR, FATCA, Form 5471, and Form 8865 compliance",
    ],
  },
];

export default function SpecializationsPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-brand-dark py-32 overflow-hidden">
        <TriangleDecor variant="large" className="absolute top-[15%] left-[4%] w-48 h-48 text-brand-green animate-triangle-float opacity-15" />
        <TriangleDecor className="absolute bottom-[10%] right-[3%] w-40 h-40 text-brand-green animate-chevron-pulse opacity-12" style={{ animationDelay: "3s" }} />

        <div className="absolute inset-0 bg-gradient-to-br from-brand-black/60 via-transparent to-brand-dark/40" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 animate-fade-in-up">
          <p className="text-brand-green font-bold text-xs uppercase tracking-[0.3em] mb-4 flex items-center gap-3">
            <span className="w-8 h-px bg-brand-green inline-block" />
            Industries We Serve
          </p>
          <h1 className="font-display font-extrabold text-5xl md:text-6xl mb-6">Specializations</h1>
          <p className="text-gray-400 text-lg max-w-2xl leading-relaxed">
            Every industry has its own tax code quirks, deductions, and traps. We specialize in the sectors where strategy matters most.
          </p>
        </div>
      </section>

      <DiagonalDivider from="#1c1c1c" to="#3a3a3a" />

      {/* Specializations */}
      <section className="relative bg-brand-slate py-20 overflow-hidden">
        <TriangleDecor variant="large" className="absolute -left-20 top-[20%] w-[350px] h-[350px] text-brand-green opacity-[0.03] rotate-180" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 space-y-10 stagger-children">
          {specializations.map((s) => (
            <div
              key={s.title}
              className="group relative bg-brand-mid/70 backdrop-blur-sm border border-white/[0.04] hover:border-brand-green/25 transition-all duration-500 overflow-hidden animate-fade-in-up card-angular"
            >
              {/* Green side accent */}
              <div className="absolute top-0 left-0 w-1 h-0 bg-brand-green transition-all duration-500 group-hover:h-full" />

              {/* Top accent bar */}
              <div className="h-[2px] bg-gradient-to-r from-brand-green/50 via-brand-green to-brand-green/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="p-8 md:p-10">
                <div className="flex flex-col md:flex-row md:items-start gap-6 mb-8">
                  <div className="flex-shrink-0 w-14 h-14 border border-brand-green/20 flex items-center justify-center group-hover:border-brand-green/50 group-hover:bg-brand-green/5 transition-all duration-300" style={{ clipPath: "polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))" }}>
                    <TriangleDecor variant="icon" className="w-7 h-7 text-brand-green" />
                  </div>
                  <div>
                    <h2 className="font-display font-bold text-2xl md:text-3xl group-hover:text-brand-green transition-colors duration-300">
                      {s.title}
                    </h2>
                    <p className="text-brand-green/60 text-sm font-semibold mt-1">{s.tagline}</p>
                  </div>
                </div>

                <p className="text-gray-500 leading-relaxed mb-8 max-w-3xl">{s.description}</p>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-gray-600 mb-4">Key Strategies</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {s.strategies.map((st) => (
                      <div key={st} className="flex items-start gap-3">
                        <TriangleDecor variant="icon" className="mt-0.5 w-3.5 h-3.5 text-brand-green flex-shrink-0" />
                        <span className="text-sm text-gray-400">{st}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <DiagonalDivider from="#3a3a3a" to="#111111" flip />

      {/* CTA */}
      <section className="relative bg-brand-black py-24 overflow-hidden">
        <TriangleDecor className="absolute top-[20%] right-[10%] w-28 h-28 text-brand-green opacity-10 animate-triangle-float" />

        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center animate-fade-in-up">
          <h2 className="font-display font-extrabold text-3xl md:text-4xl mb-6">
            Don&rsquo;t See Your Industry?
          </h2>
          <p className="text-gray-500 mb-8">
            We work with businesses of all types and complexities. If your industry isn&rsquo;t listed, reach out — chances are we&rsquo;ve handled it before.
          </p>
          <a
            href="mailto:hello@taxagent.us"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-brand-green text-brand-black font-bold uppercase text-sm tracking-wider hover:bg-brand-green-light hover:shadow-[0_0_30px_rgba(91,186,71,0.5)] transition-all duration-300 hover:scale-[1.03]"
            style={{ clipPath: "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))" }}
          >
            Get in Touch
            <TriangleDecor variant="icon" className="w-4 h-4" />
          </a>
        </div>
      </section>
    </>
  );
}
