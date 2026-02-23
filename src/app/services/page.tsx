import type { Metadata } from "next";
import TriangleDecor, { DiagonalDivider } from "@/components/TriangleDecor";

export const metadata: Metadata = {
  title: "Services | TaxAgent.US",
  description:
    "Tax strategy, preparation, filing, U.S. market entry, and international tax services for founders and growing businesses.",
};

const services = [
  {
    title: "Tax Strategy & Planning",
    description:
      "We don't just file returns — we engineer tax outcomes. Our proactive planning integrates with your business model, growth timeline, and funding strategy to minimize liability across every stage.",
    features: [
      "Entity selection & restructuring (LLC, S-Corp, C-Corp, partnerships)",
      "Multi-year tax projections aligned with your financial roadmap",
      "Quarterly estimated-tax planning to avoid surprises",
      "State tax optimization — choosing the right jurisdictions",
      "Exit & acquisition tax planning",
      "Coordination with CFOs, attorneys, and wealth advisors",
    ],
  },
  {
    title: "Tax Preparation & Filing",
    description:
      "Accurate, on-time filings that reflect the full complexity of your business. We handle multi-entity structures, pass-throughs, partnerships, and personal returns — all under one roof.",
    features: [
      "Individual (1040), partnership (1065), S-Corp (1120-S), C-Corp (1120)",
      "Multi-state filing with proper apportionment",
      "Amended returns and prior-year catch-up",
      "K-1 analysis and reconciliation",
      "Estimated tax voucher preparation",
      "IRS notice response and audit support",
    ],
  },
  {
    title: "U.S. Market Entry & Expansion",
    description:
      "Entering the U.S. market is exciting — and tax-complex. We help international founders set up tax-efficient structures from day one, so you're never caught off guard by nexus, withholding, or treaty issues.",
    features: [
      "EIN registration and entity formation (all 50 states)",
      "Choice-of-entity analysis for foreign founders",
      "ITIN support for non-resident individuals",
      "State nexus analysis and sales tax registration",
      "Treaty-based tax position elections",
      "Ongoing compliance for U.S.-based operations",
    ],
  },
  {
    title: "International Taxes",
    description:
      "Cross-border tax is where complexity meets opportunity. We navigate the rules so you can operate globally without leaving money on the table — or triggering penalties.",
    features: [
      "GILTI, FDII, and Subpart F income planning",
      "Foreign tax credit optimization",
      "Transfer pricing documentation",
      "FBAR and FATCA reporting",
      "Expatriation and pre-immigration tax planning",
      "Inbound/outbound investment structuring",
    ],
  },
  {
    title: "Business Advisory",
    description:
      "Tax strategy doesn't exist in a vacuum. We advise on the business decisions that drive your tax outcome — from entity design to compensation structure to investor readiness.",
    features: [
      "Reasonable compensation studies (S-Corp owners)",
      "Equity compensation planning (ISOs, NSOs, RSUs)",
      "Retirement plan strategy (SEP, Solo 401(k), Defined Benefit)",
      "Qualified Small Business Stock (QSBS) exclusion planning",
      "Cost segregation and accelerated depreciation",
      "Opportunity Zone fund structuring",
    ],
  },
  {
    title: "Compliance & Reporting",
    description:
      "Stay on the right side of every filing deadline, disclosure requirement, and regulatory change — especially the new Beneficial Ownership Information (BOI) rules under the Corporate Transparency Act.",
    features: [
      "BOI / Corporate Transparency Act compliance",
      "Annual report and registered agent coordination",
      "State franchise tax and gross receipts filings",
      "Sales & use tax compliance support",
      "Payroll tax reconciliation",
      "1099 reporting and backup withholding",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-brand-dark py-32 overflow-hidden">
        <TriangleDecor variant="large" className="absolute top-[10%] right-[5%] w-56 h-56 text-brand-green animate-triangle-float opacity-20" />
        <TriangleDecor className="absolute bottom-[15%] left-[3%] w-36 h-36 text-brand-green animate-chevron-pulse opacity-10" style={{ animationDelay: "2s" }} />

        <div className="absolute inset-0 bg-gradient-to-br from-brand-black/60 via-transparent to-brand-dark/40" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 animate-fade-in-up">
          <p className="text-brand-green font-bold text-xs uppercase tracking-[0.3em] mb-4 flex items-center gap-3">
            <span className="w-8 h-px bg-brand-green inline-block" />
            What We Do
          </p>
          <h1 className="font-display font-extrabold text-5xl md:text-6xl mb-6">Our Services</h1>
          <p className="text-gray-400 text-lg max-w-2xl leading-relaxed">
            From strategic planning to day-of filing, we handle the full tax lifecycle for entrepreneurs, startups, and businesses of any complexity.
          </p>
        </div>
      </section>

      <DiagonalDivider from="#1c1c1c" to="#3a3a3a" />

      {/* Services */}
      <section className="relative bg-brand-slate py-20 overflow-hidden">
        <TriangleDecor variant="large" className="absolute -right-24 top-1/3 w-[400px] h-[400px] text-brand-green opacity-[0.03]" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 space-y-8 stagger-children">
          {services.map((s, i) => (
            <div
              key={s.title}
              className="group relative bg-brand-mid/70 backdrop-blur-sm border border-white/[0.04] hover:border-brand-green/25 transition-all duration-500 hover:shadow-[0_0_50px_rgba(91,186,71,0.06)] animate-fade-in-up card-angular"
            >
              {/* Green side accent */}
              <div className="absolute top-0 left-0 w-1 h-0 bg-brand-green transition-all duration-500 group-hover:h-full" />

              <div className="p-8 md:p-10">
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  <div className="flex-shrink-0 w-14 h-14 border border-brand-green/20 flex items-center justify-center text-brand-green font-display font-extrabold text-lg group-hover:border-brand-green/50 group-hover:bg-brand-green/5 transition-all duration-300" style={{ clipPath: "polygon(0 0, calc(100% - 8px) 0, 100% 8px, 100% 100%, 8px 100%, 0 calc(100% - 8px))" }}>
                    {String(i + 1).padStart(2, "0")}
                  </div>

                  <div className="flex-1">
                    <h2 className="font-display font-bold text-2xl md:text-3xl mb-4 group-hover:text-brand-green transition-colors duration-300">
                      {s.title}
                    </h2>
                    <p className="text-gray-500 leading-relaxed mb-6">{s.description}</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {s.features.map((f) => (
                        <div key={f} className="flex items-start gap-3">
                          <TriangleDecor variant="icon" className="mt-0.5 w-3.5 h-3.5 text-brand-green flex-shrink-0" />
                          <span className="text-sm text-gray-400">{f}</span>
                        </div>
                      ))}
                    </div>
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
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center animate-fade-in-up">
          <h2 className="font-display font-extrabold text-3xl md:text-4xl mb-6">
            Not Sure Which Service You Need?
          </h2>
          <p className="text-gray-500 mb-8">
            Book a free 30-minute call. We&rsquo;ll assess your situation and map out a strategy — no obligation.
          </p>
          <a
            href="mailto:hello@taxagent.us"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-brand-green text-brand-black font-bold uppercase text-sm tracking-wider hover:bg-brand-green-light hover:shadow-[0_0_30px_rgba(91,186,71,0.5)] transition-all duration-300 hover:scale-[1.03]"
            style={{ clipPath: "polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px))" }}
          >
            Schedule Your Free Call
            <TriangleDecor variant="icon" className="w-4 h-4" />
          </a>
        </div>
      </section>
    </>
  );
}
