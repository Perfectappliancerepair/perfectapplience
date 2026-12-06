"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, CheckCircle, ArrowRight } from "lucide-react";
import { PHONE_HREF, SERVICE_AREA_LABEL } from "@/lib/site";

interface ServiceItem {
  id: string;
  title: string;
  desc: string;
  image: string;
  href?: string;
}

const servicesData: ServiceItem[] = [
  {
    id: "front-load",
    title: "Front Load Repair",
    desc: "Doorstep diagnosis and repair for front loading washing machines depending on model and fault condition.",
    image: "/images/front-load-repair.jpg",
    href: "/front-load-washing-machine-repair",
  },
  {
    id: "top-load",
    title: "Top Load Repair",
    desc: "Troubleshooting and component replacement for vertical top load washing machines.",
    image: "/images/top-load-repair.jpg",
    href: "/top-load-washing-machine-repair",
  },
  {
    id: "fully-automatic",
    title: "Fully Automatic & Semi Automatic Repair",
    desc: "Inspection and repair for automatic washers and twin-tub semi-automatic machines, sensors, timers, and boards.",
    image: "/images/fully-automatic-repair.jpg",
    href: "/fully-automatic-semi-automatic-washing-machine-repair",
  },
  {
    id: "motor",
    title: "Motor Repair",
    desc: "Motor inspection, replacement, capacitor checks, and drive belt repairs.",
    image: "/images/motor-repair.jpg",
  },
  {
    id: "pcb",
    title: "PCB Repair",
    desc: "Control board troubleshooting, component checks, and board replacement where feasible.",
    image: "/images/pcb-repair.jpg",
  },
  {
    id: "drum",
    title: "Drum Repair",
    desc: "Drum alignment checks, spider support inspection, and noise troubleshooting.",
    image: "/images/drum-repair.jpg",
  },
  {
    id: "door-lock",
    title: "Door Lock Repair",
    desc: "Door interlock switch replacement and latch mechanism checks.",
    image: "/images/door-lock-repair.jpg",
  },
  {
    id: "water-leakage",
    title: "Water Leakage Repair",
    desc: "Inlet hose, gasket, drain bellow, and internal pipe leak inspection and sealing.",
    image: "/images/water-leakage-repair.jpg",
  },
  {
    id: "drain-problem",
    title: "Drain Problem Repair",
    desc: "Drain filter unclogging, drain valve checks, and water clearance troubleshooting.",
    image: "/images/drain-problem-repair.jpg",
  },
  {
    id: "spin-problem",
    title: "Spin Problem Repair",
    desc: "Spin cycle troubleshooting, belt tensioning, lid switch, and clutch checks.",
    image: "/images/spin-problem-repair.jpg",
  },
  {
    id: "display-error",
    title: "Display Error Repair",
    desc: "Fault code diagnosis, sensor checks, and control panel troubleshooting.",
    image: "/images/display-error-repair.jpg",
  },
  {
    id: "pump",
    title: "Pump Repair",
    desc: "Drain pump motor inspection, clearing blockages, and compatible pump replacement.",
    image: "/images/pump-repair.jpg",
  },
  {
    id: "bearing",
    title: "Bearing Replacement",
    desc: "Bearing and water seal inspection and replacement where supported by the tub design.",
    image: "/images/bearing-replacement.jpg",
  },
  {
    id: "shock-absorber",
    title: "Shock Absorber Replacement",
    desc: "Checking and replacing worn shock damper struts and suspension rods to reduce vibration.",
    image: "/images/shock-absorber-replacement.jpg",
  },
  {
    id: "deep-cleaning",
    title: "Tub & Drum Descaling",
    desc: "Cleaning detergent buildup, lint residue, and hard-water scaling from accessible drum parts.",
    image: "/images/deep-cleaning.jpg",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-600 bg-orange-100/80 px-4 py-1.5 rounded-full">
            Washing Machine Repair Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Washing Machine Repairs We Handle
          </h2>
          <p className="text-base sm:text-lg text-slate-600 font-medium">
            Independent doorstep inspection and repair in {SERVICE_AREA_LABEL.toLowerCase()}. Repair feasibility depends on appliance type and condition.
          </p>
          <div className="pt-1">
            <Link
              href="/washing-machine-repair"
              className="inline-flex items-center gap-2 text-sm font-bold text-orange-600 hover:text-orange-700 underline underline-offset-4 transition-colors"
            >
              <span>View Complete Washing Machine Repair Service Page</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* 15 Image Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {servicesData.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: (index % 3) * 0.08 }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group"
            >
              {/* Image Container */}
              <div className="relative h-52 w-full overflow-hidden bg-slate-100">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-80" />

                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                  <span className="text-xs font-bold text-white bg-slate-900/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5 text-orange-400" /> Doorstep Inspection
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-orange-600 transition-colors">
                    {service.href ? (
                      <Link href={service.href} className="hover:underline underline-offset-4">
                        {service.title}
                      </Link>
                    ) : (
                      service.title
                    )}
                  </h3>
                  <p className="text-sm text-slate-600 font-normal mt-2 leading-relaxed">
                    {service.desc}
                  </p>
                </div>

                <div className="space-y-2.5">
                  {service.href && (
                    <Link
                      href={service.href}
                      className="w-full flex items-center justify-center gap-1.5 text-orange-600 hover:text-orange-700 bg-orange-50 hover:bg-orange-100/80 border border-orange-200/80 text-xs font-bold py-2.5 rounded-xl transition-colors"
                    >
                      <span>View Service Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  )}

                  <a
                    href={PHONE_HREF}
                    className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-orange-600 text-white text-sm font-bold py-3 rounded-xl transition-colors duration-300 shadow-sm"
                  >
                    <Phone className="w-4 h-4 fill-current" />
                    <span>Call to Enquire</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
