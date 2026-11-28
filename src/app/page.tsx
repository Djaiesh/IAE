"use client";

import React, { useRef } from "react";
import { ShipScrollAnimation } from "@/components/motion/ShipScrollAnimation";
import { UnitedGlobeSection } from "@/components/sections/UnitedGlobeSection";
import { JiloMovingCommodityCards } from "@/components/sections/JiloMovingCommodityCards";
import { QualityTrustSection } from "@/components/sections/QualityTrustSection";
import { JiloPerspectiveMosaic } from "@/components/sections/JiloPerspectiveMosaic";

export default function HomePage() {
  const nextSectionRef = useRef<HTMLElement>(null);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Which agricultural commodities does ATLANTA export from India?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "ATLANTA Import and Export specializes in single-origin spices (Alleppey finger turmeric with 5.0%+ curcumin, Malabar TGSEB black pepper, Guntur stemless chillies), hydro-cooled fresh vegetables (Nashik red onions, G4 chillies, tender okra), and Global-GAP certified fruits (Ratnagiri Alphonso mangoes, Cavendish bananas, Bhagwa pomegranates).",
        },
      },
      {
        "@type": "Question",
        name: "Are ATLANTA's export shipments APEDA and FSSAI certified?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. ATLANTA is registered with APEDA (Ministry of Commerce and Industry) and licensed by FSSAI for central food exports. Every shipment includes certified phytosanitary clearance, SGS/Eurofins laboratory inspection, and Certificate of Origin.",
        },
      },
      {
        "@type": "Question",
        name: "What Incoterms are available for commercial import contracts?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We provide commercial supply contracts under CIF (Cost, Insurance & Freight), FOB (Indian seaports: JNPT Mumbai, Mundra, and Chennai), CFR, and DAP in 20ft dry containers and 40ft High-Cube Controlled Atmosphere (CA) reefers.",
        },
      },
      {
        "@type": "Question",
        name: "How does ATLANTA prevent spoilage during long sea transits?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We operate dedicated packhouse pre-cooling bays, modified atmosphere packaging (MAP), ethylene-scrubbed marine reefers, and real-time satellite IoT temperature logging across the entire voyage.",
        },
      },
    ],
  };

  return (
    <>
      {/* Schema.org FAQPage Structured Data for Google SERP Accordions */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* 01 — Scroll-Driven Ship Sequence Hero with Seamless Next Section Transition */}
      <ShipScrollAnimation nextSectionRef={nextSectionRef} />

      {/* 02 — 3D Global Logistics Globe with Industrial Typography (Matching Reference) */}
      <UnitedGlobeSection ref={nextSectionRef} />

      {/* 03 — Continuous Smooth Moving Commodity Exhibition with Dynamic Per-Item Quotes */}
      <JiloMovingCommodityCards />

      {/* 04 — Scientific Quality Standards & Accreditations (HPLC, MRL, Reefer Telemetry) */}
      <QualityTrustSection />

      {/* 05 — Sovereign Agro-Export Mosaic Gallery (Directly above footer, matching Image 1) */}
      <JiloPerspectiveMosaic />
    </>
  );
}
