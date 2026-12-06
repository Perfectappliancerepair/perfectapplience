import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyBottomBar from "@/components/StickyBottomBar";
import ContactCTA from "@/components/ContactCTA";
import PageHeaderBanner from "@/components/PageHeaderBanner";
import FaqAccordion from "@/components/FaqAccordion";
import { BUSINESS_NAME, PHONE_DISPLAY, SITE_URL } from "@/lib/site";
import type { FAQItem } from "@/lib/servicePages";

export const metadata: Metadata = {
  title: `Frequently Asked Questions | ${BUSINESS_NAME}`,
  description:
    "Honest answers to common questions about Perfect Appliance Repair's independent doorstep washing machine repair service in selected areas of Navi Mumbai.",
  alternates: {
    canonical: `${SITE_URL}/faq`,
  },
};

const GENERAL_FAQS: FAQItem[] = [
  {
    question: "Who operates Perfect Appliance Repair?",
    answer:
      "Perfect Appliance Repair is operated as an independent individual doorstep service provider, not a large company, franchise, or call-center network.",
  },
  {
    question: "Are you an authorized service center for LG, Samsung, IFB, Bosch, or other brands?",
    answer:
      "No. Perfect Appliance Repair is completely independent and is not affiliated with, sponsored by, or authorized by any washing machine or appliance manufacturer.",
  },
  {
    question: "What appliances do you repair?",
    answer:
      "Currently, confirmed service is strictly for washing machines—including front load, top load, fully automatic, and semi-automatic models.",
  },
  {
    question: "Do you have a physical shop or commercial office I can visit?",
    answer:
      "No. We operate on a doorstep home-service model without a commercial walk-in office. Inspections are carried out at the customer's home by appointment.",
  },
  {
    question: "Which areas of Navi Mumbai do you serve?",
    answer:
      `Doorstep visits are available in selected areas of Navi Mumbai depending on locality and schedule. Please call ${PHONE_DISPLAY} or message on WhatsApp with your sector or locality to confirm availability.`,
  },
  {
    question: "How quickly can someone visit, and is same-day service guaranteed?",
    answer:
      "Visit timing depends on your locality, current appointment schedule, and spare part requirements. No fixed arrival-time window is guaranteed; realistic timing is discussed directly when you enquire.",
  },
  {
    question: "How is repair pricing determined?",
    answer:
      "Pricing depends on the specific washing machine model, the fault identified during inspection, and any replacement parts needed. The repair estimate is explained clearly after inspection so you can decide whether to proceed.",
  },
  {
    question: "Can every washing machine fault be repaired on the spot?",
    answer:
      "Not every fault can be resolved in a single visit. Repair feasibility depends on the appliance design (for example, sealed vs. bolted drum tubs), overall condition, and spare part availability.",
  },
  {
    question: "Do you offer a warranty or refund policy?",
    answer:
      "Specific warranty, inspection-fee, cancellation, and refund terms are currently pending final owner confirmation and are documented clearly on our Terms & Conditions and Cancellation / Refund Policy pages.",
  },
];

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: GENERAL_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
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
        <PageHeaderBanner
          badge="FAQ"
          titlePrefix="Frequently Asked"
          titleAccent="Questions"
          description="Clear, straightforward answers about our independent doorstep washing machine repair service in selected areas of Navi Mumbai."
        />

        <section className="py-12 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <FaqAccordion faqs={GENERAL_FAQS} />
          </div>
        </section>

        <ContactCTA />
      </main>

      <Footer />
      <StickyBottomBar />
    </div>
  );
}
