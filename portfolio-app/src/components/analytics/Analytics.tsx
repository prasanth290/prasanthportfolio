import Script from "next/script";

// IDs come from Admin → Settings. Each is checked against its expected format before it is
// written into a script, so a typo can't break the page or inject code.
const GA4_RE = /^G-[A-Z0-9]{4,15}$/;
const ADS_RE = /^AW-\d{6,15}$/;
const PIXEL_RE = /^\d{6,20}$/;
const LABEL_RE = /^[A-Za-z0-9_-]{4,40}$/;

export const GTM_ID = "GTM-MT4ZG3G3";

export function Analytics({ settings }: { settings: Record<string, string> }) {
  const ga4 = GA4_RE.test(settings.ga4_id?.trim() || "") ? settings.ga4_id.trim() : "";
  const ads = ADS_RE.test(settings.google_ads_id?.trim() || "") ? settings.google_ads_id.trim() : "";
  const label = LABEL_RE.test(settings.google_ads_lead_label?.trim() || "")
    ? settings.google_ads_lead_label.trim()
    : "";
  const pixel = PIXEL_RE.test(settings.meta_pixel_id?.trim() || "") ? settings.meta_pixel_id.trim() : "";

  const gtagId = ga4 || ads;
  const trackingConfig = JSON.stringify({ adsLeadSendTo: ads && label ? `${ads}/${label}` : "" });

  return (
    <>
      <Script id="tracking-config" strategy="afterInteractive">
        {`window.__TRACKING__=${trackingConfig};`}
      </Script>

      {/* Google Tag Manager */}
      <Script id="gtm-init" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});
var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;
j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
      </Script>

      {gtagId && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${gtagId}`} strategy="afterInteractive" />
          <Script id="gtag-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}
gtag('js',new Date());
${ga4 ? `gtag('config','${ga4}');` : ""}
${ads ? `gtag('config','${ads}');` : ""}`}
          </Script>
        </>
      )}

      {pixel && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${pixel}');fbq('track','PageView');`}
        </Script>
      )}
    </>
  );
}
