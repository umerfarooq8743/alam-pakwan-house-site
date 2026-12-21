import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { ArchClipDef } from "@/components/brand/Logo";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { JsonLd } from "@/components/seo/JsonLd";
import { authorMetadata } from "@/config/author";
import { BUSINESS } from "@/config/business";
import { localBusinessJsonLd, organizationJsonLd, SITE_URL, websiteJsonLd } from "@/lib/seo";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import { ShowcaseNotice } from "@/components/layout/ShowcaseNotice";

/* Self-hosted variable fonts from the original project (Fontsource). */
const fraunces = localFont({
  src: [
    { path: "../fonts/fraunces-latin-wght-normal.woff2", style: "normal", weight: "100 900" },
    { path: "../fonts/fraunces-latin-wght-italic.woff2", style: "italic", weight: "100 900" },
  ],
  variable: "--font-fraunces",
  display: "swap",
  fallback: ["Georgia", "serif"],
});

const manrope = localFont({
  src: [{ path: "../fonts/manrope-latin-wght-normal.woff2", style: "normal", weight: "200 800" }],
  variable: "--font-manrope",
  display: "swap",
  fallback: ["system-ui", "Segoe UI", "Roboto", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BUSINESS.name}: Premium Pakistani Catering in Karachi`,
    template: `%s | ${BUSINESS.name}`,
  },
  description:
    "Wedding, mehndi, birthday, family and corporate catering in Karachi. Biryani, pulao, qorma, karahi, kababs and desserts. Request a quote from Alam Pakwan House.",
  applicationName: BUSINESS.name,
  ...authorMetadata(),
  publisher: BUSINESS.name,
  keywords: ["catering services in Karachi", "wedding catering Karachi", "event catering Karachi", "Pakistani food catering Karachi", "catering packages Karachi", "biryani deg Karachi"],
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: BUSINESS.name, locale: "en_PK", url: "/" },
  twitter: { card: "summary_large_image" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F9F5EC" },
    { media: "(prefers-color-scheme: dark)", color: "#071C16" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-PK" className={`${fraunces.variable} ${manrope.variable}`} suppressHydrationWarning>
      <head>
        {/* Runs before first paint (hard loads). On the client it is inert text/plain, which avoids React's script warning. */}
        <script
          type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }}
        />
      </head>
      <body className="flex min-h-dvh flex-col">
        <ArchClipDef />
        <Header />
        <main id="main" className="flex-1">
          <ShowcaseNotice />
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
        <JsonLd data={[organizationJsonLd(), localBusinessJsonLd(), websiteJsonLd()]} />
      </body>
    </html>
  );
}
