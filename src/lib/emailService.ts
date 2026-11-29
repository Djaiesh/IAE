export type UnifiedQuoteType =
  | "Spot Quote"
  | "Category Quote"
  | "Product Quote"
  | "CIF Freight Lock"
  | "FCL Quote"
  | "Lab Sample"
  | "Annual Contract"
  | "Market Intelligence Digest";

export interface UnifiedQuoteInput {
  quoteType: UnifiedQuoteType;
  inquirySource: string;
  buyerName?: string;
  buyerEmail: string;
  companyName?: string;
  phoneWhatsapp?: string;
  country?: string;
  destinationPort?: string;
  category?: string;
  commodity?: string;
  volume?: string;
  packaging?: string;
  incoterm?: string;
  containerType?: string;
  notes?: string;
}

export interface UnifiedEmailTemplateParams {
  reference_id: string;
  submitted_at: string;
  quote_type: string;
  inquiry_source: string;
  buyer_name: string;
  buyer_email: string;
  to_email: string;
  to_name: string;
  reply_to: string;
  company_name: string;
  phone_whatsapp: string;
  country: string;
  destination_port: string;
  category: string;
  commodity: string;
  volume: string;
  packaging: string;
  incoterm: string;
  container_type: string;
  notes: string;
  company_brand: string;
  company_desk_email: string;
  company_whatsapp_url: string;
}

export interface UnifiedEmailResult {
  ok: boolean;
  configured: boolean;
  referenceId: string;
  companySent: boolean;
  autoReplySent: boolean;
  error?: string;
}

export const EMAILJS_CONFIG = {
  endpoint: "https://api.emailjs.com/api/v1.0/email/send",
  serviceId: process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "",
  publicKey: process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "",
  quoteTemplateId: process.env.NEXT_PUBLIC_EMAILJS_QUOTE_TEMPLATE_ID || "",
  autoReplyTemplateId: process.env.NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID || "",
};

function generateReferenceId(): string {
  const year = new Date().getFullYear();
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `ATL-${year}-${rand}`;
}

function formatTimestamp(): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Kolkata",
    }).format(new Date()) + " IST";
  } catch {
    return new Date().toISOString();
  }
}

export function buildUnifiedTemplateParams(
  input: UnifiedQuoteInput,
  referenceId: string
): UnifiedEmailTemplateParams {
  const buyerEmail = input.buyerEmail.trim();
  const buyerName = input.buyerName?.trim() || "Valued Trade Partner";

  return {
    reference_id: referenceId,
    submitted_at: formatTimestamp(),
    quote_type: input.quoteType,
    inquiry_source: input.inquirySource.trim() || "Website Trade Desk",
    buyer_name: buyerName,
    buyer_email: buyerEmail,
    to_email: buyerEmail,
    to_name: buyerName,
    reply_to: buyerEmail,
    company_name: input.companyName?.trim() || "Not specified",
    phone_whatsapp: input.phoneWhatsapp?.trim() || "Not provided",
    country: input.country?.trim() || "International",
    destination_port: input.destinationPort?.trim() || "To be confirmed",
    category: input.category?.trim() || "General Agro-Catalog",
    commodity: input.commodity?.trim() || "General Export Portfolio",
    volume: input.volume?.trim() || "To be advised",
    packaging: input.packaging?.trim() || "Standard Export Grade Packaging",
    incoterm: input.incoterm?.trim() || "CIF / FOB (IncoTerms 2020)",
    container_type: input.containerType?.trim() || "40ft Reefer / 20ft FCL",
    notes: input.notes?.trim() || "No additional remarks provided.",
    company_brand: "ATLANTA Import and Export",
    company_desk_email: "trade@atlanta-exports.com",
    company_whatsapp_url: "https://wa.me/919876543210",
  };
}

async function postEmailJS(templateId: string, templateParams: UnifiedEmailTemplateParams): Promise<boolean> {
  const res = await fetch(EMAILJS_CONFIG.endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: EMAILJS_CONFIG.serviceId,
      template_id: templateId,
      user_id: EMAILJS_CONFIG.publicKey,
      template_params: templateParams,
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => res.statusText);
    throw new Error(`EmailJS dispatch failed (${res.status}): ${errText}`);
  }

  return true;
}

/**
 * Unified single-service EmailJS dispatcher for all quote, spot-quote,
 * category-specific quote, commercial contact, and digest requests.
 * Sends:
 *  1) Internal trade-desk notification (1 generalized template)
 *  2) Customer confirmation auto-reply (1 generalized auto-reply template)
 */
export async function sendUnifiedQuoteEmail(input: UnifiedQuoteInput): Promise<UnifiedEmailResult> {
  const referenceId = generateReferenceId();
  const params = buildUnifiedTemplateParams(input, referenceId);

  const hasCoreConfig = Boolean(
    EMAILJS_CONFIG.serviceId &&
    EMAILJS_CONFIG.publicKey &&
    EMAILJS_CONFIG.quoteTemplateId
  );

  if (!hasCoreConfig) {
    if (process.env.NODE_ENV !== "production") {
      console.info(
        "[EmailService] EmailJS IDs not yet configured in .env.local. Prepared unified payload:",
        { referenceId, params }
      );
    }
    return {
      ok: true,
      configured: false,
      referenceId,
      companySent: false,
      autoReplySent: false,
    };
  }

  try {
    const tasks: Promise<boolean>[] = [
      postEmailJS(EMAILJS_CONFIG.quoteTemplateId, params),
    ];

    const hasAutoReply = Boolean(EMAILJS_CONFIG.autoReplyTemplateId && params.to_email);
    if (hasAutoReply) {
      tasks.push(postEmailJS(EMAILJS_CONFIG.autoReplyTemplateId, params));
    }

    const results = await Promise.allSettled(tasks);
    const companySent = results[0]?.status === "fulfilled";
    const autoReplySent = hasAutoReply ? results[1]?.status === "fulfilled" : false;

    if (!companySent) {
      const reason = results[0]?.status === "rejected" ? String(results[0].reason) : "Unknown error";
      return {
        ok: false,
        configured: true,
        referenceId,
        companySent: false,
        autoReplySent,
        error: reason,
      };
    }

    return {
      ok: true,
      configured: true,
      referenceId,
      companySent,
      autoReplySent,
    };
  } catch (err) {
    return {
      ok: false,
      configured: true,
      referenceId,
      companySent: false,
      autoReplySent: false,
      error: err instanceof Error ? err.message : "Failed to dispatch inquiry email",
    };
  }
}
