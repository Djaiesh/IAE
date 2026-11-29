"use client";

import React, { useState } from "react";
import { CheckCircle2, Send, Info } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { cn } from "@/lib/utils";
import { sendUnifiedQuoteEmail, UnifiedQuoteType } from "@/lib/emailService";

interface EnquiryFormProps {
  initialProduct?: string;
  initialType?: "quote" | "sample" | "contract";
  initialPort?: string;
  className?: string;
}

interface FormState {
  name: string;
  company: string;
  email: string;
  country: string;
  destinationPort: string;
  selectedProduct: string;
  customProduct: string;
  estimatedVolume: string;
  customVolume: string;
  enquiryType: "quote" | "sample" | "contract";
  incoTerm: string;
  customIncoTerm: string;
  message: string;
}

const CUSTOM_OPTION = "__custom__";

export function EnquiryForm({
  initialProduct = "",
  initialType = "quote",
  initialPort = "",
  className,
}: EnquiryFormProps) {
  const [form, setForm] = useState<FormState>({
    name: "",
    company: "",
    email: "",
    country: "",
    destinationPort: initialPort || "",
    selectedProduct: initialProduct || (PRODUCTS[0]?.name || ""),
    customProduct: "",
    estimatedVolume: "1 x 20ft FCL Container",
    customVolume: "",
    enquiryType: initialType,
    incoTerm: "CIF",
    customIncoTerm: "",
    message: "",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string>("");

  const validate = (): boolean => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) e.name = "Contact name required.";
    if (!form.company.trim()) e.company = "Company name required.";
    if (!form.email.trim()) {
      e.email = "Business email required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = "Valid business email required.";
    }
    if (!form.country.trim()) e.country = "Destination country required.";
    if (!form.destinationPort.trim()) e.destinationPort = "Discharge port required.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const effectiveProduct =
    form.selectedProduct === CUSTOM_OPTION
      ? form.customProduct.trim() || "Custom Agro Commodity Request"
      : form.selectedProduct;
  const effectiveVolume =
    form.estimatedVolume === CUSTOM_OPTION
      ? form.customVolume.trim() || "Custom Volume"
      : form.estimatedVolume;
  const effectiveIncoTerm =
    form.incoTerm === CUSTOM_OPTION
      ? form.customIncoTerm.trim() || "Custom Delivery Terms"
      : form.incoTerm;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("submitting");
    setSubmitError(null);

    const matchedProduct = PRODUCTS.find((p) => p.name === effectiveProduct);
    const quoteTypeMap: Record<FormState["enquiryType"], UnifiedQuoteType> = {
      quote: "FCL Quote",
      sample: "Lab Sample",
      contract: "Annual Contract",
    };

    const result = await sendUnifiedQuoteEmail({
      quoteType: quoteTypeMap[form.enquiryType],
      inquirySource: `Commercial Trade Desk (${quoteTypeMap[form.enquiryType]})`,
      buyerName: form.name,
      buyerEmail: form.email,
      companyName: form.company,
      country: form.country,
      destinationPort: form.destinationPort,
      category: matchedProduct?.category ? matchedProduct.category.toUpperCase() : "Custom / Export Commodity",
      commodity: effectiveProduct,
      volume: effectiveVolume,
      incoterm: effectiveIncoTerm,
      notes: form.message,
    });

    if (!result.ok) {
      setStatus("idle");
      setSubmitError(result.error || "Unable to submit inquiry right now. Please contact our WhatsApp trade desk.");
      return;
    }

    setReferenceId(result.referenceId);
    setStatus("success");
  };

  const handleInputChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  if (status === "success") {
    return (
      <div className={cn("glass rounded-4xl p-8 sm:p-10 text-center border border-white/10", className)}>
        <div className="w-16 h-16 rounded-3xl bg-saffron/15 border border-saffron/30 flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-8 h-8 text-saffron" />
        </div>
        <h3 className="font-display text-2xl text-cream mb-3">Inquiry Logged</h3>
        {referenceId && (
          <div className="inline-block px-3.5 py-1 rounded-full bg-[#C17B58]/15 border border-[#C17B58]/35 text-[11px] font-mono text-[#C17B58] mb-3">
            Ref: {referenceId}
          </div>
        )}
        <p className="font-sans text-sm text-foam/80 max-w-md mx-auto font-light leading-relaxed mb-6">
          Thank you, <span className="text-cream font-medium">{form.name}</span>. Your commercial trade inquiry from{" "}
          <span className="text-cream font-medium">{form.company}</span> for{" "}
          <span className="text-saffron font-medium">{effectiveProduct}</span> has been received by our maritime dispatch desk, and a confirmation email has been sent to <span className="text-cream font-medium">{form.email}</span>.
        </p>
        <div className="p-5 rounded-3xl bg-white/5 border border-white/10 text-left max-w-sm mx-auto text-xs font-sans space-y-2 text-foam/80 mb-6">
          <div>
            <span className="text-saffron font-semibold">Commodity: </span>
            {effectiveProduct}
          </div>
          <div>
            <span className="text-saffron font-semibold">Discharge Port: </span>
            {form.destinationPort} ({form.country})
          </div>
          <div>
            <span className="text-saffron font-semibold">Delivery Basis: </span>
            {effectiveIncoTerm}
          </div>
          <div>
            <span className="text-saffron font-semibold">Turnaround: </span>
            Official quotation within 24 business hours
          </div>
        </div>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="btn-ghost text-xs px-6 py-3 min-h-[44px]"
        >
          Submit Another Commercial Inquiry
        </button>
      </div>
    );
  }

  return (
    <div className={cn("glass rounded-3xl sm:rounded-4xl p-5 sm:p-8 md:p-10 border border-white/10", className)}>
      {/* Simulation Info Pill */}
      <div className="mb-6 sm:mb-8 p-3.5 sm:p-4 rounded-2xl bg-teal/10 border border-teal/20 flex items-start gap-3 text-xs font-sans text-foam/75">
        <Info className="w-4 h-4 text-teal shrink-0 mt-0.5" />
        <div>
          <span className="text-saffron font-semibold block mb-0.5">Commercial Export Desk</span>
          Direct B2B quotes for full container loads (FCL), multi-temperature reefers, and commercial lab samples.
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6" noValidate>
        {/* Enquiry Type Toggle */}
        <div>
          <span className="font-sans text-[11px] uppercase tracking-eyebrow text-foam/60 block mb-2 font-semibold">
            Inquiry Type *
          </span>
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {[
              { id: "quote" as const, label: "FCL Quote" },
              { id: "sample" as const, label: "Lab Sample" },
              { id: "contract" as const, label: "Annual Contract" },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => handleInputChange("enquiryType", t.id)}
                className={cn(
                  "py-2.5 sm:py-3 px-1.5 sm:px-3 rounded-2xl border text-[11px] sm:text-xs font-sans font-medium transition-all min-h-[44px] flex items-center justify-center cursor-pointer text-center",
                  form.enquiryType === t.id
                    ? "bg-saffron text-white border-saffron shadow-saffron font-bold"
                    : "border-white/10 bg-white/5 text-foam/70 hover:border-white/20 hover:text-cream"
                )}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* 2-Column Fields */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Contact Name */}
          <div>
            <label htmlFor="name" className="font-sans text-[11px] uppercase tracking-eyebrow text-foam/60 block mb-2 font-semibold">
              Contact Person *
            </label>
            <input
              id="name"
              type="text"
              placeholder="e.g. Henrik van der Meer"
              value={form.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              className={cn(
                "w-full px-5 py-3.5 rounded-2xl bg-white/5 border font-sans text-base sm:text-sm text-cream placeholder-foam/30 focus:outline-none focus:ring-2 focus:ring-saffron/40 min-h-[44px] transition-all",
                errors.name ? "border-red-500/70" : "border-white/10 hover:border-white/20"
              )}
            />
            {errors.name && <p className="font-sans text-[11px] text-red-400 mt-1.5">{errors.name}</p>}
          </div>

          {/* Company */}
          <div>
            <label htmlFor="company" className="font-sans text-[11px] uppercase tracking-eyebrow text-foam/60 block mb-2 font-semibold">
              Company / Importer *
            </label>
            <input
              id="company"
              type="text"
              placeholder="e.g. Baltic Spice B.V."
              value={form.company}
              onChange={(e) => handleInputChange("company", e.target.value)}
              className={cn(
                "w-full px-5 py-3.5 rounded-2xl bg-white/5 border font-sans text-base sm:text-sm text-cream placeholder-foam/30 focus:outline-none focus:ring-2 focus:ring-saffron/40 min-h-[44px] transition-all",
                errors.company ? "border-red-500/70" : "border-white/10 hover:border-white/20"
              )}
            />
            {errors.company && <p className="font-sans text-[11px] text-red-400 mt-1.5">{errors.company}</p>}
          </div>

          {/* Business Email */}
          <div>
            <label htmlFor="email" className="font-sans text-[11px] uppercase tracking-eyebrow text-foam/60 block mb-2 font-semibold">
              Business Email *
            </label>
            <input
              id="email"
              type="email"
              placeholder="procurement@importer.com"
              value={form.email}
              onChange={(e) => handleInputChange("email", e.target.value)}
              className={cn(
                "w-full px-5 py-3.5 rounded-2xl bg-white/5 border font-sans text-base sm:text-sm text-cream placeholder-foam/30 focus:outline-none focus:ring-2 focus:ring-saffron/40 min-h-[44px] transition-all",
                errors.email ? "border-red-500/70" : "border-white/10 hover:border-white/20"
              )}
            />
            {errors.email && <p className="font-sans text-[11px] text-red-400 mt-1.5">{errors.email}</p>}
          </div>

          {/* Destination Country */}
          <div>
            <label htmlFor="country" className="font-sans text-[11px] uppercase tracking-eyebrow text-foam/60 block mb-2 font-semibold">
              Destination Country *
            </label>
            <input
              id="country"
              type="text"
              placeholder="e.g. Netherlands / UAE / United States"
              value={form.country}
              onChange={(e) => handleInputChange("country", e.target.value)}
              className={cn(
                "w-full px-5 py-3.5 rounded-2xl bg-white/5 border font-sans text-base sm:text-sm text-cream placeholder-foam/30 focus:outline-none focus:ring-2 focus:ring-saffron/40 min-h-[44px] transition-all",
                errors.country ? "border-red-500/70" : "border-white/10 hover:border-white/20"
              )}
            />
            {errors.country && <p className="font-sans text-[11px] text-red-400 mt-1.5">{errors.country}</p>}
          </div>

          {/* Discharge Port */}
          <div>
            <label htmlFor="destinationPort" className="font-sans text-[11px] uppercase tracking-eyebrow text-foam/60 block mb-2 font-semibold">
              Discharge Port *
            </label>
            <input
              id="destinationPort"
              type="text"
              placeholder="e.g. Port of Rotterdam / Jebel Ali"
              value={form.destinationPort}
              onChange={(e) => handleInputChange("destinationPort", e.target.value)}
              className={cn(
                "w-full px-5 py-3.5 rounded-2xl bg-white/5 border font-sans text-base sm:text-sm text-cream placeholder-foam/30 focus:outline-none focus:ring-2 focus:ring-saffron/40 min-h-[44px] transition-all",
                errors.destinationPort ? "border-red-500/70" : "border-white/10 hover:border-white/20"
              )}
            />
            {errors.destinationPort && (
              <p className="font-sans text-[11px] text-red-400 mt-1.5">{errors.destinationPort}</p>
            )}
          </div>

          {/* IncoTerm */}
          <div>
            <label htmlFor="incoTerm" className="font-sans text-[11px] uppercase tracking-eyebrow text-foam/60 block mb-2 font-semibold">
              Preferred IncoTerm (2020)
            </label>
            <select
              id="incoTerm"
              value={form.incoTerm}
              onChange={(e) => handleInputChange("incoTerm", e.target.value)}
              className="w-full px-5 py-3.5 rounded-2xl bg-navy border border-white/15 font-sans text-base sm:text-sm text-cream focus:outline-none focus:ring-2 focus:ring-saffron/40 min-h-[44px] transition-all"
            >
              <option value="CIF">CIF — Cost, Insurance & Freight (Recommended)</option>
              <option value="FOB">FOB — Free on Board (JNPT / Mundra)</option>
              <option value="CFR">CFR — Cost and Freight</option>
              <option value="Air">Air Freight (Perishable / Urgent)</option>
              <option value={CUSTOM_OPTION}>Other / Custom Terms (Write below)</option>
            </select>
            {form.incoTerm === CUSTOM_OPTION && (
              <input
                type="text"
                placeholder="Specify delivery terms (e.g. EXW, DDP, DAP)..."
                value={form.customIncoTerm}
                onChange={(e) => handleInputChange("customIncoTerm", e.target.value)}
                className="mt-2.5 w-full px-5 py-3 rounded-2xl bg-white/5 border border-saffron/40 font-sans text-base sm:text-sm text-cream placeholder-foam/40 focus:outline-none focus:ring-2 focus:ring-saffron/40"
              />
            )}
          </div>
        </div>

        {/* Commodity and Volume */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="selectedProduct" className="font-sans text-[11px] uppercase tracking-eyebrow text-foam/60 block mb-2 font-semibold">
              Commodity of Interest
            </label>
            <select
              id="selectedProduct"
              value={form.selectedProduct}
              onChange={(e) => handleInputChange("selectedProduct", e.target.value)}
              className="w-full px-5 py-3.5 rounded-2xl bg-navy border border-white/15 font-sans text-base sm:text-sm text-cream focus:outline-none focus:ring-2 focus:ring-saffron/40 min-h-[44px]"
            >
              {PRODUCTS.map((p) => (
                <option key={p.id} value={p.name}>
                  [{p.category.toUpperCase()}] {p.name}
                </option>
              ))}
              <option value={CUSTOM_OPTION}>Other / Multiple Commodities (Write below)</option>
            </select>
            {form.selectedProduct === CUSTOM_OPTION && (
              <input
                type="text"
                placeholder="Enter commodity names, grades, or custom mix..."
                value={form.customProduct}
                onChange={(e) => handleInputChange("customProduct", e.target.value)}
                className="mt-2.5 w-full px-5 py-3 rounded-2xl bg-white/5 border border-saffron/40 font-sans text-base sm:text-sm text-cream placeholder-foam/40 focus:outline-none focus:ring-2 focus:ring-saffron/40"
              />
            )}
          </div>

          <div>
            <label htmlFor="estimatedVolume" className="font-sans text-[11px] uppercase tracking-eyebrow text-foam/60 block mb-2 font-semibold">
              Estimated Volume
            </label>
            <select
              id="estimatedVolume"
              value={form.estimatedVolume}
              onChange={(e) => handleInputChange("estimatedVolume", e.target.value)}
              className="w-full px-5 py-3.5 rounded-2xl bg-navy border border-white/15 font-sans text-base sm:text-sm text-cream focus:outline-none focus:ring-2 focus:ring-saffron/40 min-h-[44px]"
            >
              <option value="Sample Pack (500g–2kg)">Commercial Sample Pack (500g–2kg)</option>
              <option value="1 x 20ft FCL Container">1 x 20ft FCL Container (~14–18 MT)</option>
              <option value="1 x 40ft High Cube Reefer">1 x 40ft High Cube Reefer (~22–28 MT)</option>
              <option value="Multiple Containers / Month">Annual Supply / Multiple Reefers Per Month</option>
              <option value="Air Freight Pallet">Air Freight Pallet (Urgent Shipments)</option>
              <option value={CUSTOM_OPTION}>Other / Custom Volume or Trial Order (Write below)</option>
            </select>
            {form.estimatedVolume === CUSTOM_OPTION && (
              <input
                type="text"
                placeholder="Enter required volume / weight (e.g. 5 MT LCL)..."
                value={form.customVolume}
                onChange={(e) => handleInputChange("customVolume", e.target.value)}
                className="mt-2.5 w-full px-5 py-3 rounded-2xl bg-white/5 border border-saffron/40 font-sans text-base sm:text-sm text-cream placeholder-foam/40 focus:outline-none focus:ring-2 focus:ring-saffron/40"
              />
            )}
          </div>
        </div>

        {/* Message / Specifications */}
        <div>
          <label htmlFor="message" className="font-sans text-[11px] uppercase tracking-eyebrow text-foam/60 block mb-2 font-semibold">
            Your Custom Points, Specifications &amp; Tolerances
          </label>
          <textarea
            id="message"
            rows={4}
            value={form.message}
            onChange={(e) => handleInputChange("message", e.target.value)}
            placeholder="Specify destination pesticide MRL tolerances, target delivery date, private labeling, or bulk packaging needs..."
            className="w-full px-5 py-3.5 rounded-2xl bg-white/5 border border-white/10 font-sans text-base sm:text-sm text-cream placeholder-foam/30 focus:outline-none focus:ring-2 focus:ring-saffron/40 transition-all resize-none"
          />
        </div>

        {submitError && (
          <div className="p-3.5 rounded-2xl bg-red-500/15 border border-red-500/40 font-sans text-xs text-red-200">
            {submitError}
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn-primary w-full justify-center text-xs py-4 min-h-[48px] disabled:opacity-50"
        >
          {status === "submitting" ? (
            "Sending Export Inquiry..."
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Submit Commercial Inquiry to Trade Desk</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
