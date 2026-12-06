"use client";

import { motion } from "framer-motion";
import { User, Home, FileText, Wrench, MapPin, PhoneCall } from "lucide-react";

interface Feature {
  icon: React.ElementType;
  title: string;
  desc: string;
  color: string;
}

const featuresData: Feature[] = [
  {
    icon: User,
    title: "Independent Service Provider",
    desc: "You communicate directly with an independent individual technician rather than a call center or large franchise.",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: Home,
    title: "Doorstep Home Inspection",
    desc: "Your washing machine is inspected right at your home in selected areas of Navi Mumbai, avoiding unnecessary transport.",
    color: "from-blue-500 to-indigo-600",
  },
  {
    icon: Wrench,
    title: "Washing Machine Focus",
    desc: "Service is focused specifically on front load, top load, fully automatic, and semi-automatic washing machines.",
    color: "from-emerald-500 to-teal-600",
  },
  {
    icon: FileText,
    title: "Clear Estimate Before Work",
    desc: "The fault found during inspection and the estimated repair cost are explained clearly before any repair starts.",
    color: "from-purple-500 to-indigo-600",
  },
  {
    icon: MapPin,
    title: "Selected Navi Mumbai Areas",
    desc: "Doorstep visits are scheduled across selected localities in Navi Mumbai depending on daily route and availability.",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: PhoneCall,
    title: "Direct Call & WhatsApp",
    desc: "Reach out directly by phone or WhatsApp to explain your washing machine problem and confirm an appointment.",
    color: "from-sky-500 to-blue-600",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full filter blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-400 bg-orange-500/10 border border-orange-500/20 px-4 py-1.5 rounded-full">
            How We Work
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Straightforward Home Service
          </h2>
          <p className="text-slate-300 font-medium text-base sm:text-lg">
            Honest communication, inspection-first diagnosis, and direct support from an independent local service provider.
          </p>
        </div>

        {/* 6 Icon Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {featuresData.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                whileHover={{ y: -4 }}
                className="bg-slate-800/80 border border-slate-700/80 rounded-3xl p-8 backdrop-blur-xl hover:border-orange-500/50 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-5">
                  <div
                    className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${feature.color} flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform duration-300`}
                  >
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-slate-300 font-normal leading-relaxed">
                    {feature.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
