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
  CheckCircle,
} from "lucide-react";
import { SERVICES, HERO_IMAGES } from "@/lib/constants";

const getIcon = (iconName: string) => {
  switch (iconName) {
    case "Wind":
      return <Wind className="w-8 h-8 text-primary-electric" />;
    case "Cooling":
      return <Snowflake className="w-8 h-8 text-primary-sky" />;
    case "Flame":
      return <Flame className="w-8 h-8 text-orange-500" />;
    case "Cpu":
      return <Cpu className="w-8 h-8 text-indigo-500" />;
    case "RefreshCw":
      return <RefreshCw className="w-8 h-8 text-emerald-500" />;
    case "ShieldCheck":
      return <ShieldCheck className="w-8 h-8 text-teal-500" />;
    case "Sparkles":
      return <Sparkles className="w-8 h-8 text-purple-500" />;
    case "AlertTriangle":
      return <AlertTriangle className="w-8 h-8 text-red-500" />;
    default:
      return <Wind className="w-8 h-8 text-primary-electric" />;
  }
};

export default function ServicesPage() {
  const steps = [
    {
      num: "01",
      title: "Schedule Easily",
      desc: "Call us or book online. We coordinate around your schedule for prompt arrival.",
    },
    {
      num: "02",
      title: "Clear Diagnostic",
      desc: "Our technician arrives, inspects your system, and provides a clear written estimate.",
    },
    {
      num: "03",
      title: "Quality Work",
      desc: "We perform the repair or installation using premium parts and clean up thoroughly.",
    },
    {
      num: "04",
      title: "Keep in Touch",
      desc: "We follow up to ensure your system is running correctly and you are completely satisfied.",
    },
  ];

  return (
    <div className="bg-slate-50">
      {/* 1. Page Hero */}
      <section className="relative bg-primary-navy py-24 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={HERO_IMAGES.services}
            alt="Commercial heating ventilation AC setup"
            className="w-full h-full object-cover opacity-80 object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary-navy/80 via-primary-navy to-primary-navy"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto space-y-4"
          >
            <span className="text-primary-sky font-sans font-bold text-xs uppercase tracking-widest bg-white/10 px-3.5 py-1.5 rounded-full">
              What We Do
            </span>
            <h1 className="text-4xl sm:text-5xl font-heading font-extrabold tracking-tight">
              Our Professional HVAC Services
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Certified experts, honest upfront pricing, and fast response times for homes and light commercial setups.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Full Service Directory List */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12">
            {SERVICES.map((service, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border-b border-slate-100 pb-12 last:border-0 last:pb-0 ${
                    isEven ? "" : "lg:flex-row-reverse"
                  }`}
                >
                  {/* Left Column (Main Info) */}
                  <div className={`lg:col-span-7 space-y-5 text-left ${isEven ? "" : "lg:order-2"}`}>
                    <div className="flex items-center space-x-3">
                      <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                        {getIcon(service.icon)}
                      </div>
                      <h2 className="text-2xl font-heading font-bold text-primary-navy">
                        {service.title}
                      </h2>
                    </div>

                    <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                      {service.longDescription}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-700 font-medium">
                      {service.features.map((feature, i) => (
                        <div key={i} className="flex items-center space-x-2">
                          <CheckCircle className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-3">
                      <Link
                        href={`/services/${service.id}`}
                        className="inline-flex items-center space-x-2 bg-primary-navy hover:bg-slate-900 text-white font-bold text-xs py-3 px-6 rounded-xl transition-colors shadow-sm"
                      >
                        <span>View Service Details</span>
                        <ArrowRight className="w-3.5 h-3.5 text-primary-sky" />
                      </Link>
                    </div>
                  </div>

                  {/* Right Column (Sidebar CTA block / graphic placeholder) */}
                  <div className={`lg:col-span-5 ${isEven ? "" : "lg:order-1"}`}>
                    <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 sm:p-8 text-left space-y-4">
                      <span className="text-[10px] text-primary-sky font-semibold uppercase tracking-wider block">
                        Twin Air Standard
                      </span>
                      <h3 className="text-lg font-heading font-bold text-primary-navy">
                        Need {service.title} Today?
                      </h3>
                      <p className="text-xs text-text-secondary leading-relaxed">
                        We have local dispatchers ready to schedule your service. Call us directly for immediate service slots.
                      </p>
                      <div className="pt-2">
                        <a
                          href="tel:+18778946247"
                          className="w-full bg-white hover:bg-slate-100 border border-slate-200 text-primary-navy font-bold py-3 px-4 rounded-xl text-center text-xs inline-flex items-center justify-center space-x-2 shadow-sm transition-colors"
                        >
                          <span>Call: (877) 894-6247</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. The Process Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary-electric font-sans font-bold text-xs uppercase tracking-widest bg-primary-electric/10 px-3.5 py-1.5 rounded-full">
              Our Process
            </span>
            <h2 className="text-3xl font-heading font-extrabold text-primary-navy mt-4 mb-4">
              How We Work With You
            </h2>
            <p className="text-sm text-text-secondary leading-relaxed">
              We make HVAC diagnostics, repairs, and system updates simple. Here is what you can expect when you book with Twin Air.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border border-slate-100 relative text-left">
                <div className="text-4xl font-heading font-black text-slate-100 absolute top-5 right-5">
                  {step.num}
                </div>
                <h3 className="text-base font-heading font-bold text-primary-navy mb-3 mt-4">
                  {step.title}
                </h3>
                <p className="text-xs text-text-secondary leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
