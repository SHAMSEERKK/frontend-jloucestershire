import { ImageResponse } from "next/og";
import { emblemPaths, rulePaths, viewBoxes, wordmarkPaths } from "@/components/logo-paths";

export const alt = "NALA — Royal Indian Cuisine";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const green = "#2d6a4f";
const mint = "#eef4ee";

// Share image for every page: the NALA logo in green on a soft green card, on white.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          padding: 40,
          background: "#ffffff",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: mint,
            borderRadius: 48,
          }}
        >
          <svg viewBox={viewBoxes.full} width={400} height={266} fill={green}>
            {emblemPaths.map((d, i) => (
              <path key={`e${i}`} d={d} />
            ))}
            <g fillRule="evenodd">
              {rulePaths.map((d, i) => (
                <path key={`r${i}`} d={d} />
              ))}
            </g>
            {wordmarkPaths.map((d, i) => (
              <path key={`w${i}`} d={d} />
            ))}
          </svg>
          <div style={{ marginTop: 40, fontSize: 26, letterSpacing: 8, color: green, textTransform: "uppercase" }}>
            Royal Indian Cuisine
          </div>
        </div>
      </div>
    ),
    size,
  );
}
