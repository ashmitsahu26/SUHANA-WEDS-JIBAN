import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Great_Vibes,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-script",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

function resolveSiteUrl(): URL {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return new URL(explicit);
  const netlifyUrl = process.env.URL || process.env.DEPLOY_PRIME_URL;
  if (netlifyUrl) return new URL(netlifyUrl);
  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProd) return new URL(`https://${vercelProd}`);
  const vercelUrl = process.env.VERCEL_URL;
  if (vercelUrl) return new URL(`https://${vercelUrl}`);
  return new URL("http://localhost:3000");
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#460b19",
};

export const metadata: Metadata = {
  metadataBase: resolveSiteUrl(),
  title: "Suhana & Jiban — Engagement Invitation | 14 December 2026",
  description:
    "With love, we invite you to celebrate the engagement of Suhana & Jiban on 14 December 2026, 12 PM onwards at MM Royal Palace, Bhawanipatna.",
  openGraph: {
    title: "Suhana & Jiban — Royal Engagement Invitation",
    description:
      "14 December 2026 • 12 PM onwards • MM Royal Palace, Bhawanipatna. Join us with your blessings and love.",
    type: "website",
    locale: "en_IN",
    siteName: "Suhana & Jiban Engagement Invitation",
  },
  twitter: {
    card: "summary_large_image",
    title: "Suhana & Jiban — Engagement Invitation",
    description:
      "14 December 2026 • 12 PM onwards • MM Royal Palace, Bhawanipatna.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${greatVibes.variable} ${plusJakarta.variable}`}
    >
      <body className="min-h-screen bg-ivory-silk text-[var(--ink)] antialiased selection:bg-[#7b1e32] selection:text-[#fbf7f0]">
        {children}
      </body>
    </html>
  );
}
