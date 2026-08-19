import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import SmoothScroll from "./components/SmoothScroll";
import { contactInfo } from "./lib/data";

// Variable names kept as --font-jost / --font-cormorant so every component
// that already references them (via font-sans / font-serif utilities and
// var(--font-cormorant) inline styles) picks up the new faces with no
// further changes.
const jost = Inter({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

const cormorant = Fraunces({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: "variable",
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT", "WONK"],
});

const SITE_URL = "https://www.fidatolightings.com";
const DESCRIPTION =
  "High-end lighting solutions for discerning clients who demand nothing but the best. Spot & track, magnetic, linear, COB and bespoke LED lighting — Lighting the Extraordinary.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "FIDATO — Architecture in Light",
    template: "%s",
  },
  description: DESCRIPTION,
  applicationName: "FIDATO",
  keywords: [
    "FIDATO",
    "luxury lighting",
    "architectural lighting",
    "magnetic track light",
    "LED lighting",
    "COB light",
    "linear light",
    "downlighter",
    "bespoke lighting",
    "lighting Ahmedabad",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "FIDATO",
    title: "FIDATO — Architecture in Light",
    description: DESCRIPTION,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "FIDATO — Architecture in Light",
    description: DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "FIDATO Lighting",
  url: SITE_URL,
  logo: `${SITE_URL}/fidato-logo-green.png`,
  slogan: "Lighting the Extraordinary",
  email: contactInfo.email,
  telephone: contactInfo.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "2, Chandrasen Bunglows, Judges Bunglow Lane Road, Opp. Atithi Hotel, Satellite",
    addressLocality: "Ahmedabad",
    postalCode: "380015",
    addressCountry: "IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jost.variable} ${cormorant.variable}`}>
      <body className="bg-paper font-sans text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <SmoothScroll>
          <Header />
          {children}
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
