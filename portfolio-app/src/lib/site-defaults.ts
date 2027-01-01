// Business-wide defaults in one place. Safe to import from client components.

/** Public contact number — used everywhere when Admin → Settings is empty. */
export const DEFAULT_PHONE = "+91 89391 52556";

/** The old placeholder; if it's still saved in the database it is ignored. */
export const PLACEHOLDER_PHONES = ["+91 98765 43210", "+1 (555) 019-2831", "+15550192831"];

/** "What do you need?" options on every enquiry form. */
export const PROJECT_TYPES = [
  { value: "Business Website", label: "Business Website" },
  { value: "Website + Ads", label: "Website + Google / Meta Ads (get leads)" },
  { value: "Online Store", label: "Online Store (E-commerce)" },
  { value: "Booking System", label: "Appointment / Booking System" },
  { value: "Custom Software", label: "Custom Software (CRM, Billing, Inventory)" },
  { value: "Website Redesign", label: "Redesign My Existing Website" },
  { value: "Other", label: "Other / Not Sure" },
] as const;

export const BUDGET_RANGES = [
  "Not sure yet",
  "Under ₹15,000",
  "₹15,000 – ₹30,000",
  "₹30,000 – ₹60,000",
  "₹60,000 – ₹1,50,000",
  "Above ₹1,50,000",
] as const;

/**
 * Website packages shown on landing pages. Change prices/features here — every page updates.
 * All prices INCLUDE GST. Year 1 domain & hosting included; free bug fixes for 6 months and free changes for 1 month after launch.
 * Ad spend is always paid by the client directly to Google/Meta, never included in these prices.
 */
export const PACKAGES = [
  {
    id: "starter",
    name: "Starter Website",
    price: "₹14,999",
    note: "one-time, incl. GST",
    timeline: "Live in 7 days",
    bestFor: "New businesses that need to be found online",
    features: [
      "Up to 5 pages, mobile-friendly design",
      "WhatsApp chat & click-to-call buttons",
      "Enquiry form sent to your WhatsApp / email",
      "Google Maps location & business hours",
      "Basic Google SEO setup",
      "FREE for 1st year: .in/.com domain & hosting",
      "Free changes for 1 month & bug fixes for 6 months after launch",
    ],
  },
  {
    id: "business",
    name: "Business Website",
    price: "₹29,999",
    note: "one-time, incl. GST",
    timeline: "Live in 10–14 days",
    bestFor: "Established businesses that want more enquiries",
    featured: true,
    features: [
      "Everything in Starter, up to 10 pages",
      "Edit your own text, photos & offers (admin panel)",
      "Services, gallery & customer reviews sections",
      "Google Business Profile setup & optimisation",
      "Google Analytics + enquiry tracking",
      "Speed-optimised (loads in under 2 seconds)",
    ],
  },
  {
    id: "growth",
    name: "Website + Leads",
    price: "₹49,999",
    note: "incl. GST + ad budget",
    timeline: "Live in 14–21 days",
    bestFor: "Businesses ready to run Google / Meta ads",
    features: [
      "Everything in Business Website",
      "Dedicated ad landing page built to convert",
      "Google Ads or Meta Ads campaign setup",
      "Conversion tracking (form, call & WhatsApp)",
      "First month of ad management included",
      "Weekly lead & cost report on WhatsApp",
    ],
  },
] as const;

/** Extra package shown only on the clinic landing page. Same GST, domain and support terms as above. */
export const CLINIC_PACKAGE = {
  id: "clinic",
  name: "Clinic Website + Booking",
  price: "₹34,999",
  note: "one-time, incl. GST",
  timeline: "Live in 10–14 days",
  bestFor: "Clinics that want patients to book online",
  features: [
    "Everything in Business Website",
    "Online appointment booking included",
    "Separate days & time slots for each doctor",
    "Dashboard of upcoming appointments",
    "WhatsApp booking confirmations",
  ],
} as const;

/** Optional from year 2 — year 1 domain & hosting are included in every package. */
export const CARE_PLAN = {
  name: "Care Plan",
  price: "₹9,999/year",
  features: [
    "Domain renewal & hosting",
    "Uptime monitoring, backups & security updates",
    "Small text/photo changes",
  ],
};

/** Shown under the pricing cards. Keep these promises realistic — they're commitments to clients. */
export const GUARANTEES = [
  { title: "Unlimited changes until launch", desc: "Design and text changes on your agreed pages until you're happy." },
  { title: "Live on time — or ₹2,000 off", desc: "Counted from the day you share your content (logo, photos, details)." },
  { title: "Pay the balance only after you approve", desc: "50% to start, 50% after you see the finished website." },
];
