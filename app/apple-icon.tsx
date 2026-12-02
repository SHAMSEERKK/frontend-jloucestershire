import { ImageResponse } from "next/og";
import { emblemPaths, viewBoxes } from "@/components/logo-paths";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Home-screen icon on Apple devices: the NALA horseman in white on the brand green (iOS rounds the corners).
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#2d6a4f" }}>
        <svg viewBox={viewBoxes.emblem} width={90} height={120} fill="#ffffff">
          {emblemPaths.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </svg>
      </div>
    ),
    size,
  );
}
