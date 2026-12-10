import { DEFAULT_PHONE } from "@/lib/site-defaults";

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hi Prasanth, I saw your website and I'd like to discuss a website for my business.";

/** Builds call / WhatsApp / email links from Admin → Settings (falls back to DEFAULT_PHONE). */
export function getContactLinks(settings: Record<string, string>, whatsappMessage?: string) {
  const phone = settings.whatsapp_number || settings.contact_phone || DEFAULT_PHONE;
  const callPhone = settings.contact_phone || phone;
  const waDigits = phone.replace(/\D/g, "");
  const message = whatsappMessage || settings.whatsapp_message || DEFAULT_WHATSAPP_MESSAGE;
  const email = settings.contact_email || "prasanthofficial08@gmail.com";

  return {
    phone: callPhone,
    callHref: `tel:+${callPhone.replace(/\D/g, "")}`,
    whatsappHref: `https://wa.me/${waDigits}?text=${encodeURIComponent(message)}`,
    email,
    emailHref: `mailto:${email}`,
  };
}
