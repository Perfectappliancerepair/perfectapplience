"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Phone,
  MessageSquare,
  Calendar,
  MapPin,
  CheckCircle2,
  Mail,
  ArrowRight,
} from "lucide-react";
import {
  AVAILABILITY_LABEL,
  BUSINESS_MODEL_NOTE,
  EMAIL,
  EMAIL_HREF,
  PHONE_DISPLAY,
  PHONE_HREF,
  SERVICE_AREA_LABEL,
  buildWhatsAppHref,
} from "@/lib/site";

interface ContactCTAProps {
  serviceName?: string;
}

export default function ContactCTA({ serviceName }: ContactCTAProps) {
  const whatsappHref = buildWhatsAppHref(serviceName);

  return (
    <section
      id="contact"
      className="scroll-mt-24 py-20 bg-slate-950 text-white relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-orange-600/20 via-slate-950 to-slate-950 pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-gradient-to-b from-slate-900 via-slate-900/95 to-slate-950 border border-slate-800 rounded-3xl p-8 sm:p-14 shadow-2xl space-y-8 backdrop-blur-xl"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-orange-500/15 border border-orange-500/30 px-4 py-1.5 rounded-full text-orange-300 text-xs sm:text-sm font-bold">
            Independent Doorstep Service • {SERVICE_AREA_LABEL}
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            {serviceName ? `Need ${serviceName}` : "Need Washing Machine"}{" "}
            <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-orange-400 via-amber-400 to-orange-500 bg-clip-text text-transparent">
              Inspection or Repair?
            </span>
          </h2>

          <p className="text-slate-300 text-base sm:text-xl max-w-2xl mx-auto font-medium leading-relaxed">
            Contact Perfect Appliance Repair directly by phone, WhatsApp, or email to describe your washer issue and confirm doorstep visit availability.
          </p>

          {/* Service Info Chips */}
          <div className="flex flex-wrap justify-center items-center gap-3 text-xs sm:text-sm text-slate-300 font-semibold pt-1">
            <span className="flex items-center gap-1.5 bg-slate-800/80 px-3.5 py-2 rounded-xl border border-slate-700">
              <MapPin className="w-4 h-4 text-orange-400" /> {SERVICE_AREA_LABEL}
            </span>
            <span className="flex items-center gap-1.5 bg-slate-800/80 px-3.5 py-2 rounded-xl border border-slate-700">
              <Calendar className="w-4 h-4 text-orange-400" /> {AVAILABILITY_LABEL}
            </span>
            <span className="flex items-center gap-1.5 bg-slate-800/80 px-3.5 py-2 rounded-xl border border-slate-700">
              <CheckCircle2 className="w-4 h-4 text-orange-400" /> Washing Machines Only
            </span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <a
              href={PHONE_HREF}
              className="w-full sm:w-auto flex items-center justify-center gap-3 bg-gradient-to-r from-orange-500 via-orange-600 to-amber-600 hover:from-orange-600 hover:to-amber-700 text-white font-extrabold text-lg px-8 py-4 rounded-2xl shadow-xl shadow-orange-500/20 transition-all duration-300"
            >
              <Phone className="w-5 h-5 fill-current" />
              <span>Call {PHONE_DISPLAY}</span>
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-lg px-8 py-4 rounded-2xl shadow-xl shadow-emerald-600/20 border border-emerald-500/30 transition-all duration-300"
            >
              <MessageSquare className="w-5 h-5 fill-current" />
              <span>WhatsApp Enquiry</span>
            </a>

            <Link
              href="/contact-us"
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-700 text-white font-bold text-base px-6 py-4 rounded-2xl border border-slate-700 transition-colors"
            >
              <span>Contact Page</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Service Model & Email Box */}
          <div className="pt-4 border-t border-slate-800/90 max-w-2xl mx-auto space-y-2">
            <div className="inline-flex items-start sm:items-center gap-2.5 text-left sm:text-center text-xs sm:text-sm text-slate-300 bg-slate-800/60 border border-slate-700/80 px-4 py-3 rounded-2xl">
              <MapPin className="w-4 h-4 text-orange-400 shrink-0 mt-0.5 sm:mt-0" />
              <span>
                <strong className="text-white">Service Model:</strong> {BUSINESS_MODEL_NOTE}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 flex items-center justify-center gap-1.5 pt-1">
              <Mail className="w-4 h-4 text-blue-400 shrink-0" />
              <span>Email:</span>
              <a
                href={EMAIL_HREF}
                className="text-slate-200 hover:text-orange-400 underline underline-offset-2 break-all"
              >
                {EMAIL}
              </a>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
