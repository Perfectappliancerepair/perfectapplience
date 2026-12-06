"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Info } from "lucide-react";
import { NON_AFFILIATION_NOTICE } from "@/lib/site";

interface Brand {
  name: string;
  badge: string;
}

const brandsList: Brand[] = [
  { name: "LG", badge: "Direct Drive & Top Load" },
  { name: "Samsung", badge: "Automatic & Semi-Auto" },
  { name: "IFB", badge: "Front & Top Load Models" },
  { name: "Bosch", badge: "Front Load Models" },
  { name: "Whirlpool", badge: "Automatic & Semi-Auto" },
  { name: "Haier", badge: "Front, Top & Twin Tub" },
  { name: "Panasonic", badge: "Top Load & Semi-Auto" },
  { name: "Godrej", badge: "Automatic & Semi-Auto" },
  { name: "Siemens", badge: "Front Load Models" },
  { name: "Electrolux", badge: "Front & Top Load" },
  { name: "Lloyd", badge: "Automatic & Twin Tub" },
  { name: "Hitachi", badge: "Automatic Models" },
  { name: "Onida", badge: "Top Load & Semi-Auto" },
  { name: "Kelvinator", badge: "Automatic & Semi-Auto" },
  { name: "Voltas Beko", badge: "Front, Top & Semi-Auto" },
];

export default function Brands() {
  return (
    <section id="brands" className="py-20 bg-white border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-slate-600 bg-slate-100 px-4 py-1.5 rounded-full">
            Independent Multi-Brand Service
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Washing Machine Brands We Service
          </h2>
          <p className="text-slate-600 font-medium">
            Out-of-warranty inspection and repair for common washing machine brands using suitable brand-compatible spare parts based on availability.
          </p>
        </div>

        {/* Brands Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 sm:gap-6">
          {brandsList.map((brand, index) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: index * 0.025 }}
              whileHover={{ scale: 1.03, y: -3 }}
              className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-center flex flex-col items-center justify-center hover:bg-slate-900 hover:text-white hover:border-slate-800 hover:shadow-xl transition-all duration-300 group cursor-default"
            >
              <span className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 group-hover:text-orange-400 transition-colors">
                {brand.name}
              </span>
              <span className="text-[11px] font-semibold text-slate-500 group-hover:text-slate-300 mt-1.5 flex items-center justify-center gap-1">
                <ShieldCheck className="w-3 h-3 text-orange-500 group-hover:text-orange-400 shrink-0" />
                {brand.badge}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Non-affiliation disclaimer */}
        <div className="mt-10 max-w-3xl mx-auto bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 flex items-start gap-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
          <Info className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
          <p>
            <strong className="text-slate-900">Disclaimer:</strong>{" "}
            {NON_AFFILIATION_NOTICE} Brand names listed above are used strictly to indicate the types of washing machines we can inspect and service.
          </p>
        </div>
      </div>
    </section>
  );
}
