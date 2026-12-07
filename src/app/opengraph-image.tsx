import { ImageResponse } from "next/og";

export const alt = "Skale Mundi | Ciberseguridad e infraestructura TI";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#101C32",
          padding: "72px 80px",
          color: "#FFFFFF",
          position: "relative",
        }}
      >
        <svg width="520" height="630" viewBox="0 0 520 630" style={{ position: "absolute", right: 0, top: 0 }}>
          <g stroke="#16B8C4" strokeWidth="2" fill="none" opacity="0.55">
            <path d="M520 150H380l-40 40v120" />
            <path d="M520 230H420l-30 30v160" />
            <path d="M520 330h-60l-30 30v270" />
            <path d="M280 630V500l40-40h40" />
          </g>
          <g fill="#16B8C4" opacity="0.8">
            <circle cx="340" cy="310" r="6" />
            <circle cx="390" cy="420" r="6" />
            <circle cx="360" cy="460" r="6" />
          </g>
        </svg>

        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="64" height="64" viewBox="0 0 40 40">
            <path d="M20 4 9.5 8.2v8.3c0 7 4.6 12.6 10.5 14.5 5.9-1.9 10.5-7.5 10.5-14.5V8.2L20 4Z" fill="#FFFFFF" />
            <path d="M20 7.6 12.6 10.6v6c0 5.1 3.1 9.2 7.4 10.8 4.3-1.6 7.4-5.7 7.4-10.8v-6L20 7.6Z" fill="#1B365D" />
            <rect x="15.6" y="15.6" width="8.8" height="7.4" rx="1.2" fill="#FFFFFF" />
            <path d="M17.3 15.6v-1.9a2.7 2.7 0 0 1 5.4 0v1.9" stroke="#FFFFFF" strokeWidth="1.6" fill="none" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 30, fontWeight: 800, letterSpacing: 1 }}>SKALE MUNDI</div>
            <div style={{ fontSize: 14, letterSpacing: 6, color: "#A9B6C9", marginTop: 4 }}>CYBERSECURITY</div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 760 }}>
          <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1 }}>
            Ciberseguridad e infraestructura TI
          </div>
          <div style={{ fontSize: 30, color: "#A9B6C9", marginTop: 24 }}>
            Protección, servidores, redes y respaldos para su empresa.
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 22, color: "#16B8C4" }}>tecnologiaskale.com</div>
      </div>
    ),
    size,
  );
}
