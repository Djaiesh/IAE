import React from "react";
import Link from "next/link";
import Image from "next/image";
import { PageHeroVideo } from "@/components/media/PageHeroVideo";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import {
  ShieldCheck,
  Warehouse,
  Globe,
  ArrowRight,
  Anchor,
  CheckCircle2,
  Compass,
  Target,
  FileCheck2,
  Building2,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About ATLANTA EXPORTS | IEC, GST, APEDA, Coconut Board & MSME Certified",
  description:
    "Learn about ATLANTA EXPORTS (ATLANTA Import and Export), a Government of India IEC, GST, APEDA, Coconut Development Board, and MSME registered agricultural export house based in Chidambaram, Tamil Nadu.",
  keywords: [
    "ATLANTA EXPORTS Chidambaram",
    "APEDA certified exporter Tamil Nadu",
    "Coconut Development Board registered exporter",
    "MSME agro export India",
    "DGFT IEC registered spice vegetable exporter",
    "Indian agricultural export company",
  ],
};

export default function AboutPage() {
  const milestones = [
    {
      year: "Jun 2024",
      title: "DGFT Importer-Exporter Code (IEC: JXSPS8773N)",
      description:
        "Officially licensed by the Directorate General of Foreign Trade (Addl. DGFT Chennai) under Ministry of Commerce & Industry to execute global B2B agricultural exports.",
    },
    {
      year: "Jul 2024",
      title: "GST Registration & Regulatory Onboarding",
      description:
        "Registered under Form GST REG-06 (GSTIN: 33JXSPS8773N1ZZ) for ATLANTA EXPORTS at Chidambaram, Tamil Nadu, establishing full tax and export invoice compliance.",
    },
    {
      year: "2024–2025",
      title: "APEDA, Coconut Development Board & MSME Accreditation",
      description:
        "Onboarded across APEDA (horticulture & agro commodities), Coconut Development Board (CDB), and Ministry of MSME Udyam registration to widen certified product categories.",
    },
    {
      year: "2025+",
      title: "Direct Farm-to-Port Cold Chain & Global Seaport Corridors",
      description:
        "Scaled direct farmgate sourcing across Tamil Nadu, Maharashtra, Andhra Pradesh, and Kerala with lab-verified spice, vegetable, coconut, and tropical fruit dispatches.",
    },
  ];

  const { legalRegistrations, visionAndMission, complianceCertifications } = SITE_CONFIG;

  return (
    <div className="bg-transparent text-cream min-h-screen relative z-10">
      {/* 1. Cinematic Dedicated Page Hero Video */}
      <PageHeroVideo
        videoSrc="/video/about_page_video.mp4"
        badgeIcon={<Anchor className="w-3.5 h-3.5 text-saffron" />}
        badgeText={`${SITE_CONFIG.brandMark} • Corporate Profile, Vision & Credentials`}
        title="Bridging Provenance Fields With"
        highlightedTitle="Global Deep-Water Seaports"
        description={`${SITE_CONFIG.name} (${legalRegistrations.tradeName}) — ${SITE_CONFIG.tagline}. Registered at Chidambaram, Cuddalore, Tamil Nadu with full DGFT IEC, GST, APEDA, Coconut Board, and MSME export credentials.`}
        breadcrumbs={[{ label: "About" }]}
        metrics={[
          { value: "2024", label: "IEC & GST Registered" },
          { value: "5 Boards", label: "Govt. Accreditations" },
          { value: "100%", label: "Farm-to-Port Traceability" },
          { value: "Tamil Nadu", label: "Chidambaram · Chennai Corridor" },
        ]}
        primaryCtaText="Explore Export Process"
        primaryCtaHref="/export-process"
        secondaryCtaText="Contact Trade Desk"
        secondaryCtaHref="/contact"
      />

      <div className="py-12 sm:py-20 max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">

        {/* 2. Vision & Mission Showcase (Realistic & Export-Focused) */}
        <div className="mb-20 sm:mb-28" data-reveal="up">
          <div className="max-w-2xl mb-10">
            <span className="eyebrow block mb-2 text-saffron">Purpose & Direction</span>
            <h2 className="section-title text-cream">
              Our Vision &amp; Mission
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
            {/* Vision Card */}
            <div className="lg:col-span-5 glass rounded-3xl sm:rounded-4xl p-6 sm:p-10 border border-[#C17B58]/35 bg-gradient-to-br from-[#0E333C]/90 to-[#061820]/95 flex flex-col justify-between shadow-float">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#C17B58]/15 border border-[#C17B58]/40 flex items-center justify-center text-[#C17B58] mb-6">
                  <Compass className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-[#C17B58] font-bold block mb-2">
                  Our Vision
                </span>
                <h3 className="font-display text-2xl sm:text-3xl text-white font-normal leading-snug mb-4">
                  Transparent Farm-Direct Trade Across Borders
                </h3>
                <p className="font-sans text-sm sm:text-base text-slate-200 font-light leading-relaxed">
                  {visionAndMission.vision}
                </p>
              </div>
              <div className="mt-8 pt-4 border-t border-white/10 text-xs font-mono text-[#C17B58]">
                {legalRegistrations.tradeName} · Tamil Nadu, India
              </div>
            </div>

            {/* Mission Card */}
            <div className="lg:col-span-7 glass rounded-3xl sm:rounded-4xl p-6 sm:p-10 border border-white/15 flex flex-col justify-between shadow-float">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center text-emerald-400 shrink-0">
                    <Target className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400 font-bold block">
                      Our Mission
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl text-white font-normal">
                      Consistent Quality, Verified Paperwork, Fair Origin
                    </h3>
                  </div>
                </div>

                <p className="font-sans text-xs sm:text-sm text-slate-300 font-light leading-relaxed mb-6">
                  {visionAndMission.missionHeadline}
                </p>

                <div className="space-y-4">
                  {visionAndMission.missionPoints.map((point, idx) => (
                    <div
                      key={point.title}
                      className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-start gap-3.5"
                    >
                      <span className="w-7 h-7 rounded-full bg-[#C17B58]/20 border border-[#C17B58]/40 text-[#C17B58] font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        0{idx + 1}
                      </span>
                      <div>
                        <h4 className="font-sans text-sm font-semibold text-white mb-1">
                          {point.title}
                        </h4>
                        <p className="font-sans text-xs text-slate-300 font-light leading-relaxed">
                          {point.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Editorial Company Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-24 sm:mb-28">
          <div className="lg:col-span-6 space-y-6 font-sans text-sm sm:text-base text-foam/80 font-light leading-relaxed" data-reveal="right">
            <span className="eyebrow text-saffron block mb-1">Our Origins & Purpose</span>
            <h2 className="font-display text-2xl sm:text-4xl text-cream font-normal leading-tight">
              An Ocean-First Export Philosophy
            </h2>
            <p>
              Perishable agricultural cargo and volatile aromatic spices demand an entirely different standard of logistical care than standard dry containerized freight. The transit from origin harvest fields across the Indian Ocean to northern European or Gulf berths represents a rigorous biological trial.
            </p>
            <p>
              We founded our operations upon an unwavering premise: complete end-to-end custody. By establishing packing operations within hours of prime farmgates and securing priority berths at Chennai, Ennore, and JNPT, we bridge the gap between smallholder agricultural excellence and multinational food processors.
            </p>
            <p>
              Every consignment is backed by independent ISO 17025 accredited laboratory assays, phytosanitary clearances, and continuous temperature records.
            </p>

            <div className="p-6 rounded-3xl glass-saffron border border-saffron/30 text-xs font-sans text-foam/90 space-y-2">
              <span className="text-[#C17B58] font-bold uppercase tracking-wider block">
                The ATLANTA Standard of Provenance:
              </span>
              <p className="leading-relaxed">
                We maintain direct farm-level contracts with certified grower clusters, enforcing strict pre-harvest withholding intervals (PHI) to guarantee zero violation of European and North American Maximum Residue Limits.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6" data-reveal="left">
            <div className="relative rounded-4xl overflow-hidden aspect-[4/3] shadow-float border border-white/10 group">
              <Image
                src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80"
                alt="Container ship and coastal cold hub port terminal"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-abyss/90 via-transparent to-black/20" />
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-3xl bg-abyss/90 backdrop-blur-xl border border-white/15 text-xs font-sans">
                <span className="text-saffron font-bold block mb-1">
                  Coastal Reefer Hub Infrastructure
                </span>
                <span className="text-foam/75 leading-relaxed block">
                  Direct connection with Nhava Sheva (JNPT) and Mundra container berths with 24/7 auxiliary cold-chain electricity plug-in bays.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Handling Capabilities & Physical Assets */}
        <div className="mb-28">
          <div className="max-w-2xl mb-12" data-reveal="up">
            <span className="eyebrow block mb-3 text-saffron">Physical Operations</span>
            <h2 className="section-title text-cream">
              Handling Capabilities & Infrastructure
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-stagger>
            <div className="glass glass-hover rounded-4xl p-8 border border-white/10 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mb-6 shadow-md">
                  <Warehouse className="w-6 h-6 text-[#C17B58]" />
                </div>
                <h3 className="card-title text-cream mb-2 font-medium">Central Packhouse Hub</h3>
                <p className="font-sans text-xs sm:text-sm text-foam/75 leading-relaxed font-light">
                  45,000 sq.ft. facility in the Nashik agro processing corridor equipped with multi-stage air washers, optical color sorting lines, and Banavac vacuum packing systems.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 text-xs font-sans text-[#C17B58] font-semibold">
                MIDC Dindori, Maharashtra
              </div>
            </div>

            <div className="glass glass-hover rounded-4xl p-8 border border-white/10 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mb-6 shadow-md">
                  <Anchor className="w-6 h-6 text-[#C17B58]" />
                </div>
                <h3 className="card-title text-cream mb-2 font-medium">Port Terminal Staging</h3>
                <p className="font-sans text-xs sm:text-sm text-foam/75 leading-relaxed font-light">
                  Pre-allocated electrical plug-in berths at JNPT Nhava Sheva and Mundra, enabling unbroken refrigeration during customs seals and vessel hold placement.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 text-xs font-sans text-[#C17B58] font-semibold">
                JNPT & Mundra Corridors
              </div>
            </div>

            <div className="glass glass-hover rounded-4xl p-8 border border-white/10 flex flex-col justify-between">
              <div>
                <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mb-6 shadow-md">
                  <ShieldCheck className="w-6 h-6 text-emerald-400" />
                </div>
                <h3 className="card-title text-cream mb-2 font-medium">Analytical Lab Assay</h3>
                <p className="font-sans text-xs sm:text-sm text-foam/75 leading-relaxed font-light">
                  Equipped with digital NIR moisture analysers, ASTA extractors, and calibrated testing protocols for piperine and curcumin bioactive quantification.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/10 text-xs font-sans text-white font-semibold">
                ISO 17025 Compliant Screening
              </div>
            </div>
          </div>
        </div>

        {/* 4. Timeline of Milestones */}
        <div className="mb-28" data-reveal="up">
          <div className="max-w-2xl mb-12">
            <span className="eyebrow block mb-3 text-saffron">Evolutionary Journey</span>
            <h2 className="section-title text-cream">
              Milestones in Global Agro-Logistics
            </h2>
            <p className="font-sans text-sm text-foam/75 font-light mt-3">
              Key milestones from statutory export licensing to farm-direct international shipments.
            </p>
          </div>

          <div className="relative border-l border-white/15 ml-3 sm:ml-8 pl-5 sm:pl-10 space-y-8 sm:space-y-12">
            {milestones.map((m) => (
              <div key={m.year} className="relative group">
                {/* Milestone Node */}
                <div className="absolute -left-[27px] sm:-left-[47px] top-1 w-5 sm:w-6 h-5 sm:h-6 rounded-full bg-navy border-2 border-saffron flex items-center justify-center shadow-glow">
                  <div className="w-1.5 sm:w-2 h-1.5 sm:h-2 rounded-full bg-saffron" />
                </div>

                <div className="p-5 sm:p-8 rounded-3xl sm:rounded-4xl glass glass-hover border border-white/10 transition-all duration-300">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <span className="font-mono text-saffron text-sm font-bold bg-saffron/10 px-3 py-1 rounded-full border border-saffron/30">
                      {m.year}
                    </span>
                    <h3 className="font-display text-xl sm:text-2xl text-cream font-medium">
                      {m.title}
                    </h3>
                  </div>
                  <p className="font-sans text-xs sm:text-sm text-foam/80 font-light leading-relaxed">
                    {m.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 5. Statutory Credentials & Verified Export Registrations (1-Page Certificate Summary) */}
        <div className="glass rounded-3xl sm:rounded-4xl p-6 sm:p-10 lg:p-12 mb-20 border border-white/15 shadow-float" data-reveal="up">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/10">
            <div>
              <span className="eyebrow text-saffron block mb-1">Statutory Compliance &amp; Registrations</span>
              <h2 className="font-display text-2xl sm:text-3xl text-cream font-normal">
                Official Government Export Credentials
              </h2>
            </div>
            <span className="inline-flex items-center gap-2 text-xs font-sans font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 px-4 py-1.5 rounded-full self-start sm:self-auto">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Active Govt. Registered Exporter
            </span>
          </div>

          {/* Primary Legal Entity Summary Strip (GST Page 1 + IEC Page 1) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="p-4 rounded-2xl bg-[#061820]/85 border border-white/10">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase text-[#C17B58] mb-1">
                <Building2 className="w-3.5 h-3.5" />
                <span>Registered Trade Name</span>
              </div>
              <div className="text-sm font-semibold text-white">{legalRegistrations.tradeName}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                {legalRegistrations.constitution} · {legalRegistrations.legalName}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#061820]/85 border border-white/10">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase text-[#C17B58] mb-1">
                <FileCheck2 className="w-3.5 h-3.5" />
                <span>DGFT IEC Code</span>
              </div>
              <div className="text-sm font-mono font-bold text-white">{legalRegistrations.iecNumber}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                Issued {legalRegistrations.iecIssueDate} · Addl. DGFT Chennai
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#061820]/85 border border-white/10">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase text-[#C17B58] mb-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>GSTIN (Form GST REG-06)</span>
              </div>
              <div className="text-sm font-mono font-bold text-white">{legalRegistrations.gstin}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">
                Effective {legalRegistrations.gstIssueDate} · Regular
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#061820]/85 border border-white/10">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase text-[#C17B58] mb-1">
                <Globe className="w-3.5 h-3.5" />
                <span>Principal Business Office</span>
              </div>
              <div className="text-xs font-medium text-white leading-relaxed">
                47F, Kumaran Street, Chidambaram, Cuddalore, Tamil Nadu 608001
              </div>
            </div>
          </div>

          {/* All Registered Statutory Authorities Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 font-sans text-xs">
            {complianceCertifications.map((cert) => (
              <div
                key={cert.code}
                className="p-5 sm:p-6 rounded-3xl bg-white/5 border border-white/10 flex flex-col justify-between hover:border-[#C17B58]/50 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[#C17B58] font-mono font-bold uppercase tracking-wider text-xs">
                      {cert.code}
                    </span>
                    <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 whitespace-nowrap">
                      {cert.status}
                    </span>
                  </div>
                  <h3 className="text-white text-base font-display font-medium mb-1">
                    {cert.name}
                  </h3>
                  <span className="text-slate-400 text-[11px] block mb-3 leading-snug">
                    {cert.authority}
                  </span>
                  <p className="font-light text-slate-300 leading-relaxed text-xs">
                    {cert.scope}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 6. CTA to Contact */}
        <div className="text-center p-6 sm:p-12 rounded-3xl sm:rounded-4xl glass border border-white/10" data-reveal="up">
          <h2 className="font-display text-2xl sm:text-4xl text-cream font-normal mb-4">
            Discuss Your Import Procurement Schedule
          </h2>
          <p className="font-sans text-sm sm:text-base text-foam/80 max-w-xl mx-auto mb-8 font-light">
            Contact our trade logistics directors for custom freight estimates, harvest calendars, and laboratory certification dossiers.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact?type=quote"
              className="btn-primary text-xs px-8 py-4 min-h-[48px] inline-flex items-center gap-2"
            >
              <span>Connect with Commercial Trade Desk</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/products"
              className="btn-ghost text-xs px-8 py-4 min-h-[48px] inline-flex items-center gap-2"
            >
              <span>Browse Export Portfolio</span>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
