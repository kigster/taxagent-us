import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "TaxAgent.US | Corporate Tax Strategy for Founders & Startups",
  description:
    "TaxAgent.US is a tax strategy team for growing businesses, founders, and startups across all 50 states — including international cases, real estate, logistics, e-commerce, and tech.",
  keywords: [
    "tax strategy",
    "corporate tax",
    "startup tax",
    "business tax planning",
    "international tax",
    "real estate tax",
    "e-commerce tax",
    "tax preparation",
    "tax filing",
    "TCJA",
    "Section 174",
    "R&D tax credit",
    "SALT deduction",
    "qualified business income",
    "founder tax planning",
    "U.S. market entry",
    "cross-border tax",
    "TaxAgent",
    "Ellen Bond",
    "San Francisco tax advisor",
  ],
  openGraph: {
    title: "TaxAgent.US | Corporate Tax Strategy for Founders & Startups",
    description:
      "Tax strategy for growing businesses, founders, and startups across all 50 states.",
    url: "https://taxagent.us",
    siteName: "TaxAgent.US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Navbar />
        <main className="pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
