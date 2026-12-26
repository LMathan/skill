import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "SkillForge Campus Connect — Refer. Build. Earn.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function CampusConnectOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #0B1740 0%, #102D79 60%, #155EEF 100%)",
          color: "#FFFFFF",
          padding: "64px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                background: "#06C8D8",
                color: "#0B1740",
                padding: "8px 18px",
                borderRadius: "999px",
                fontSize: "20px",
                fontWeight: 800,
              }}
            >
              SKILLFORGE TECHNOLOGIES
            </div>
            <div style={{ fontSize: "22px", fontWeight: 700, color: "#93C5FD" }}>
              Campus Connect
            </div>
          </div>

          <div
            style={{
              background: "#FFFFFF",
              color: "#0B1740",
              padding: "12px 24px",
              borderRadius: "16px",
              fontSize: "24px",
              fontWeight: 900,
            }}
          >
            5% Commission
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontSize: "68px", fontWeight: 900, lineHeight: 1.05 }}>
            Your Network.
          </div>
          <div style={{ fontSize: "68px", fontWeight: 900, lineHeight: 1.05, color: "#06C8D8" }}>
            Your Opportunity.
          </div>
          <div style={{ fontSize: "26px", color: "#E2E8F0", marginTop: "8px" }}>
            Refer engineering students for projects &amp; earn 5% on verified collected revenue.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.2)",
            paddingTop: "24px",
            fontSize: "24px",
            fontWeight: 700,
            color: "#70F4FF",
          }}
        >
          <span>Refer → Build → Earn</span>
          <span style={{ color: "#FFFFFF" }}>skillforgetechnology.app/campus-connect</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
