import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Phone, MessageSquare, Building2, Info } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyBottomBar from "@/components/StickyBottomBar";
import ContactCTA from "@/components/ContactCTA";
import PageHeaderBanner from "@/components/PageHeaderBanner";
import OwnerReviewNotice from "@/components/OwnerReviewNotice";
import {
  BUSINESS_NAME,
  PHONE_DISPLAY,
  PHONE_HREF,
  SERVICE_AREA_LABEL,
  SITE_URL,
  buildWhatsAppHref,
} from "@/lib/site";

export const metadata: Metadata = {
  title: `Service Areas | ${BUSINESS_NAME}`,
  description:
    "Doorstep washing machine repair service coverage information for selected areas of Navi Mumbai. No physical branches or commercial walk-in offices.",
  alternates: {
    canonical: `${SITE_URL}/service-areas`,
  },
};

export default function ServiceAreasPage() {
  const whatsappHref = buildWhatsAppHref();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 selection:bg-orange-500 selection:text-white">
      <Navbar />

      <main className="flex-1">
        <PageHeaderBanner
          badge="Service Coverage"
          titlePrefix="Doorstep Service in"
          titleAccent={SERVICE_AREA_LABEL}
          description="Perfect Appliance Repair operates as a mobile doorstep washing machine repair service in selected areas of Navi Mumbai without physical branch offices."
        />

        <section className="py-12 sm:py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <article className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-3">
                <div className="w-11 h-11 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-600">
                  <MapPin className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-extrabold text-slate-900">
                  How Service-Area Coverage Works
                </h2>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  Doorstep home visits are offered in <strong>selected areas of Navi Mumbai</strong> based on your sector, building location, and daily appointment schedule. Please call or send a WhatsApp message with your exact locality before booking so we can confirm whether your area is currently served.
                </p>
              </article>

              <article className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-3">
                <div className="w-11 h-11 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700">
                  <Building2 className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-extrabold text-slate-900">
                  No Local Branch Offices
                </h2>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  Perfect Appliance Repair is an independent individual home-service provider. We do <strong>not</strong> operate physical repair shops, regional counters, or branch offices in any Navi Mumbai node—all inspections take place at the customer&apos;s home.
                </p>
              </article>
            </div>

            <OwnerReviewNotice title="Verified Locality List Required">
              <p>
                Because only &ldquo;Selected areas of Navi Mumbai&rdquo; is confirmed at this stage, any previously displayed unverified locality list and city-wide claims have been removed to avoid inaccurate coverage statements.
              </p>
              <p>
                <strong>Action for Owner:</strong> Please confirm and list only the specific Navi Mumbai sectors or localities actually served.
              </p>
            </OwnerReviewNotice>

            <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-5">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                <div className="space-y-1.5">
                  <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
                    Confirm Coverage for Your Locality
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Share your sector or locality name in Navi Mumbai along with your washing machine type by phone or WhatsApp to check doorstep availability.
                  </p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={PHONE_HREF}
                  className="inline-flex items-center justify-center gap-2 bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold px-5 py-3 rounded-xl transition-colors"
                >
                  <Phone className="w-4 h-4 fill-current" />
                  <span>Call {PHONE_DISPLAY}</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold px-5 py-3 rounded-xl transition-colors"
                >
                  <MessageSquare className="w-4 h-4 fill-current" />
                  <span>Check on WhatsApp</span>
                </a>
                <Link
                  href="/contact-us"
                  className="inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-bold px-5 py-3 rounded-xl transition-colors"
                >
                  <span>Go to Contact Us</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <ContactCTA />
      </main>

      <Footer />
      <StickyBottomBar />
    </div>
  );
}
