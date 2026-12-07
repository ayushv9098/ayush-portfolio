import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AgentationProvider } from "@/components/AgentationProvider";
import Clarity from "@/components/analytics/Clarity";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteTitle = "Ayush Vishwakarma | Full Stack, Android & AI Architect";
const siteDescription =
  "Self-taught Full Stack, Android & AI Architect building school ERP suites, offline-first POS, mobile apps, and production web software at AV Infra Tech.";

export const viewport: Viewport = {
  themeColor: "#060608",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://ayushh.me"),
  title: siteTitle,
  description: siteDescription,
  alternates: {
    canonical: "/",
  },
  manifest: "/manifest.webmanifest",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  keywords: [
    "Ayush Vishwakarma",
    "Full Stack Architect",
    "Android Architect",
    "AI Systems Builder",
    "Next.js",
    "TypeScript",
    "Kotlin",
    "Jetpack Compose",
    "React Native",
    "Expo",
    "Supabase",
    "Offline POS",
    "School ERP",
    "AV Infra Tech",
    "Portfolio",
  ],
  authors: [{ name: "Ayush Vishwakarma", url: "https://ayushh.me" }],
  creator: "Ayush Vishwakarma",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://ayushh.me",
    title: siteTitle,
    description: siteDescription,
    siteName: "Ayush Vishwakarma Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    creator: "@ayushv9098",
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/ayush-profile.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": "https://ayushh.me/#person",
        name: "Ayush Vishwakarma",
        url: "https://ayushh.me",
        image: "https://ayushh.me/ayush-profile.png",
        email: "ayushvishvakarma956@gmail.com",
        jobTitle: "Full Stack, Android & AI Architect",
        worksFor: {
          "@id": "https://ayushh.me/#organization",
        },
        homeLocation: {
          "@type": "Country",
          name: "India",
        },
        knowsAbout: [
          "Full Stack Development",
          "Next.js",
          "TypeScript",
          "Android Development",
          "Kotlin",
          "Jetpack Compose",
          "React Native",
          "Expo",
          "Supabase",
          "PostgreSQL",
          "Offline-First POS",
          "AI Agents",
          "Model Context Protocol",
        ],
        sameAs: [
          "https://www.linkedin.com/in/ayush-vishwakarma-82573a358/",
          "https://github.com/ayushv9098",
          "https://www.instagram.com/ayusxh_.10",
          "https://x.com/ayushv9098",
          "https://avinfra.vercel.app",
        ],
        description: siteDescription,
      },
      {
        "@type": "Organization",
        "@id": "https://ayushh.me/#organization",
        name: "AV Infra Tech",
        url: "https://avinfra.vercel.app",
        founder: {
          "@id": "https://ayushh.me/#person",
        },
      },
      {
        "@type": "WebSite",
        "@id": "https://ayushh.me/#website",
        url: "https://ayushh.me",
        name: "Ayush Vishwakarma Portfolio",
        publisher: {
          "@id": "https://ayushh.me/#person",
        },
        inLanguage: "en-US",
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className="min-h-screen bg-[#060608] text-[#f5f5f7] antialiased selection:bg-white/20 selection:text-white flex flex-col relative">
        {children}
        <AgentationProvider />
        <Clarity />
      </body>
    </html>
  );
}
