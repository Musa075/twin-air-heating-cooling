import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import StickyMobileCTA from "@/components/ui/StickyMobileCTA";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Twin Air Heating & Cooling | HVAC Service in Lenox, GA",
  description:
    "Twin Air Heating and Cooling is Lenox, GA's top-rated HVAC service provider. Expert AC repair, heating installation, furnace maintenance, and emergency services. Call (877) 894-6247.",
  keywords: [
    "HVAC Company Lenox GA",
    "AC Repair Lenox GA",
    "Heating Repair Lenox GA",
    "Emergency HVAC Services Lenox",
    "Air Conditioning Installation Lenox",
    "Tifton HVAC",
    "Adel AC Repair",
    "Valdosta heating and cooling",
  ],
  metadataBase: new URL("https://twinairheatingcooling.com"),
  openGraph: {
    title: "Twin Air Heating & Cooling | HVAC Service in Lenox, GA",
    description:
      "Reliable Comfort. Honest Service. Fast HVAC Solutions for Lenox, GA and surrounding areas.",
    url: "https://twinairheatingcooling.com",
    siteName: "Twin Air Heating and Cooling",
    images: [
      {
        url: "/images/hero-home.jpg",
        width: 1200,
        height: 630,
        alt: "Twin Air Heating and Cooling HVAC Services",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    "name": "Twin Air Heating and Cooling",
    "image": "https://twinairheatingcooling.com/images/hero-home.jpg",
    "@id": "https://twinairheatingcooling.com/#business",
    "url": "https://twinairheatingcooling.com",
    "telephone": "+18778946247",
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "3812 Judge Lott Rd",
      "addressLocality": "Lenox",
      "addressRegion": "GA",
      "postalCode": "31637",
      "addressCountry": "US",
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 31.272102,
      "longitude": -83.473523,
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      "opens": "00:00",
      "closes": "23:59",
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.2",
      "reviewCount": "48",
    },
    "areaServed": [
      { "@type": "Place", "name": "Lenox, GA" },
      { "@type": "Place", "name": "Tifton, GA" },
      { "@type": "Place", "name": "Adel, GA" },
      { "@type": "Place", "name": "Nashville, GA" },
      { "@type": "Place", "name": "Valdosta, GA" },
      { "@type": "Place", "name": "Sparks, GA" },
    ],
  };

  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-light-bg text-text-primary selection:bg-primary-electric/20 selection:text-primary-navy">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <StickyMobileCTA />
      </body>
    </html>
  );
}
