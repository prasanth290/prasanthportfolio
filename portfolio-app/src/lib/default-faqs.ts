// Shown on the public site when no FAQs are published in Admin → FAQs (published ones replace these).
// Admin → FAQs can import these into the database so they become editable.
export interface DefaultFAQ {
  question: string;
  answer: string;
  category?: string;
}

export const DEFAULT_FAQS: DefaultFAQ[] = [
  {
    question: "How much does a website cost?",
    answer:
      "Business websites start at ₹14,999 (up to 5 pages). A website with an admin panel, Google Business Profile and tracking is ₹29,999. Website + Google/Meta ads setup is ₹49,999. A clinic website with online booking is ₹34,999. Online stores and custom software are quoted after a free call. The price is fixed before we start.",
  },
  {
    question: "How long will it take?",
    answer:
      "A starter website goes live in about 7 days, a full business website in 10–14 days. The biggest factor is how quickly you can share your content (logo, photos, services) — I'll help you write it if needed.",
  },
  {
    question: "How do payments work?",
    answer:
      "50% advance to start, and the remaining 50% only after you approve the finished website, before it goes live. All prices include GST, and a GST invoice is provided. UPI or bank transfer.",
  },
  {
    question: "Are there any yearly charges?",
    answer:
      "No fixed charges in the first year — your .in/.com domain and hosting are included free, along with free changes for 1 month and bug fixes for 6 months after launch. From year 2, you can take the optional care plan (₹9,999/year, covers domain, hosting and small changes) or just renew your domain yourself (about ₹1,000/year). The domain is always in your name.",
  },
  {
    question: "Will the website be in my name? Can I edit it myself?",
    answer:
      "Yes. The domain is registered in your name and you get full access. With the Business package you get a simple admin panel to change text, photos and offers yourself.",
  },
  {
    question: "Can you also get me customers through Google or Instagram ads?",
    answer:
      "Yes — that's my specialty alongside building websites. I set up Google Ads or Meta (Facebook/Instagram) ads with proper tracking, so you can see how many enquiries each rupee of ad spend brings. Ad budget is paid by you directly to Google/Meta.",
  },
];
