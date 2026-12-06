import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyBottomBar from "@/components/StickyBottomBar";
import PageHeaderBanner from "@/components/PageHeaderBanner";
import OwnerReviewNotice from "@/components/OwnerReviewNotice";
import { BUSINESS_NAME, PHONE_DISPLAY, PHONE_HREF, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Cancellation & Refund Policy | ${BUSINESS_NAME}`,
  description:
    "Cancellation and refund policy status and owner-review placeholders for Perfect Appliance Repair.",
  alternates: {
    canonical: `${SITE_URL}/cancellation-refund-policy`,
  },
};

export default function CancellationRefundPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 selection:bg-orange-500 selection:text-white">
      <Navbar />

      <main className="flex-1">
        <PageHeaderBanner
          badge="Policy Status"
          titlePrefix="Cancellation &"
          titleAccent="Refund Policy"
          description={`Owner-review placeholder for cancellation, rescheduling, and refund terms at ${BUSINESS_NAME}.`}
          metaText="Pending Owner Confirmation • Last Updated: December 5, 2026"
        />

        <section className="py-12 sm:py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <OwnerReviewNotice title="Cancellation & Refund Terms Not Yet Published">
              <p>
                We have intentionally avoided inventing or publishing assumed cancellation fees, refund timelines, or money-back guarantees. Please confirm your actual business practices for the items below before advertising refund or cancellation terms.
              </p>
            </OwnerReviewNotice>

            <article className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-extrabold text-slate-900">
                1. Appointment Cancellation &amp; Rescheduling
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Customers who need to cancel or reschedule a scheduled doorstep visit should notify us in advance by calling{" "}
                <a
                  href={PHONE_HREF}
                  className="text-orange-600 hover:text-orange-700 font-semibold underline underline-offset-2"
                >
                  {PHONE_DISPLAY}
                </a>{" "}
                or messaging on WhatsApp.
              </p>
              <OwnerReviewNotice title="Cancellation Fee / Notice Window">
                <p>
                  [OWNER CONFIRMATION REQUIRED — Specify whether any visit/cancellation fee applies if cancelled before or after technician departure, or confirm that cancellations before arrival carry no charge.]
                </p>
              </OwnerReviewNotice>
            </article>

            <article className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-extrabold text-slate-900">
                2. Online Payments &amp; Refunds
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                This website does not process online advance payments or card checkouts.
              </p>
              <OwnerReviewNotice title="Refund & Re-Visit Policy">
                <p>
                  [OWNER CONFIRMATION REQUIRED — State how disputes, repeat issues after repair, or refunds for labour/parts (if any) are handled after payment is made directly to the service provider, including applicable timelines.]
                </p>
              </OwnerReviewNotice>
            </article>

            <article className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-3">
              <h2 className="text-xl font-extrabold text-slate-900">
                3. Questions
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                For questions regarding an appointment or service charge, please reach out via our{" "}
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
