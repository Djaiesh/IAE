import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Indian Spices, Fresh Fruits & Vegetables Export Catalogue | ATLANTA",
  description:
    "Explore certified Indian agro-commodities for global export: Alleppey finger turmeric (curcumin 5%+), Malabar black pepper, Guntur chillies, Nashik red onions, Ratnagiri Alphonso mangoes, and Cavendish bananas. APEDA certified with cold chain sea freight.",
  keywords: [
    "Indian spice exporter",
    "fresh fruit exporter India",
    "fresh vegetable exporter India",
    "bulk spices supplier",
    "APEDA registered exporter",
    "Nashik red onion export",
    "Alphonso mango exporter",
    "Cavendish banana export",
    "curcumin 5% turmeric bulk",
    "Guntur Teja chilli export",
    "Malabar black pepper TGSEB",
    "cold chain sea freight agro export",
  ],
  openGraph: {
    title: "Certified Indian Spices, Fresh Fruits & Vegetables Catalogue | ATLANTA Export",
    description:
      "Direct farmgate sourcing, lab-certified MRL compliance, and containerized ocean freight for global food manufacturers, wholesalers, and importers.",
    type: "website",
  },
};

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
