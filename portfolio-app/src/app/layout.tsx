import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { QuickContactWidget } from "@/components/ui/QuickContactWidget";
import { Analytics, GTM_ID } from "@/components/analytics/Analytics";
import { AdClickCapture } from "@/components/analytics/AdClickCapture";
import { getSafeSiteSettings } from "@/lib/db";
import { getContactLinks } from "@/lib/contact-links";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://growthsite.in";

const DEFAULT_TITLE = "Website & Software Development in India | GrowthSite";
const DEFAULT_DESCRIPTION =
  "Get a fast, mobile-friendly business website from ₹14,999 or custom software for billing, booking & CRM. Fixed price, pay 50% after approval. Across India.";

// Title and description come from Admin -> Settings (SEO), falling back to the defaults above.
export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSafeSiteSettings();
  return {
    ...baseMetadata,
    title: {
      default: settings.meta_title?.trim() || DEFAULT_TITLE,
      template: "%s",
    },
    description: settings.meta_description?.trim() || DEFAULT_DESCRIPTION,
  };
}

const baseMetadata: Metadata = {
  keywords: [
    "website design india",
    "website development company india",
    "software development india",
    "small business website india",
    "google ads for business",
    "clinic website design",
    "custom software development india",
  ],
  authors: [{ name: "Prasanth" }],
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: "Websites That Bring Customers to Your Business | GrowthSite",
    description: "Business websites from ₹14,999. Website + Google or Meta ads setup from ₹49,999. Fixed price, pay 50% after approval.",
    siteName: "GrowthSite",
    locale: "en_IN",
    type: "website",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const siteSettings = await getSafeSiteSettings();
  const contact = getContactLinks(siteSettings);
  const linkedinUrl =
    siteSettings.linkedin_url && siteSettings.linkedin_url !== "https://linkedin.com/in/prasanth-dev"
      ? siteSettings.linkedin_url
      : undefined;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        // Tells Google which site name to show in search results.
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "GrowthSite",
        alternateName: "growthsite.in",
        url: `${SITE_URL}/`,
        publisher: { "@id": `${SITE_URL}/#business` },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#business`,
        name: "GrowthSite — Websites & Digital Marketing",
        url: SITE_URL,
        description:
          "Website design, Google & Meta ads, online stores and custom business software for businesses across India.",
        priceRange: "₹₹",
        telephone: contact.phone,
        email: contact.email,
        areaServed: { "@type": "Country", name: "India" },
        address: {
          "@type": "PostalAddress",
          addressLocality: "Chennai",
          addressRegion: "Tamil Nadu",
          addressCountry: "IN",
        },
        founder: {
          "@type": "Person",
          name: siteSettings.developer_name || "Prasanth",
          jobTitle: "Web Developer & Performance Marketer",
          ...(linkedinUrl ? { sameAs: [linkedinUrl] } : {}),
        },
      },
    ],
  };

  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body className="bg-white text-slate-800 min-h-screen flex flex-col antialiased selection:bg-amber-100 selection:text-amber-900">
        <noscript>
          <iframe
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <Navbar />
        <main className="flex-1 pt-20">{children}</main>
        <Footer
          phone={contact.phone}
          callHref={contact.callHref}
          whatsappHref={contact.whatsappHref}
          email={contact.email}
          emailHref={contact.emailHref}
          linkedinUrl={linkedinUrl}
        />
        <QuickContactWidget
          whatsappNumber={siteSettings.whatsapp_number || siteSettings.contact_phone}
          contactPhone={siteSettings.contact_phone || siteSettings.whatsapp_number}
          customMessage={siteSettings.whatsapp_message}
        />
        <AdClickCapture />
        <Analytics settings={siteSettings} />
      </body>
    </html>
  );
}
