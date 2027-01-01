// Ad landing pages: /landing/<slug>. Optional ?city=<name> (from ALLOWED_CITIES) swaps the city
// in the headline, so one page serves ad groups for several cities.
//   e.g. /landing/clinic-website?city=coimbatore&utm_source=google&utm_campaign=clinic-cbe

export const DEFAULT_CITY = "Chennai";

export const ALLOWED_CITIES: Record<string, string> = {
  chennai: "Chennai",
  coimbatore: "Coimbatore",
  madurai: "Madurai",
  trichy: "Trichy",
  salem: "Salem",
  tirunelveli: "Tirunelveli",
  vellore: "Vellore",
  erode: "Erode",
  tiruppur: "Tiruppur",
  thanjavur: "Thanjavur",
  pondicherry: "Pondicherry",
  bangalore: "Bangalore",
};

export interface LandingCampaign {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  badge: string;
  /** Use {city} where the city name should appear. */
  headline: string;
  subheadline: string;
  bullets: string[];
  projectType: string; // must match a PROJECT_TYPES value
  highlightPackage: "starter" | "business" | "growth" | "clinic";
  whatsappMessage: string;
  painPoints: { problem: string; solution: string }[];
  faqs: { q: string; a: string }[];
}

const COMMON_FAQS = [
  {
    q: "How do payments work?",
    a: "50% advance to start, 50% after you approve the finished website and before it goes live. All prices include GST, with a GST invoice. UPI or bank transfer.",
  },
  {
    q: "Will I own the website?",
    a: "Yes. The domain is registered in your name, and you get full access to the website and its code. No lock-in.",
  },
  {
    q: "What if I need changes later?",
    a: "Before launch, changes are unlimited. After launch, small text and photo changes are free for 1 month, and bug fixes are free for 6 months. After that, you can update content yourself, take the ₹9,999/year care plan, or pay per change.",
  },
];

export const LANDING_CAMPAIGNS: Record<string, LandingCampaign> = {
  "business-website": {
    slug: "business-website",
    metaTitle: "Website Design for Small Businesses in {city} — From ₹14,999",
    metaDescription:
      "Professional, mobile-friendly business websites with WhatsApp enquiries and Google setup. Fixed price, live in 7–14 days. Free consultation.",
    badge: "Website Design • {city}",
    headline: "A Professional Website for Your {city} Business — From ₹14,999",
    subheadline:
      "Look trustworthy online, show up on Google, and get enquiries straight to your WhatsApp. Fixed price, no hidden charges, built directly by me — not outsourced.",
    bullets: [
      "Mobile-friendly design that works on every phone",
      "Enquiries delivered to your WhatsApp & email",
      "Google Maps + Google Business Profile setup",
      "Fixed price, live in 7–14 days",
    ],
    projectType: "Business Website",
    highlightPackage: "business",
    whatsappMessage: "Hi Prasanth, I need a website for my business. Can you share details?",
    painPoints: [
      {
        problem: "Customers search on Google and find your competitors instead",
        solution: "A fast website with local SEO and a Google Business Profile so you show up when people search nearby.",
      },
      {
        problem: "People ask \"do you have a website?\" and you send a Facebook page",
        solution: "A clean, professional site with your services, photos and reviews that builds trust before the first call.",
      },
      {
        problem: "Enquiries get lost between calls, Instagram DMs and walk-ins",
        solution: "One enquiry form and WhatsApp button that send every lead to your phone instantly.",
      },
    ],
    faqs: [
      {
        q: "What do I need to give you?",
        a: "Your logo (if you have one), business details, services list and a few photos. If you don't have content ready, I'll help you write it.",
      },
      {
        q: "Are there yearly charges?",
        a: "No fixed charges in the first year — domain and hosting are included free. From year 2, either the optional care plan (₹9,999/year) or just your domain renewal (about ₹1,000/year).",
      },
      ...COMMON_FAQS,
    ],
  },

  "clinic-website": {
    slug: "clinic-website",
    metaTitle: "Clinic & Doctor Website with Online Appointment Booking — {city}",
    metaDescription:
      "Websites for clinics, dentists, physiotherapists and doctors with online appointment booking, WhatsApp and Google Maps. ₹34,999 with booking included.",
    badge: "For Clinics & Doctors • {city}",
    headline: "Get More Patient Appointments with a Clinic Website That Books Online",
    subheadline:
      "Built for clinics, dental practices, physiotherapy and specialist doctors in {city}. Patients find you on Google, see your doctors and timings, and book in a few taps. ₹34,999 with online booking included.",
    bullets: [
      "Online appointment booking with WhatsApp confirmation",
      "Doctor profiles, treatments, timings & fees",
      "Google Maps, reviews & Google Business Profile",
      "Mobile-first — most patients book from their phone",
    ],
    projectType: "Booking System",
    highlightPackage: "clinic",
    whatsappMessage: "Hi Prasanth, I'm looking for a website with appointment booking for my clinic.",
    painPoints: [
      {
        problem: "Front desk is busy answering the same calls about timings and fees",
        solution: "Doctors, timings, treatments and fees clearly listed — fewer repetitive calls.",
      },
      {
        problem: "Patients search \"dentist near me\" and book with the clinic that shows up first",
        solution: "Local SEO and Google Business Profile setup so your clinic appears in nearby searches.",
      },
      {
        problem: "Appointments are tracked in a notebook or on WhatsApp chats",
        solution: "Simple online booking with a dashboard of upcoming appointments and WhatsApp confirmations.",
      },
    ],
    faqs: [
      {
        q: "Is online booking included in the price?",
        a: "Yes. The clinic package is ₹34,999 including GST, with the website and online appointment booking included.",
      },
      {
        q: "Can patients pay online while booking?",
        a: "Yes, Razorpay or UPI payment can be added for consultation fees or advance booking. Payment gateway charges apply as per the provider.",
      },
      {
        q: "Can I manage multiple doctors and time slots?",
        a: "Yes. Each doctor can have their own days and time slots, and you can block holidays or leave.",
      },
      ...COMMON_FAQS,
    ],
  },

  "website-and-ads": {
    slug: "website-and-ads",
    metaTitle: "Website + Google Ads Setup for More Enquiries — {city}",
    metaDescription:
      "A website built to get enquiries, plus Google Ads / Meta Ads setup and conversion tracking. Know exactly how many leads every rupee brings.",
    badge: "Website + Ads • {city}",
    headline: "Don't Just Get a Website. Get Customer Enquiries.",
    subheadline:
      "Most websites sit unused. I build a landing page designed to convert, set up your Google or Meta ads, and track every call, WhatsApp and form — so you see exactly what each rupee brings back.",
    bullets: [
      "Landing page built for ads (fast, focused, mobile-first)",
      "Google Ads or Meta Ads campaign setup",
      "Tracking of every form, call & WhatsApp click",
      "Weekly report: leads, cost per lead, what's working",
    ],
    projectType: "Website + Ads",
    highlightPackage: "growth",
    whatsappMessage: "Hi Prasanth, I want a website with ads to get more enquiries for my business.",
    painPoints: [
      {
        problem: "You tried ads before, spent money, and couldn't tell if it worked",
        solution: "Conversion tracking on every enquiry, so you know your exact cost per lead.",
      },
      {
        problem: "Ads send people to your homepage and they leave",
        solution: "A dedicated landing page with one clear offer and one action — call, WhatsApp or form.",
      },
      {
        problem: "Agencies charge big monthly retainers with vague reports",
        solution: "Fixed setup price, you own the ad account, and you get a simple weekly WhatsApp report.",
      },
    ],
    faqs: [
      {
        q: "How much should I spend on ads?",
        a: "For most businesses, ₹10,000–₹25,000/month is a good starting test. You pay Google/Meta directly from your own account — I never hold your ad money.",
      },
      {
        q: "Do you guarantee a number of leads?",
        a: "No honest marketer can guarantee leads. What I guarantee is proper setup and tracking, so after the first month you'll know your real cost per lead and whether to scale.",
      },
      {
        q: "What happens after the first month?",
        a: "You can manage the ads yourself with my setup, or continue ad management at a fixed monthly fee — no long contracts.",
      },
      ...COMMON_FAQS,
    ],
  },
};

export function resolveCity(raw: string | string[] | undefined): string {
  const key = (Array.isArray(raw) ? raw[0] : raw || "").toLowerCase().trim();
  return ALLOWED_CITIES[key] || DEFAULT_CITY;
}

export function withCity(text: string, city: string): string {
  return text.replaceAll("{city}", city);
}
