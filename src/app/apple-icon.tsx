import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#101C32",
        }}
      >
        <svg width="120" height="120" viewBox="0 0 40 40">
          <path
            d="M20 4.5 9.5 8.7v8.3c0 7 4.6 12.6 10.5 14.5 5.9-1.9 10.5-7.5 10.5-14.5V8.7L20 4.5Z"
            fill="#1B365D"
            stroke="#16B8C4"
            strokeWidth="1.4"
          />
          <rect x="15.6" y="15.8" width="8.8" height="7.4" rx="1.2" fill="#F3F6FA" />
          <path d="M17.3 15.8v-1.9a2.7 2.7 0 0 1 5.4 0v1.9" stroke="#F3F6FA" strokeWidth="1.6" fill="none" />
          <circle cx="20" cy="19" r="1.2" fill="#1B365D" />
        </svg>
      </div>
    ),
    size,
  );
}
