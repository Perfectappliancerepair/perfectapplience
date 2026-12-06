import type { Metadata } from "next";
import Link from "next/link";
import { User, Home, ShieldAlert, Wrench, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyBottomBar from "@/components/StickyBottomBar";
import ContactCTA from "@/components/ContactCTA";
import PageHeaderBanner from "@/components/PageHeaderBanner";
import OwnerReviewNotice from "@/components/OwnerReviewNotice";
import {
  BUSINESS_NAME,
  NON_AFFILIATION_NOTICE,
  SERVICE_AREA_LABEL,
  SITE_URL,
} from "@/lib/site";

export const metadata: Metadata = {
  title: `About Us | ${BUSINESS_NAME}`,
  description:
    "Learn about Perfect Appliance Repair, an independent individual doorstep washing machine repair service provider serving selected areas of Navi Mumbai.",
  alternates: {
    canonical: `${SITE_URL}/about-us`,
  },
};

export default function AboutUsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 selection:bg-orange-500 selection:text-white">
      <Navbar />

      <main className="flex-1">
        <PageHeaderBanner
          badge="About Us"
          titlePrefix="About"
          titleAccent={BUSINESS_NAME}
          description="An independent individual home-service provider focused on doorstep washing machine inspection and repair in selected areas of Navi Mumbai."
        />

        <section className="py-12 sm:py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <article className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-3">
                <div className="w-11 h-11 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-600">
                  <User className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-extrabold text-slate-900">
                  Who We Are
                </h2>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  <strong>{BUSINESS_NAME}</strong> operates as an independent individual service provider—not a large corporate company, multi-city franchise, or call-center aggregator. When you call or message, you speak directly regarding your washing machine issue and appointment availability.
                </p>
              </article>

              <article className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-3">
                <div className="w-11 h-11 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-600">
                  <Home className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-extrabold text-slate-900">
                  Doorstep Home-Service Model
                </h2>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  We operate purely on a doorstep visit basis in {SERVICE_AREA_LABEL.toLowerCase()}. There is no physical commercial shop or walk-in customer service center. Visits are scheduled by appointment based on your locality and daily availability.
                </p>
              </article>

              <article className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-3">
                <div className="w-11 h-11 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-600">
                  <Wrench className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-extrabold text-slate-900">
                  Confirmed Service Scope
                </h2>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  Our confirmed service focus is <strong>washing machine repair only</strong>—including front load, top load, fully automatic, and semi-automatic washing machines. All repair recommendations depend on an on-site inspection of the appliance and spare part availability.
                </p>
              </article>

              <article className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-3">
                <div className="w-11 h-11 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-600">
                  <ShieldAlert className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-extrabold text-slate-900">
                  Independent &amp; Non-Affiliated
                </h2>
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {NON_AFFILIATION_NOTICE} If your washing machine is covered under an active manufacturer warranty, you may wish to contact the manufacturer&apos;s official support channel directly.
                </p>
              </article>
            </div>

            <OwnerReviewNotice title="Optional Business Details Pending Confirmation">
              <p>
                Details such as the proprietor&apos;s full legal name, business registration/GST details (if any), and verified years of experience have intentionally been omitted rather than assumed. Add only verified details if you choose to display them publicly.
              </p>
            </OwnerReviewNotice>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/washing-machine-repair"
                className="inline-flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white text-sm font-bold px-5 py-3 rounded-xl transition-colors"
              >
                <span>View Washing Machine Repair Service</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/service-areas"
                className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 text-sm font-bold px-5 py-3 rounded-xl transition-colors"
              >
                <span>View Service Areas</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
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
