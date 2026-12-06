"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Phone,
  MessageSquare,
  CheckCircle2,
  Wrench,
  Info,
  ArrowRight,
} from "lucide-react";
import {
  AVAILABILITY_LABEL,
  BUSINESS_NAME,
  NON_AFFILIATION_NOTICE,
  PHONE_DISPLAY,
  PHONE_HREF,
  SERVICE_AREA_LABEL,
  buildWhatsAppHref,
} from "@/lib/site";

export default function Hero() {
  const whatsappHref = buildWhatsAppHref();

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-slate-950 py-12 lg:py-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero.jpg"
          alt="Doorstep washing machine inspection and repair in Navi Mumbai"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center transform scale-105 filter brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/88 to-slate-900/65" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-slate-950/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column: Heading & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-8 space-y-6 text-left"
          >
            {/* Independent Service Badge */}
            <div className="inline-flex items-center gap-2 bg-orange-500/15 border border-orange-500/30 backdrop-blur-md px-3.5 py-1.5 rounded-full text-orange-400 text-xs sm:text-sm font-semibold">
              <Wrench className="w-4 h-4 text-orange-400" />
              <span>Independent Doorstep Service • {SERVICE_AREA_LABEL}</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.15]">
              Independent Washing Machine Repair{" "}
              <span className="bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500 bg-clip-text text-transparent">
                At Your Doorstep
              </span>
            </h1>

            {/* Sub Heading */}
            <p className="text-base sm:text-lg text-slate-200 font-medium max-w-2xl leading-relaxed flex flex-wrap items-center gap-y-2 gap-x-3">
              <span className="inline-flex items-center gap-1.5 text-white font-semibold">
                <CheckCircle2 className="w-5 h-5 text-orange-400 shrink-0" />{" "}
                Washing Machine Repair Only
              </span>
              <span className="hidden sm:inline text-slate-400">•</span>
              <span className="inline-flex items-center gap-1.5 text-white font-semibold">
                <CheckCircle2 className="w-5 h-5 text-orange-400 shrink-0" />{" "}
                Doorstep Home Inspection
              </span>
              <span className="hidden sm:inline text-slate-400">•</span>
              <span className="inline-flex items-center gap-1.5 text-white font-semibold">
                <CheckCircle2 className="w-5 h-5 text-orange-400 shrink-0" />{" "}
                Upfront Estimate Before Work
              </span>
            </p>

            {/* Key Service Highlights Pills */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 max-w-xl">
              <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 backdrop-blur-sm">
                <p className="text-xs text-slate-400 font-medium">Primary Service</p>
                <p className="text-sm font-bold text-white">Washing Machines Only</p>
              </div>
              <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 backdrop-blur-sm">
                <p className="text-xs text-slate-400 font-medium">Service Model</p>
                <p className="text-sm font-bold text-white">Doorstep Home Visits</p>
              </div>
              <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 backdrop-blur-sm col-span-2 sm:col-span-1">
                <p className="text-xs text-slate-400 font-medium">Service Area</p>
                <p className="text-sm font-bold text-white">Selected Navi Mumbai</p>
              </div>
            </div>

            {/* Primary CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-3">
              <a
                href={PHONE_HREF}
                className="flex-1 sm:flex-none flex items-center justify-center gap-3 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-extrabold text-base sm:text-lg px-8 py-4 rounded-2xl shadow-xl shadow-orange-500/20 transition-all duration-300"
              >
                <Phone className="w-5 h-5 fill-current" />
                <span>Call {PHONE_DISPLAY}</span>
              </a>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-base sm:text-lg px-8 py-4 rounded-2xl shadow-xl shadow-emerald-600/20 border border-emerald-500/30 transition-all duration-300"
              >
                <MessageSquare className="w-5 h-5 fill-current" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Service Identity Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-4"
          >
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl space-y-5">
              <div className="flex items-center gap-4">
                <div className="relative w-14 h-14 rounded-2xl overflow-hidden border border-orange-500/40 bg-white shrink-0">
                  <Image
                    src="/logo.jpeg"
                    alt={`${BUSINESS_NAME} Logo`}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">{BUSINESS_NAME}</h2>
                  <p className="text-xs text-orange-400 font-semibold mt-0.5">
                    Independent Individual Service Provider
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-800 pt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400">Service Focus</span>
                  <span className="text-white font-bold text-right">
                    Washing Machine Repair
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400">Scheduling</span>
                  <span className="text-emerald-400 font-bold text-right">
                    {AVAILABILITY_LABEL}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-slate-400">Direct Phone</span>
                  <a
                    href={PHONE_HREF}
                    className="text-orange-400 hover:text-orange-300 font-bold"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-3.5">
                <p className="text-xs text-slate-300 leading-relaxed flex items-start gap-2">
                  <Info className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
                  <span>{NON_AFFILIATION_NOTICE}</span>
                </p>
              </div>

              <Link
                href="/service-areas"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-400 hover:text-orange-300 transition-colors"
              >
                <span>Check Service Area Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
