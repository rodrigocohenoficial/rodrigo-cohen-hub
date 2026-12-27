import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const OG_SIZE = { width: 1200, height: 630 };

const BRASS = "#B0843B";

// Fonte guardada no projeto: o build não depende do Google Fonts estar no ar
const frauncesFontPromise = readFile(
  join(process.cwd(), "assets/fonts/Fraunces-SemiBold.ttf")
);

export async function imagemOG({
  eyebrow,
  title,
  bg = "#122E24",
  text = "#F2EDE2",
}: {
  eyebrow: string;
  title: string;
  bg?: string;
  text?: string;
}) {
  const footerColor =
    bg === "#F2EDE2" || bg === "#FBF8F1"
      ? "rgba(28, 27, 23, 0.4)"
      : "rgba(242, 237, 226, 0.4)";

  const fraunces = await frauncesFontPromise;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: bg,
          padding: 0,
        }}
      >
        {/* Brass filete */}
        <div
          style={{
            width: "100%",
            height: 5,
            background: BRASS,
            flexShrink: 0,
          }}
        />

        {/* Content */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 72px",
            gap: 0,
          }}
        >
          {/* Eyebrow */}
          <div
            style={{
              fontSize: 18,
              fontWeight: 600,
              color: BRASS,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              marginBottom: 20,
            }}
          >
            {eyebrow}
          </div>

          {/* Title */}
          <div
            style={{
              fontSize: title.length > 60 ? 44 : title.length > 40 ? 52 : 58,
              fontFamily: "Fraunces",
              fontWeight: 600,
              color: text,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              maxWidth: "90%",
            }}
          >
            {title}
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "0 72px 36px",
            fontSize: 16,
            fontWeight: 600,
            color: footerColor,
            letterSpacing: "0.06em",
          }}
        >
          <span>rodrigocohen.com.br</span>
          <span>Menos tela. Mais vida.</span>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        {
          name: "Fraunces",
          data: fraunces,
          style: "normal",
          weight: 600,
        },
      ],
    }
  );
}
