import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const SOCIAL_CARD_SIZE = {
  width: 1200,
  height: 630,
} as const;

export const SOCIAL_CARD_ALT =
  "Ayush Vishwakarma — Full Stack, Android & AI Architect";

let fontsCache:
  | Promise<
      {
        name: string;
        data: Buffer;
        weight: 400 | 600 | 700;
        style: "normal";
      }[]
    >
  | undefined;

function loadSocialCardFonts() {
  if (!fontsCache) {
    const fontsDir = join(process.cwd(), "assets", "fonts");
    fontsCache = Promise.all([
      readFile(join(fontsDir, "Geist-Regular.ttf")),
      readFile(join(fontsDir, "Geist-SemiBold.ttf")),
      readFile(join(fontsDir, "Geist-Bold.ttf")),
      readFile(join(fontsDir, "GeistMono-Regular.ttf")),
    ]).then(([geistRegular, geistSemiBold, geistBold, geistMono]) => [
      {
        name: "Geist",
        data: geistRegular,
        weight: 400 as const,
        style: "normal" as const,
      },
      {
        name: "Geist",
        data: geistSemiBold,
        weight: 600 as const,
        style: "normal" as const,
      },
      {
        name: "Geist",
        data: geistBold,
        weight: 700 as const,
        style: "normal" as const,
      },
      {
        name: "Geist Mono",
        data: geistMono,
        weight: 400 as const,
        style: "normal" as const,
      },
    ]);
  }
  return fontsCache;
}

/**
 * Generates the shared 1200x630 minimal obsidian social preview card
 * used for OpenGraph and Twitter link unfurls.
 */
export async function createSocialCardImage() {
  const fonts = await loadSocialCardFonts();

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#060608",
          padding: "32px",
          fontFamily: "Geist",
          position: "relative",
        }}
      >
        {/* Outer architectural obsidian card matching site glass-card tokens */}
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            borderRadius: "24px",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            backgroundColor: "#09090c",
            backgroundImage:
              "radial-gradient(ellipse 80% 55% at 50% 0%, rgba(255, 255, 255, 0.06), transparent 72%)",
            padding: "52px 64px",
          }}
        >
          {/* Top header: AV Monogram + Discipline label */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "18px",
              }}
            >
              <div
                style={{
                  width: "52px",
                  height: "52px",
                  borderRadius: "14px",
                  backgroundColor: "rgba(255, 255, 255, 0.04)",
                  border: "1px solid rgba(255, 255, 255, 0.14)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  width="30"
                  height="30"
                  viewBox="0 0 512 512"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M190 190 L286 410 L382 190"
                    stroke="#71717a"
                    strokeWidth="46"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M226 150 L130 370 M226 150 L322 370 M165 300 L287 300"
                    stroke="#f4f4f5"
                    strokeWidth="46"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <span
                style={{
                  fontFamily: "Geist Mono",
                  fontSize: "15px",
                  letterSpacing: "0.18em",
                  color: "#a1a1aa",
                  textTransform: "uppercase",
                }}
              >
                Software Builder & Digital Architect
              </span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                padding: "8px 18px",
                borderRadius: "9999px",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                backgroundColor: "rgba(255, 255, 255, 0.03)",
              }}
            >
              <div
                style={{
                  width: "7px",
                  height: "7px",
                  borderRadius: "9999px",
                  backgroundColor: "#e4e4e7",
                }}
              />
              <span
                style={{
                  fontFamily: "Geist Mono",
                  fontSize: "14px",
                  letterSpacing: "0.12em",
                  color: "#d4d4d8",
                  textTransform: "uppercase",
                }}
              >
                Portfolio
              </span>
            </div>
          </div>

          {/* Center primary identity block */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div
              style={{
                fontSize: "74px",
                fontWeight: 700,
                letterSpacing: "-0.04em",
                lineHeight: 1.08,
                color: "#ffffff",
              }}
            >
              Ayush Vishwakarma
            </div>
            <div
              style={{
                fontSize: "32px",
                fontWeight: 400,
                letterSpacing: "-0.02em",
                lineHeight: 1.3,
                color: "#a1a1aa",
                marginTop: "14px",
              }}
            >
              Full Stack, Android & AI Architect
            </div>
            <div
              style={{
                fontSize: "21px",
                fontWeight: 400,
                lineHeight: 1.45,
                color: "#71717a",
                marginTop: "16px",
              }}
            >
              Building ERP suites, offline-first POS, mobile apps & production AI systems.
            </div>
          </div>

          {/* Bottom metadata bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: "1px solid rgba(255, 255, 255, 0.08)",
              paddingTop: "24px",
              width: "100%",
            }}
          >
            <span
              style={{
                fontFamily: "Geist Mono",
                fontSize: "17px",
                color: "#71717a",
                letterSpacing: "0.04em",
              }}
            >
              Next.js · Kotlin · Expo · Supabase · AI Agents
            </span>
            <span
              style={{
                fontFamily: "Geist Mono",
                fontSize: "19px",
                color: "#f4f4f5",
                letterSpacing: "0.02em",
              }}
            >
              ayushh.me
            </span>
          </div>
        </div>
      </div>
    ),
    {
      ...SOCIAL_CARD_SIZE,
      fonts,
    }
  );
}
