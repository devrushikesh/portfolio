import { ImageResponse } from "next/og";
import { profile, siteConfig } from "@/lib/data";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${profile.name} — Software Developer`;

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0b0b0f",
          padding: "64px 72px",
          fontFamily: "Geist, Inter, system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontSize: 22,
            color: "#a2a2ac",
            fontFamily: "Geist Mono, ui-monospace, monospace",
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              backgroundColor: "#22c55e",
            }}
          />
          Available for work
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              width: 72,
              height: 6,
              borderRadius: 3,
              backgroundColor: "#3b82f6",
            }}
          />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 40,
            }}
          >
            <div
              style={{
                fontSize: 76,
                fontWeight: 600,
                color: "#f1f1f4",
                letterSpacing: "-0.03em",
                lineHeight: 1.05,
              }}
            >
              {profile.name}
            </div>
            <div
              style={{
                fontSize: 34,
                color: "#a2a2ac",
                marginTop: 16,
                letterSpacing: "-0.01em",
              }}
            >
              {profile.role}
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            fontSize: 20,
            color: "#6f6f7a",
            fontFamily: "Geist Mono, ui-monospace, monospace",
          }}
        >
          <span>web · mobile · devops · automation · ai</span>
          <span>{siteConfig.url.replace(/^https?:\/\//, "")}</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
