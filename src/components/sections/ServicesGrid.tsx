"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Wind,
  Snowflake,
  Flame,
  Cpu,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  AlertTriangle,
  ArrowRight,
  Phone,
} from "lucide-react";
import { SERVICES } from "@/lib/constants";

// Helper to match string icons to Lucide components
const getIcon = (iconName: string) => {
  switch (iconName) {
    case "Wind":
      return <Wind className="w-6 h-6 text-primary-electric" />;
    case "Cooling":
      return <Snowflake className="w-6 h-6 text-primary-sky animate-spin-slow" />;
    case "Flame":
      return <Flame className="w-6 h-6 text-orange-500" />;
    case "Cpu":
      return <Cpu className="w-6 h-6 text-indigo-500" />;
    case "RefreshCw":
      return <RefreshCw className="w-6 h-6 text-emerald-500" />;
    case "ShieldCheck":
      return <ShieldCheck className="w-6 h-6 text-teal-500" />;
    case "Sparkles":
      return <Sparkles className="w-6 h-6 text-purple-500" />;
    case "AlertTriangle":
      return <AlertTriangle className="w-6 h-6 text-red-500 animate-pulse" />;
    default:
      return <Wind className="w-6 h-6 text-primary-electric" />;
  }
};

export default function ServicesGrid() {
  return (
    <section className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary-electric font-sans font-bold text-xs uppercase tracking-widest bg-primary-electric/10 px-3.5 py-1.5 rounded-full">
            What We Do
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-primary-navy mt-4 mb-5">
            Premium HVAC Services in Lenox & Nearby Areas
          </h2>
          <p className="text-base text-text-secondary leading-relaxed">
            From routine maintenance checks to full system overhauls and emergency heating repairs, our factory-trained technicians handle it all with precision and upfront pricing.
          </p>
        </div>

        {/* Grid Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group bg-white rounded-2xl shadow-sm hover:shadow-md border border-slate-100 hover:border-primary-sky/20 p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5"
            >
              <div>
                {/* Icon Container */}
                <div className="w-12 h-12 rounded-xl bg-slate-50 flex items-center justify-center mb-5 group-hover:bg-primary-sky/10 transition-colors">
                  {getIcon(service.icon)}
                </div>

                {/* Title */}
                <h3 className="text-lg font-heading font-bold text-primary-navy mb-3 group-hover:text-primary-electric transition-colors">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-text-secondary leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              {/* Action Button */}
              <Link
                href={`/services/${service.id}`}
                className="inline-flex items-center text-xs font-bold text-primary-navy hover:text-primary-electric transition-colors group-hover:translate-x-1 duration-200"
              >
                <span>Learn More</span>
                <ArrowRight className="w-3.5 h-3.5 ml-1.5 text-primary-sky group-hover:text-primary-electric" />
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Emergency Banner CTA */}
        <div className="mt-16 bg-gradient-to-r from-primary-navy to-slate-900 rounded-3xl p-8 shadow-xl text-center lg:text-left flex flex-col lg:flex-row lg:items-center justify-between gap-6 border border-white/5 relative overflow-hidden">
          <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-5 pointer-events-none">
            <svg viewBox="0 0 100 100" fill="none" className="w-full h-full text-white">
              <path d="M0 100 L50 20 L100 100 Z" fill="currentColor" />
            </svg>
          </div>
          <div className="relative z-10">
            <h3 className="text-xl sm:text-2xl font-heading font-bold text-white mb-2">
              Have an HVAC emergency that needs immediate attention?
            </h3>
            <p className="text-sm text-slate-300">
              Our dispatchers are standing by. We can get a technician to your door today!
            </p>
          </div>
          <div className="relative z-10 flex flex-col sm:flex-row gap-4 shrink-0 justify-center">
            <a
              href="tel:+18778946247"
              className="bg-accent-orange hover:bg-orange-600 text-white font-bold px-6 py-3.5 rounded-xl shadow-md transition-colors text-center text-sm inline-flex items-center justify-center space-x-2"
            >
              <Phone className="w-4 h-4 animate-bounce" />
              <span>Call (877) 894-6247</span>
            </a>
            <Link
              href="/contact"
              className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-6 py-3.5 rounded-xl text-center text-sm transition-colors"
            >
              Request Service Online
            </Link>
          </div>
        </div>
      </div>
    </section>

  );
}
