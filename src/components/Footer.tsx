"use client";

import Image from "next/image";
import Link from "next/link";
import { Phone, MessageSquare, Mail, Calendar, MapPin, Info } from "lucide-react";
import {
  AVAILABILITY_LABEL,
  BUSINESS_MODEL_NOTE,
  BUSINESS_NAME,
  EMAIL,
  EMAIL_HREF,
  FOOTER_INFO_LINKS,
  FOOTER_POLICY_LINKS,
  FOOTER_SERVICE_LINKS,
  NON_AFFILIATION_NOTICE,
  PHONE_DISPLAY,
  PHONE_HREF,
  SERVICE_AREA_LABEL,
  buildWhatsAppHref,
} from "@/lib/site";

interface FooterProps {
  serviceName?: string;
}

export default function Footer({ serviceName }: FooterProps) {
  const whatsappHref = buildWhatsAppHref(serviceName);

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 pt-14 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 items-start">
          {/* Brand Info (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="relative w-12 h-12 rounded-xl overflow-hidden shadow-md border border-slate-700 bg-white shrink-0">
                <Image
                  src="/logo.jpeg"
                  alt={`${BUSINESS_NAME} Logo`}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="font-extrabold text-xl text-white tracking-tight">
                  {BUSINESS_NAME}
                </h3>
                <p className="text-xs text-orange-400 font-semibold">
                  Independent Doorstep Washing Machine Repair
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              Independent individual home-service provider for front load, top load, fully automatic, and semi-automatic washing machine repair in {SERVICE_AREA_LABEL.toLowerCase()}.
            </p>

            <div className="flex items-start gap-2 text-xs text-slate-300 bg-slate-900 border border-slate-800 px-3.5 py-2.5 rounded-xl max-w-md leading-relaxed">
              <Info className="w-4 h-4 text-orange-400 shrink-0 mt-0.5" />
              <span>{NON_AFFILIATION_NOTICE}</span>
            </div>
          </div>

          {/* Contact Details (4 cols) */}
          <div className="lg:col-span-4 space-y-3.5">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Direct Contact
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={PHONE_HREF}
                  className="flex items-center gap-3 text-slate-300 hover:text-orange-400 transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Call Directly</p>
                    <p className="font-bold text-white group-hover:text-orange-400">
                      {PHONE_DISPLAY}
                    </p>
                  </div>
                </a>
              </li>

              <li>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-slate-300 hover:text-emerald-400 transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">WhatsApp Chat</p>
                    <p className="font-bold text-white group-hover:text-emerald-400">
                      {PHONE_DISPLAY}
                    </p>
                  </div>
                </a>
              </li>

              <li>
                <a
                  href={EMAIL_HREF}
                  className="flex items-center gap-3 text-slate-300 hover:text-orange-400 transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Email Address</p>
                    <p className="font-bold text-white group-hover:text-orange-400 break-all">
                      {EMAIL}
                    </p>
                  </div>
                </a>
              </li>
            </ul>
          </div>

          {/* Service Model & Availability (3 cols) */}
          <div className="lg:col-span-3 space-y-3.5">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Service Model
            </h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white">Scheduling</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {AVAILABILITY_LABEL}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-orange-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white">Service Area</p>
                  <p className="text-xs text-slate-400 mt-0.5 leading-relaxed">
                    {SERVICE_AREA_LABEL}. {BUSINESS_MODEL_NOTE}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Link Rows */}
        <div className="border-t border-slate-800/80 pt-6 space-y-3 text-xs sm:text-sm">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="font-bold uppercase tracking-wider text-slate-400 text-xs">
              Services:
            </span>
            {FOOTER_SERVICE_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-slate-300 hover:text-orange-400 font-medium transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="font-bold uppercase tracking-wider text-slate-400 text-xs">
              Information:
            </span>
            <Link
              href="/"
              className="text-slate-300 hover:text-orange-400 font-medium transition-colors"
            >
              Home
            </Link>
            {FOOTER_INFO_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-slate-300 hover:text-orange-400 font-medium transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="font-bold uppercase tracking-wider text-slate-400 text-xs">
              Policies:
            </span>
            {FOOTER_POLICY_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-slate-300 hover:text-orange-400 font-medium transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="border-t border-slate-800/80 pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME}. All Rights Reserved.
          </p>
          <p className="text-slate-400 text-center sm:text-right">
            Independent Washing Machine Repair Service • Not Affiliated With Any Manufacturer
          </p>
        </div>
      </div>
    </footer>
  );
}
