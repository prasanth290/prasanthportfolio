import { ImageResponse } from "next/og";

export const runtime = "nodejs";

export const alt = "GrowthSite | Websites & Google Ads for Businesses";
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          justifyContent: "space-between",
          backgroundColor: "#0a192f",
          padding: "60px 80px",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        {/* Header Branding */}
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <svg width="56" height="56" viewBox="0 0 64 64">
            <defs>
              <linearGradient id="g" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0" stopColor="#f59e0b" />
                <stop offset="1" stopColor="#fcd34d" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" rx="16" fill="#0a192f" stroke="#1e3a5f" strokeWidth="2" />
            <g transform="translate(32 33) scale(0.9) translate(-32 -32)">
              <path d="M39 16.8 A17 17 0 1 0 49 35 L35 35" fill="none" stroke="#ffffff" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M35 35 L51.5 18.5 M42.5 16 L52.5 16 L52.5 26" fill="none" stroke="url(#g)" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </svg>
          <div style={{ display: "flex", alignItems: "center", fontSize: "28px", fontWeight: "bold", letterSpacing: "-0.5px" }}>
            <span>Growth</span>
            <span style={{ color: "#fbbf24" }}>Site</span>
          </div>
        </div>

        {/* Center Content */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "900px" }}>
          <div
            style={{
              display: "flex",
              fontSize: "14px",
              fontWeight: "600",
              letterSpacing: "2px",
              textTransform: "uppercase",
              color: "#fbbf24",
              background: "rgba(251, 191, 36, 0.1)",
              border: "1px solid rgba(52, 211, 153, 0.3)",
              padding: "6px 16px",
              borderRadius: "20px",
              alignSelf: "flex-start",
            }}
          >
            Websites That Bring Customers
          </div>

          <div
            style={{
              display: "flex",
              fontSize: "52px",
              fontWeight: "800",
              lineHeight: "1.15",
              color: "#ffffff",
            }}
          >
            Websites & Software That Grow Your Business
          </div>

          <div style={{ display: "flex", fontSize: "22px", color: "#94a3b8", lineHeight: "1.4" }}>
            Business Websites from ₹14,999 • Custom Software • Across India
          </div>
        </div>

        {/* Footer info */}
        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #1e293b",
            paddingTop: "24px",
            fontSize: "16px",
            color: "#64748b",
          }}
        >
          <div style={{ display: "flex" }}>Fixed price • Pay 50% after approval</div>
          <div style={{ display: "flex", color: "#fbbf24", fontWeight: "600" }}>growthsite.in</div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
