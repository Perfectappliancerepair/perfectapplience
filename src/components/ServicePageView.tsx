import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  MessageSquare,
  CheckCircle2,
  ShieldCheck,
  Wrench,
  AlertTriangle,
  ArrowRight,
  ChevronRight,
  Info,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import StickyBottomBar from "@/components/StickyBottomBar";
import FaqAccordion from "@/components/FaqAccordion";
import {
  AVAILABILITY_LABEL,
  BUSINESS_NAME,
  NON_AFFILIATION_NOTICE,
  PHONE_DISPLAY,
  PHONE_HREF,
  SERVICE_AREA_LABEL,
  SITE_URL,
  buildWhatsAppHref,
} from "@/lib/site";
import { SERVICE_PAGES, type ServicePageData } from "@/lib/servicePages";

interface ServicePageViewProps {
  data: ServicePageData;
}

export default function ServicePageView({ data }: ServicePageViewProps) {
  const whatsappHref = buildWhatsAppHref(data.serviceName);
  const relatedServices = data.relatedSlugs.map((slug) => SERVICE_PAGES[slug]);
  const pageUrl = `${SITE_URL}${data.path}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "HomeAndConstructionBusiness",
        "@id": `${SITE_URL}/#business`,
        name: BUSINESS_NAME,
        url: SITE_URL,
        telephone: PHONE_DISPLAY,
        image: `${SITE_URL}/logo.jpeg`,
        description:
          "Independent doorstep washing machine repair service provider serving selected areas of Navi Mumbai.",
        areaServed: {
          "@type": "Place",
          name: SERVICE_AREA_LABEL,
        },
      },
      {
        "@type": "Service",
        name: data.serviceName,
        description: data.seoDescription,
        url: pageUrl,
        serviceType: data.serviceName,
        areaServed: {
          "@type": "Place",
          name: SERVICE_AREA_LABEL,
        },
        provider: {
          "@id": `${SITE_URL}/#business`,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: data.serviceName,
            item: pageUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: data.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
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

      <Navbar serviceName={data.serviceName} />

      <main className="flex-1">
        {/* Hero Banner */}
        <section className="relative overflow-hidden bg-slate-950 text-white py-14 sm:py-20">
          <div className="absolute inset-0 z-0">
            <Image
              src={data.heroImage}
              alt={data.heroImageAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/90 to-slate-900/75" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/50" />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs sm:text-sm text-slate-400 mb-6"
            >
              <Link href="/" className="hover:text-orange-400 transition-colors">
                Home
              </Link>
              <ChevronRight className="w-4 h-4 text-slate-500" />
              <span className="text-orange-400 font-semibold">{data.serviceName}</span>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Hero Copy */}
              <div className="lg:col-span-8 space-y-6">
                <div className="inline-flex items-center gap-2 bg-orange-500/15 border border-orange-500/30 backdrop-blur-md px-3.5 py-1.5 rounded-full text-orange-400 text-xs sm:text-sm font-semibold">
                  <Wrench className="w-4 h-4 text-orange-400" />
                  <span>{data.badge}</span>
                </div>

                {/* Unique H1 */}
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.15]">
                  {data.h1Prefix}{" "}
                  <span className="bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500 bg-clip-text text-transparent">
                    {data.h1Accent}
                  </span>
                </h1>

                <p className="text-base sm:text-xl text-slate-200 font-medium max-w-2xl leading-relaxed">
                  {data.heroSummary}
                </p>

                {/* Quick Highlights */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-xl pt-1">
                  {data.highlights.map((item, idx) => (
                    <div
                      key={item.label}
                      className={`bg-slate-900/80 border border-slate-800 rounded-xl p-3 backdrop-blur-sm ${
                        idx === 2 ? "col-span-2 sm:col-span-1" : ""
                      }`}
                    >
                      <p className="text-xs text-slate-400 font-medium">{item.label}</p>
                      <p className="text-sm font-bold text-white">{item.value}</p>
                    </div>
                  ))}
                </div>

                {/* Call Now + WhatsApp Enquiry Buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-3">
                  <a
                    href={PHONE_HREF}
                    className="flex items-center justify-center gap-3 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-extrabold text-base sm:text-lg px-8 py-4 rounded-2xl shadow-xl shadow-orange-500/20 transition-all duration-300"
                  >
                    <Phone className="w-5 h-5 fill-current" />
                    <span>Call {PHONE_DISPLAY}</span>
                  </a>

                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-base sm:text-lg px-8 py-4 rounded-2xl shadow-xl shadow-emerald-600/20 border border-emerald-500/30 transition-all duration-300"
                  >
                    <MessageSquare className="w-5 h-5 fill-current" />
                    <span>WhatsApp Enquiry</span>
                  </a>
                </div>
              </div>

              {/* Right Service Summary Card */}
              <div className="lg:col-span-4">
                <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-7 backdrop-blur-xl shadow-2xl space-y-5">
                  <div className="relative h-44 w-full rounded-2xl overflow-hidden border border-slate-700/80">
                    <Image
                      src={data.heroImage}
                      alt={data.heroImageAlt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>

                  <div className="space-y-2.5 text-sm">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-400">Service Type</span>
                      <span className="text-white font-bold text-right">
                        Independent Provider
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-400">Scheduling</span>
                      <span className="text-emerald-400 font-bold text-right">
                        {AVAILABILITY_LABEL}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-slate-400">Direct Contact</span>
                      <span className="text-orange-400 font-bold">{PHONE_DISPLAY}</span>
                    </div>
                  </div>

                  <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-3.5 text-left">
                    <p className="text-xs text-slate-300 leading-relaxed flex items-start gap-2">
                      <Info className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                      <span>{NON_AFFILIATION_NOTICE}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Detailed Service Information */}
        <section className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="max-w-4xl space-y-5">
              <span className="text-xs font-bold uppercase tracking-widest text-orange-600 bg-orange-100/80 px-4 py-1.5 rounded-full">
                Service Overview
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
                {data.detailedTitle}
              </h2>
              <div className="space-y-4 text-slate-600 text-base sm:text-lg leading-relaxed">
                {data.detailedParagraphs.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </div>
            </div>

            {/* 3 Visual Key Service Highlights */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {data.includedHighlights.map((item) => (
                <div
                  key={item.title}
                  className="bg-slate-50 rounded-3xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
                >
                  <div className="relative h-48 w-full bg-slate-200">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="p-6 space-y-2 flex-1">
                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-orange-500 shrink-0" />
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Common Washing Machine Problems */}
        <section className="py-16 sm:py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-orange-600 bg-orange-100/80 px-4 py-1.5 rounded-full">
                Common Faults
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
                {data.problemsTitle}
              </h2>
              <p className="text-slate-600 text-base sm:text-lg font-medium">
                {data.problemsSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.commonProblems.map((problem) => (
                <div
                  key={problem.title}
                  className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-sm hover:shadow-lg transition-shadow space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="w-11 h-11 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-600">
                      <AlertTriangle className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900">{problem.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-500 font-medium">
                      <strong className="text-slate-700">Symptom:</strong> {problem.symptom}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      <strong className="text-slate-800">Inspection &amp; Check:</strong>{" "}
                      {problem.solution}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Repair Process */}
        <section className="py-16 sm:py-20 bg-slate-900 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-orange-400 bg-orange-500/10 border border-orange-500/20 px-4 py-1.5 rounded-full">
                How It Works
              </span>
              <h2 className="text-2xl sm:text-4xl font-black tracking-tight">
                {data.processTitle}
              </h2>
              <p className="text-slate-400 text-base sm:text-lg font-medium">
                {data.processSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {data.processSteps.map((step) => (
                <div
                  key={step.step}
                  className="bg-slate-800/80 border border-slate-700/80 rounded-3xl p-6 space-y-4 hover:border-orange-500/50 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-black text-orange-400">
                      {step.step}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-400">
                      <Wrench className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-white">{step.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Mid-Page Action Strip */}
            <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={PHONE_HREF}
                className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-bold px-7 py-3.5 rounded-2xl shadow-lg transition-all"
              >
                <Phone className="w-5 h-5 fill-current" />
                <span>Call {PHONE_DISPLAY}</span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-7 py-3.5 rounded-2xl shadow-lg transition-all"
              >
                <MessageSquare className="w-5 h-5 fill-current" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>
        </section>

        {/* Supported Brands */}
        <section className="py-16 sm:py-20 bg-white border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-500 bg-slate-100 px-4 py-1.5 rounded-full">
                Independent Multi-Brand Support
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
                Washing Machine Brands Serviced
              </h2>
              <p className="text-slate-600 font-medium text-base sm:text-lg">
                {data.brandsIntro}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 sm:gap-5">
              {data.supportedBrands.map((brand) => (
                <div
                  key={brand.name}
                  className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-center flex flex-col items-center justify-center hover:bg-slate-900 hover:text-white hover:border-slate-800 transition-all duration-300 group"
                >
                  <span className="text-lg sm:text-xl font-black text-slate-900 group-hover:text-orange-400 transition-colors">
                    {brand.name}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500 group-hover:text-slate-300 mt-1.5 flex items-center justify-center gap-1">
                    <ShieldCheck className="w-3 h-3 text-orange-500 group-hover:text-orange-400 shrink-0" />
                    {brand.specialty}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <section className="py-16 sm:py-20 bg-slate-50">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 space-y-3">
              <span className="text-xs font-bold uppercase tracking-widest text-orange-600 bg-orange-100/80 px-4 py-1.5 rounded-full">
                FAQs
              </span>
              <h2 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
                Frequently Asked Questions
              </h2>
              <p className="text-slate-600 font-medium text-base">
                Common questions about {data.serviceName.toLowerCase()} in selected areas of Navi Mumbai.
              </p>
            </div>

            <FaqAccordion faqs={data.faqs} />
          </div>
        </section>

        {/* Related Services */}
        <section className="py-16 sm:py-20 bg-white border-t border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-widest text-orange-600 bg-orange-100/80 px-4 py-1.5 rounded-full">
                  Explore Other Services
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight pt-1">
                  Related Washing Machine Repair Services
                </h2>
              </div>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-700 hover:text-orange-600 transition-colors"
              >
                <span>Back to Home</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedServices.map((rel) => (
                <Link
                  key={rel.slug}
                  href={rel.path}
                  className="bg-slate-50 rounded-3xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl hover:border-orange-300 transition-all duration-300 flex flex-col group"
                >
                  <div className="relative h-44 w-full overflow-hidden bg-slate-200">
                    <Image
                      src={rel.heroImage}
                      alt={rel.serviceName}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-orange-600 transition-colors">
                        {rel.serviceName}
                      </h3>
                      <p className="text-sm text-slate-600 mt-1.5 line-clamp-2">
                        {rel.heroSummary}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-orange-600">
                      <span>View Service</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <ContactCTA serviceName={data.serviceName} />
      </main>

      <Footer serviceName={data.serviceName} />
      <StickyBottomBar serviceName={data.serviceName} />
    </div>
  );
}
