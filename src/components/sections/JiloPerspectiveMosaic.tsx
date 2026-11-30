"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageSquare, Sparkles } from "lucide-react";
import { ProcurementTenderModal } from "@/components/leads/ProcurementTenderModal";

interface MosaicTile {
  id: string;
  image: string;
  title: string;
  category: string;
}

const MOSAIC_TILES_ROW1: MosaicTile[] = [
  { id: "tile-1", image: "/images/products/alleppey-finger-turmeric.jpg", title: "Alleppey Finger Turmeric", category: "Spices" },
  { id: "tile-2", image: "/images/products/nashik-red-onion.jpg", title: "Nashik Export Red Onions", category: "Vegetables" },
  { id: "tile-3", image: "/images/products/ratnagiri-alphonso-mango.jpg", title: "GI Ratnagiri Alphonso", category: "Fruits" },
  { id: "tile-4", image: "/images/mosaic/mosaic-hplc-lab-testing.jpg", title: "HPLC Curcumin Assay", category: "Testing" },
  { id: "tile-5", image: "/images/products/tellicherry-black-pepper.jpg", title: "Malabar TGSEB Pepper", category: "Spices" },
  { id: "tile-6", image: "/images/products/tender-green-okra.jpg", title: "Pre-Cooled Tender Okra", category: "Vegetables" },
  { id: "tile-7", image: "/images/products/bhagwa-pomegranate.jpg", title: "Bhagwa Ruby Pomegranates", category: "Fruits" },
];

const MOSAIC_TILES_ROW2: MosaicTile[] = [
  { id: "tile-8", image: "/images/mosaic/mosaic-pesticide-residue-test.jpg", title: "LC-MS Pesticide Screening", category: "Testing" },
  { id: "tile-9", image: "/images/products/guntur-red-chilli.jpg", title: "Guntur S17 Red Chilli", category: "Spices" },
  { id: "tile-10", image: "/images/products/g4-green-chilli.jpg", title: "Class AAA Green Chillies", category: "Vegetables" },
  { id: "tile-11", image: "/images/products/cavendish-green-banana.jpg", title: "Export Cavendish Bananas", category: "Fruits" },
  { id: "tile-12", image: "/images/sections/jilo-turmeric-sorting.jpg", title: "Optical Laser QC Scan", category: "Testing" },
  { id: "tile-13", image: "/images/mosaic/mosaic-cardamom-cloves.jpg", title: "Malabar Cardamom & Cloves", category: "Spices" },
  { id: "tile-14", image: "/images/products/moringa-drumsticks.jpg", title: "Fresh Moringa Drumsticks", category: "Vegetables" },
];

const MOSAIC_TILES_ROW3: MosaicTile[] = [
  { id: "tile-15", image: "/images/mosaic/mosaic-fresh-guava-grapes.jpg", title: "Thompson Grapes & Guava", category: "Fruits" },
  { id: "tile-16", image: "/images/mosaic/mosaic-brix-moisture-qc.jpg", title: "Digital Brix & Moisture QC", category: "Testing" },
  { id: "tile-17", image: "/images/mosaic/mosaic-nutmeg-ginger-spice.jpg", title: "Whole Ginger, Nutmeg & Saffron", category: "Spices" },
  { id: "tile-18", image: "/images/mosaic/mosaic-fresh-veggies-assorted.jpg", title: "Hydro-Cooled Greens & Corn", category: "Vegetables" },
  { id: "tile-19", image: "/images/sections/luxury-exotic-fruits.jpg", title: "Tropical Orchard Selection", category: "Fruits" },
  { id: "tile-20", image: "/images/mosaic/mosaic-cumin-coriander.jpg", title: "Cumin & Coriander Seeds", category: "Spices" },
  { id: "tile-21", image: "/images/sections/luxury-fresh-produce.jpg", title: "Assorted Farm-Fresh Harvest", category: "Vegetables" },
];

export function JiloPerspectiveMosaic() {
  const [isTenderOpen, setIsTenderOpen] = useState(false);

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      "Hello ATLANTA Import and Export Trade Desk, I am looking to procure export agricultural commodities and verify current shipping schedules."
    );
    window.open(`https://wa.me/919876543210?text=${text}`, "_blank");
  };

  return (
    <section className="relative pt-20 sm:pt-28 pb-0 bg-transparent overflow-hidden font-sans border-t border-white/15">
      {/* Ambient background glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#0284C7]/15 blur-[140px] pointer-events-none rounded-full" />

      {/* ── Section Header ── */}
      <div className="max-w-4xl mx-auto px-4 text-center mb-10 relative z-20">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0E333C]/80 border border-[#C17B58]/50 backdrop-blur-xl mb-4">
          <Sparkles className="w-3.5 h-3.5 text-[#C17B58]" />
          <span className="text-[11px] font-sans font-semibold uppercase tracking-[0.2em] text-[#C17B58]">
            Visual Cargo Provenance
          </span>
        </div>
        <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl text-white font-normal tracking-tight">
          Harvest-to-Lab Export Gallery
        </h2>
        <p className="text-slate-200 text-xs sm:text-sm md:text-base max-w-2xl mx-auto mt-3 font-light leading-relaxed">
          Showcasing single-origin Indian spices, hydro-cooled vegetables, tropical fruits, and accredited HPLC and residue laboratory verification.
        </p>
      </div>

      {/* ── Panoramic Visual Exhibition Seamlessly Flowing into Footer (Zero Dead Gap) ── */}
      <div className="relative w-full overflow-hidden pt-4 pb-0 -mb-2">
        
        {/* Subtle Angle Container extending directly into Footer */}
        <div
          className="flex flex-col gap-4 sm:gap-6 w-[120%] -ml-[10%] will-change-transform"
          style={{ transform: "rotate(-3.5deg) scale(1.05) translateY(24px)" }}
        >
          {/* Row 1: Forward Gliding Gallery Track */}
          <div className="flex gap-4 sm:gap-6 w-max animate-glide hover:[animation-play-state:paused]">
            {[...MOSAIC_TILES_ROW1, ...MOSAIC_TILES_ROW1].map((tile, i) => (
              <div
                key={`r1-${tile.id}-${i}`}
                className="group relative w-56 sm:w-68 lg:w-76 h-36 sm:h-44 lg:h-48 rounded-2xl sm:rounded-3xl overflow-hidden border border-white/20 bg-[#164A55]/80 shadow-2xl transition-all duration-500 hover:border-[#C17B58] hover:scale-[1.04] shrink-0 cursor-pointer"
              >
                <Image
                  src={tile.image}
                  alt={tile.title}
                  fill
                  sizes="(max-width: 640px) 240px, 320px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 brightness-[0.9] group-hover:brightness-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                <div className="absolute bottom-3 left-3 right-3 z-10 transition-transform duration-300 group-hover:-translate-y-1">
                  <span className="text-[9px] uppercase font-bold tracking-widest text-[#C17B58] block truncate">
                    {tile.category}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-white block truncate leading-tight mt-0.5">
                    {tile.title}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Row 2: Reverse Gliding Gallery Track */}
          <div
            className="flex gap-4 sm:gap-6 w-max hover:[animation-play-state:paused]"
            style={{
              animation: "glideAnimation 42s linear infinite reverse",
            }}
          >
            {[...MOSAIC_TILES_ROW2, ...MOSAIC_TILES_ROW2].map((tile, i) => (
              <div
                key={`r2-${tile.id}-${i}`}
                className="group relative w-56 sm:w-68 lg:w-76 h-36 sm:h-44 lg:h-48 rounded-2xl sm:rounded-3xl overflow-hidden border border-white/20 bg-[#164A55]/80 shadow-2xl transition-all duration-500 hover:border-[#C17B58] hover:scale-[1.04] shrink-0 cursor-pointer"
              >
                <Image
                  src={tile.image}
                  alt={tile.title}
                  fill
                  sizes="(max-width: 640px) 240px, 320px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 brightness-[0.9] group-hover:brightness-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                <div className="absolute bottom-3 left-3 right-3 z-10 transition-transform duration-300 group-hover:-translate-y-1">
                  <span className="text-[9px] uppercase font-bold tracking-widest text-emerald-300 block truncate">
                    {tile.category}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-white block truncate leading-tight mt-0.5">
                    {tile.title}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Row 3: Forward Gliding Gallery Track for Deep Perspective */}
          <div
            className="flex gap-4 sm:gap-6 w-max hover:[animation-play-state:paused]"
            style={{
              animation: "glideAnimation 38s linear infinite",
            }}
          >
            {[...MOSAIC_TILES_ROW3, ...MOSAIC_TILES_ROW3].map((tile, i) => (
              <div
                key={`r3-${tile.id}-${i}`}
                className="group relative w-56 sm:w-68 lg:w-76 h-36 sm:h-44 lg:h-48 rounded-2xl sm:rounded-3xl overflow-hidden border border-white/20 bg-[#164A55]/80 shadow-2xl transition-all duration-500 hover:border-[#C17B58] hover:scale-[1.04] shrink-0 cursor-pointer"
              >
                <Image
                  src={tile.image}
                  alt={tile.title}
                  fill
                  sizes="(max-width: 640px) 240px, 320px"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 brightness-[0.9] group-hover:brightness-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                <div className="absolute bottom-3 left-3 right-3 z-10 transition-transform duration-300 group-hover:-translate-y-1">
                  <span className="text-[9px] uppercase font-bold tracking-widest text-[#C17B58] block truncate">
                    {tile.category}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-white block truncate leading-tight mt-0.5">
                    {tile.title}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Seamless Multi-Layer Edge Vignettes (Melts cleanly into surrounding sections) ── */}
        <div className="absolute top-0 inset-x-0 h-20 bg-gradient-to-b from-[#061820] via-[#061820]/60 to-transparent pointer-events-none z-10" />
        <div className="absolute bottom-0 inset-x-0 h-14 bg-gradient-to-t from-[#061820]/90 to-transparent pointer-events-none z-10" />
        <div className="absolute left-0 inset-y-0 w-16 sm:w-28 bg-gradient-to-r from-[#061820] via-[#061820]/60 to-transparent pointer-events-none z-10" />
        <div className="absolute right-0 inset-y-0 w-16 sm:w-28 bg-gradient-to-l from-[#061820] via-[#061820]/60 to-transparent pointer-events-none z-10" />

        {/* ── Floating Center Frosted Call to Actions (Level Upright, Matching Image 1) ── */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3.5 z-20 pointer-events-none p-4">
          <Link
            href="/products"
            className="pointer-events-auto px-8 py-3.5 rounded-full bg-gradient-to-r from-[#D68C66] to-[#C17B58] hover:brightness-110 text-white font-sans font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-[0_15px_40px_rgba(193,123,88,0.45)] flex items-center gap-2.5 cursor-pointer hover:scale-105 active:scale-95"
          >
            <span>EXPLORE COMMODITIES</span>
            <ArrowRight className="w-4 h-4 text-white" />
          </Link>

          <button
            type="button"
            onClick={handleWhatsApp}
            className="pointer-events-auto px-8 py-3.5 rounded-full bg-[#061820]/90 hover:bg-[#061820] backdrop-blur-2xl border border-white/25 hover:border-[#C17B58]/70 text-white font-sans font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-2xl flex items-center gap-2.5 cursor-pointer hover:scale-105 active:scale-95"
          >
            <MessageSquare className="w-4 h-4 text-[#C17B58]" />
            <span>CHAT WITH US</span>
          </button>
        </div>

      </div>

      {/* Global RFQ Tender Modal */}
      <ProcurementTenderModal
        isOpen={isTenderOpen}
        onClose={() => setIsTenderOpen(false)}
      />
    </section>
  );
}
