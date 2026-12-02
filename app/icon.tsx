import { ImageResponse } from "next/og";
import { emblemPaths, viewBoxes } from "@/components/logo-paths";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

// Browser-tab icon: the NALA horseman in white on the brand green, with rounded corners.
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#2d6a4f", borderRadius: 8 }}>
        <svg viewBox={viewBoxes.emblem} width={18} height={24} fill="#ffffff">
          {emblemPaths.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </svg>
      </div>
    ),
    size,
  );
}
