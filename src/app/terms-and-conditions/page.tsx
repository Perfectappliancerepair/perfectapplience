import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyBottomBar from "@/components/StickyBottomBar";
import PageHeaderBanner from "@/components/PageHeaderBanner";
import OwnerReviewNotice from "@/components/OwnerReviewNotice";
import {
  BUSINESS_NAME,
  NON_AFFILIATION_NOTICE,
  SERVICE_AREA_LABEL,
  SITE_URL,
} from "@/lib/site";

export const metadata: Metadata = {
  title: `Terms & Conditions | ${BUSINESS_NAME}`,
  description:
    "Service enquiry, doorstep inspection, repair approval, pricing communication, and owner-review placeholders for Perfect Appliance Repair.",
  alternates: {
    canonical: `${SITE_URL}/terms-and-conditions`,
  },
};

export default function TermsAndConditionsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 selection:bg-orange-500 selection:text-white">
      <Navbar />

      <main className="flex-1">
        <PageHeaderBanner
          badge="Service Terms"
          titlePrefix="Terms &"
          titleAccent="Conditions"
          description={`General terms for doorstep washing machine inspection and repair enquiries with ${BUSINESS_NAME}.`}
          metaText="Draft with Owner-Confirmation Placeholders • Last Updated: December 5, 2026"
        />

        <section className="py-12 sm:py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <OwnerReviewNotice title="Commercial Terms Pending Business Owner Approval">
              <p>
                No pricing, inspection fee, payment method, cancellation fee, refund, or warranty term has been invented here. Where business policies are not yet confirmed by the owner, clearly marked placeholders are shown below for review and completion prior to publishing final commercial terms.
              </p>
            </OwnerReviewNotice>

            <article className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-3">
              <h2 className="text-xl font-extrabold text-slate-900">
                1. Independent Service Provider Status
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {BUSINESS_NAME} operates as an independent individual doorstep service provider specializing in washing machine repair in {SERVICE_AREA_LABEL.toLowerCase()}. {NON_AFFILIATION_NOTICE}
              </p>
            </article>

            <article className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-3">
              <h2 className="text-xl font-extrabold text-slate-900">
                2. Service Enquiries &amp; Appointment Scheduling
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Enquiries submitted by phone, WhatsApp, or email are subject to locality coverage confirmation and mutual appointment availability. Submitting an enquiry does not automatically confirm a visit slot until agreed directly with the service provider.
              </p>
            </article>

            <article className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-3">
              <h2 className="text-xl font-extrabold text-slate-900">
                3. On-Site Inspection &amp; Repair Approval
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Repair feasibility depends on the washing machine&apos;s make, model, physical condition, and spare part availability. After inspecting the washing machine at your doorstep, the identified fault and estimated repair charges are communicated to you before repair work begins. Work proceeds only with your approval.
              </p>
            </article>

            <article className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-extrabold text-slate-900">
                4. Inspection Charges, Pricing &amp; Payment Terms
              </h2>
              <OwnerReviewNotice title="Inspection Fee & Payment Methods">
                <p>
                  <strong>Inspection / Visit Charge:</strong> [OWNER CONFIRMATION REQUIRED — State whether a fixed inspection/visit charge applies if the customer declines repair, and specify the exact amount if applicable.]
                </p>
                <p>
                  <strong>Accepted Payment Methods:</strong> [OWNER CONFIRMATION REQUIRED — Specify accepted payment modes (e.g., Cash, UPI, Bank Transfer) and when payment is collected (upon completion of agreed work).]
                </p>
              </OwnerReviewNotice>
            </article>

            <article className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-extrabold text-slate-900">
                5. Spare Parts &amp; Post-Repair Warranty
              </h2>
              <OwnerReviewNotice title="Warranty Policy">
                <p>
                  <strong>Service / Spare Part Warranty:</strong> [OWNER CONFIRMATION REQUIRED — Confirm whether any workmanship or replacement-part warranty is offered, its exact duration, and exclusions. Do not advertise warranty unless confirmed.]
                </p>
              </OwnerReviewNotice>
            </article>

            <article className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-extrabold text-slate-900">
                6. Cancellations, Rescheduling &amp; Refunds
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                If you need to cancel or reschedule an appointment, please inform us as early as possible by phone or WhatsApp. Specific cancellation and refund rules are pending owner confirmation on our{" "}
                <Link
                  href="/cancellation-refund-policy"
                  className="text-orange-600 hover:text-orange-700 font-semibold underline underline-offset-2"
                >
                  Cancellation &amp; Refund Policy
                </Link>{" "}
                page.
              </p>
            </article>

            <article className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-3">
              <h2 className="text-xl font-extrabold text-slate-900">
                7. Contact
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Questions about these terms may be directed via our{" "}
                <Link
                  href="/contact-us"
                  className="text-orange-600 hover:text-orange-700 font-semibold underline underline-offset-2"
                >
                  Contact Us
                </Link>{" "}
                page.
              </p>
            </article>
          </div>
        </section>
      </main>

      <Footer />
      <StickyBottomBar />
    </div>
  );
}
