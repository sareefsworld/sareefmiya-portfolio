import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Sareef Miya — Social Media Manager & Content Creator";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PHOTO_ASPECT = 1878 / 1056;
const PHOTO_HEIGHT = 560;
const PHOTO_WIDTH = Math.round(PHOTO_HEIGHT * PHOTO_ASPECT);

export default async function Image() {
  const photoData = await readFile(
    join(process.cwd(), "public/images/hero-photo.png")
  );
  const photoSrc = `data:image/png;base64,${photoData.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "#ffffff",
        }}
      >
        <div
          style={{
            display: "flex",
            position: "absolute",
            top: 56,
            left: 64,
            fontSize: 220,
            fontWeight: 600,
            letterSpacing: "-0.03em",
            lineHeight: 0.85,
            color: "#0a0a0a",
          }}
        >
          Sareef
        </div>

        <img
          src={photoSrc}
          alt=""
          width={PHOTO_WIDTH}
          height={PHOTO_HEIGHT}
          style={{
            position: "absolute",
            bottom: 0,
            left: (1200 - PHOTO_WIDTH) / 2,
          }}
        />
      </div>
    ),
    { ...size }
  );
}
