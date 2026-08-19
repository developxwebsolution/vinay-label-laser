import type { Metadata } from "next";
import { Inter, Fraunces, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import QuoteModal from "@/components/QuoteModal";
import { QuoteModalProvider } from "@/components/QuoteModalContext";
import { site } from "@/data/site";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const jbmono = JetBrains_Mono({
  variable: "--font-jbmono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Vinay Label & Laser | Premium Labels, Tags & Laser Solutions in Delhi",
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "woven labels",
    "garment tags",
    "printed labels",
    "hang tags",
    "heat transfer labels",
    "PVC tags",
    "laser cutting Delhi",
    "laser engraving Delhi",
    "label manufacturer Delhi",
  ],
  openGraph: {
    title: "Vinay Label & Laser | Premium Labels, Tags & Laser Solutions in Delhi",
    description: site.description,
    url: site.url,
    siteName: site.name,
    images: ["/images/og-image.svg"],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vinay Label & Laser | Premium Labels, Tags & Laser Solutions in Delhi",
    description: site.description,
    images: ["/images/og-image.svg"],
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable} ${jbmono.variable}`}>
      <body className="min-h-screen flex flex-col font-sans antialiased bg-[#F8F8F6] text-[#111111]">
        <QuoteModalProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingWhatsApp />
          <QuoteModal />
        </QuoteModalProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "LocalBusiness",
              name: site.name,
              image: `${site.url}/images/og-image.svg`,
              url: site.url,
              telephone: site.phoneNumber,
              address: {
                "@type": "PostalAddress",
                streetAddress: `${site.address.line1}, ${site.address.line2}`,
                addressLocality: site.address.city,
                postalCode: site.address.pincode,
                addressCountry: "IN",
              },
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: site.rating,
                reviewCount: site.ratingCount,
              },
              areaServed: "IN",
              foundingDate: String(site.established),
            }),
          }}
        />
      </body>
    </html>
  );
}
