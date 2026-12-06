import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Brands from "@/components/Brands";
import Features from "@/components/Features";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import StickyBottomBar from "@/components/StickyBottomBar";
import {
  BUSINESS_NAME,
  EMAIL,
  PHONE_DISPLAY,
  SERVICE_AREA_LABEL,
  SITE_URL,
} from "@/lib/site";

export const metadata: Metadata = {
  title: `${BUSINESS_NAME} | Independent Washing Machine Repair in Navi Mumbai`,
  description:
    "Independent doorstep washing machine repair in selected areas of Navi Mumbai for front load, top load, fully automatic, and semi-automatic machines. Call +91 63882 39273.",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: `${BUSINESS_NAME} | Independent Washing Machine Repair in Navi Mumbai`,
    description:
      "Independent doorstep washing machine repair service in selected areas of Navi Mumbai. Front load, top load, fully automatic & semi-automatic washer inspection and repair.",
    url: SITE_URL,
    siteName: BUSINESS_NAME,
    type: "website",
    images: [
      {
        url: `${SITE_URL}/images/hero.jpg`,
        alt: "Doorstep washing machine inspection and repair in Navi Mumbai",
      },
    ],
  },
};

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HomeAndConstructionBusiness",
        "@id": `${SITE_URL}/#business`,
        name: BUSINESS_NAME,
        url: SITE_URL,
        telephone: PHONE_DISPLAY,
        email: EMAIL,
        image: `${SITE_URL}/logo.jpeg`,
        description:
          "Independent doorstep washing machine repair service provider serving selected areas of Navi Mumbai.",
        areaServed: {
          "@type": "Place",
          name: SERVICE_AREA_LABEL,
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: BUSINESS_NAME,
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 selection:bg-orange-500 selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <Navbar />

      <main className="flex-1">
        <Hero />
        <Services />
        <Brands />
        <Features />
        <ContactCTA />
      </main>

      <Footer />
      <StickyBottomBar />
    </div>
  );
}
