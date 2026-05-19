"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { DollarSign, ShieldCheck, CheckCircle2, ChevronRight, HelpCircle, Phone } from "lucide-react";
import { BUSINESS_INFO, HERO_IMAGES } from "@/lib/constants";
import ServiceFaqAccordion from "@/components/forms/ServiceFaqAccordion";

export default function FinancingPage() {
  const [success, setSuccess] = useState(false);

  const steps = [
    {
      step: "01",
      title: "Quick Pre-Qualification",
      desc: "Fill out a quick digital form. Pre-qualifying won't affect your credit score.",
    },
    {
      step: "02",
      title: "Choose Your Budget Plan",
      desc: "Select a payment terms duration and APR option that fits your monthly budget.",
    },
    {
      step: "03",
      title: "Schedule Installation",
      desc: "Once approved, our team schedules and completes your HVAC system installation.",
    },
  ];

  const faqs = [
    {
      q: "Does applying for pre-qualification affect my credit score?",
      a: "No! Pre-qualification utilizes a soft credit inquiry, which does not impact your credit score. If you proceed with a full application, a hard inquiry will occur.",
    },
    {
      q: "What are the interest rates and repayment terms?",
      a: "Repayment terms range from 12 to 72 months. APRs start at 0% for qualifying promo periods, and vary depending on credit profile and selected plans.",
    },
    {
      q: "Can I use financing for emergency AC repairs?",
      a: "Yes! While financing is most commonly used for complete system replacements, we can arrange financing plans for major component repairs as well.",
    },
  ];

  return (
    <div className="bg-slate-50">
      {/* 1. Page Hero */}
      <section className="relative bg-primary-navy py-24 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={HERO_IMAGES.financing}
            alt="Comfortable modern home living room"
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
              Financing Options
            </span>
            <h1 className="text-4xl sm:text-5xl font-heading font-extrabold tracking-tight">
              Comfort Now, Pay Over Time
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Low-interest monthly financing plans designed to fit your family's budget.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Main Content & Quick Form */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            
            {/* Info Column */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <span className="text-accent-orange font-sans font-bold text-xs uppercase tracking-widest bg-accent-orange/10 px-3.5 py-1.5 rounded-full">
                Flexible Payment Programs
              </span>
              <h2 className="text-3xl font-heading font-extrabold text-primary-navy">
                Flexible Financing for Your Heating & Cooling Needs
              </h2>
              <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                Purchasing a new, energy-efficient heating and air conditioning system is a major investment. That's why Twin Air Heating and Cooling offers flexible, secure financing options to make climate comfort affordable.
              </p>

              <div className="space-y-4 pt-2">
                {[
                  "Low monthly payment programs to fit any budget",
                  "Promotional 0% APR interest options available",
                  "Fast digital application process with instant decisions",
                  "No prepayment penalties or hidden fees",
                ].map((point, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                    <span className="text-sm font-semibold text-slate-700">{point}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Application Quick Pre-Qual Card */}
            <div className="lg:col-span-5">
              <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 sm:p-8 text-left shadow-md">
                {success ? (
                  <div className="text-center py-8 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h3 className="text-xl font-heading font-bold text-primary-navy">
                      Request Submitted!
                    </h3>
                    <p className="text-xs text-text-secondary">
                      Thank you. A Twin Air finance coordinator will contact you shortly with custom pre-qualification options.
                    </p>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSuccess(true);
                    }}
                    className="space-y-4"
                  >
                    <h3 className="text-lg font-heading font-bold text-primary-navy">
                      Request Finance Info
                    </h3>
                    <p className="text-[11px] text-text-secondary mb-4">
                      Fill out this quick inquiry, and our finance specialist will call you with options.
                    </p>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                        First & Last Name
                      </label>
                      <input
                        type="text"
                        required
                        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-electric/50"
                        placeholder="John Doe"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-electric/50"
                        placeholder="(229) 555-0199"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                        Estimated Budget / Project
                      </label>
                      <select className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-electric/50">
                        <option>AC & Heating Replacement ($5,000+)</option>
                        <option>AC-Only Install ($3,500+)</option>
                        <option>Furnace / Heater Install ($3,000+)</option>
                        <option>Major Repairs ($1,000+)</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-accent-orange hover:bg-orange-600 text-white font-bold py-3.5 px-4 rounded-xl shadow-md transition-colors mt-2 cursor-pointer text-sm"
                    >
                      Check Eligibility
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Steps to Financing */}
      <section className="py-20 bg-slate-50 border-t border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary-electric font-sans font-bold text-xs uppercase tracking-widest bg-primary-electric/10 px-3.5 py-1.5 rounded-full">
              How It Works
            </span>
            <h2 className="text-3xl font-heading font-extrabold text-primary-navy mt-4 mb-4">
              Three Simple Steps to Funding
            </h2>
            <p className="text-sm text-text-secondary leading-relaxed">
              We make financing simple and painless. From checking your eligibility to final system calibration.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((item, i) => (
              <div key={i} className="bg-white rounded-3xl p-8 border border-slate-100 relative text-left">
                <div className="text-5xl font-heading font-black text-slate-100 absolute top-6 right-6">
                  {item.step}
                </div>
                <h3 className="text-lg font-heading font-bold text-primary-navy mb-3 mt-4">
                  {item.title}
                </h3>
                <p className="text-xs text-text-secondary leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Financing FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-extrabold text-primary-navy mb-4">
              Financing FAQs
            </h2>
            <p className="text-sm text-text-secondary">
              Find answers to commonly asked questions regarding qualifications, credit scores, and billing.
            </p>
          </div>

          <ServiceFaqAccordion faqs={faqs} />
        </div>
      </section>
    </div>
  );
}
