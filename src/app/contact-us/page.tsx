import type { Metadata } from "next";
import { Phone, MessageSquare, Mail, MapPin, Calendar, Info } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyBottomBar from "@/components/StickyBottomBar";
import PageHeaderBanner from "@/components/PageHeaderBanner";
import ContactEnquiryForm from "@/components/ContactEnquiryForm";
import OwnerReviewNotice from "@/components/OwnerReviewNotice";
import {
  AVAILABILITY_LABEL,
  BUSINESS_MODEL_NOTE,
  BUSINESS_NAME,
  EMAIL,
  EMAIL_HREF,
  NON_AFFILIATION_NOTICE,
  PHONE_DISPLAY,
  PHONE_HREF,
  SERVICE_AREA_LABEL,
  SITE_URL,
  buildWhatsAppHref,
} from "@/lib/site";

export const metadata: Metadata = {
  title: `Contact Us | ${BUSINESS_NAME}`,
  description:
    "Contact Perfect Appliance Repair for doorstep washing machine repair enquiries in selected areas of Navi Mumbai via phone, WhatsApp, or email.",
  alternates: {
    canonical: `${SITE_URL}/contact-us`,
  },
};

export default function ContactUsPage() {
  const whatsappHref = buildWhatsAppHref();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 selection:bg-orange-500 selection:text-white">
      <Navbar />

      <main className="flex-1">
        <PageHeaderBanner
          badge="Contact Us"
          titlePrefix="Contact"
          titleAccent={BUSINESS_NAME}
          description="Reach out directly by phone, WhatsApp, or email to enquire about doorstep washing machine inspection and repair in selected areas of Navi Mumbai."
        />

        <section className="py-12 sm:py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Direct Contact Cards */}
              <div className="lg:col-span-5 space-y-4">
                <div className="bg-slate-900 text-white rounded-3xl border border-slate-800 p-6 sm:p-7 space-y-5 shadow-lg">
                  <h2 className="text-xl font-extrabold">Direct Contact Channels</h2>

                  <a
                    href={PHONE_HREF}
                    className="flex items-center gap-3.5 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 rounded-2xl p-4 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-400 shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Phone</p>
                      <p className="font-bold text-white text-sm sm:text-base">
                        {PHONE_DISPLAY}
                      </p>
                    </div>
                  </a>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3.5 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 rounded-2xl p-4 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">WhatsApp</p>
                      <p className="font-bold text-white text-sm sm:text-base">
                        {PHONE_DISPLAY}
                      </p>
                    </div>
                  </a>

                  <a
                    href={EMAIL_HREF}
                    className="flex items-center gap-3.5 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 rounded-2xl p-4 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">Email</p>
                      <p className="font-bold text-white text-sm sm:text-base break-all">
                        {EMAIL}
                      </p>
                    </div>
                  </a>

                  <div className="border-t border-slate-800 pt-4 space-y-3 text-xs sm:text-sm text-slate-300">
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-white">Service Area:</strong>{" "}
                        {SERVICE_AREA_LABEL}. {BUSINESS_MODEL_NOTE}
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Calendar className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-white">Availability:</strong>{" "}
                        {AVAILABILITY_LABEL}
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Info className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                      <span>{NON_AFFILIATION_NOTICE}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Enquiry Builder Form */}
              <div className="lg:col-span-7 space-y-6">
                <ContactEnquiryForm />

                <OwnerReviewNotice title="Contact Details & Operating Hours">
                  <p>
                    1. Confirm that phone number <strong>{PHONE_DISPLAY}</strong> and email <strong>{EMAIL}</strong> are actively controlled by the business owner.
                  </p>
                  <p>
                    2. Confirm exact working days and service hours before displaying fixed operating hours publicly.
                  </p>
                  <p>
                    3. Any previously displayed unverified street address has been removed because no commercial walk-in office exists.
                  </p>
                </OwnerReviewNotice>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <StickyBottomBar />
    </div>
  );
}
