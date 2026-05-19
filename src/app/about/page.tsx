"use client";

import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Heart, Award, Users, CheckCircle, Phone } from "lucide-react";
import { BUSINESS_INFO, HERO_IMAGES } from "@/lib/constants";

export default function AboutPage() {
  const coreValues = [
    {
      icon: ShieldCheck,
      title: "Honesty & Transparency",
      description: "We explain issues clearly, provide detailed estimates, and never recommend repairs or replacements you don't need.",
    },
    {
      icon: Users,
      title: "Community Focused",
      description: "As a local business, we treat our customers like neighbors, contributing to Cook and Tift county communities.",
    },
    {
      icon: Award,
      title: "Unmatched Expertise",
      description: "Our technicians undergo continuous factory training to maintain expertise in modern energy-efficient HVAC technology.",
    },
    {
      icon: Heart,
      title: "Customer Care",
      description: "We respect your home like our own, wearing protective shoe covers and keeping worksites immaculately clean.",
    },
  ];

  return (
    <div className="bg-slate-50">
      {/* 1. Page Hero */}
      <section className="relative bg-primary-navy py-24 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={HERO_IMAGES.about}
            alt="Twin Air team member repairing home system"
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
              About Twin Air
            </span>
            <h1 className="text-4xl sm:text-5xl font-heading font-extrabold tracking-tight">
              Our Story, Our Promise
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Providing dependable residential heating, cooling, and air quality solutions across South Georgia.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Company Overview / Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Story Text */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <span className="text-accent-orange font-sans font-bold text-xs uppercase tracking-widest bg-accent-orange/10 px-3.5 py-1.5 rounded-full">
                Established Local Authority
              </span>
              <h2 className="text-3xl font-heading font-extrabold text-primary-navy">
                Dedicated to Keep Your Home Comfortable
              </h2>
              <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                Twin Air Heating and Cooling was founded to deliver high-quality HVAC repairs and installations with a focus on trust, responsiveness, and clear communication. Over the years, we have grown into Lenox, Georgia's go-to specialists for both heating and cooling systems.
              </p>
              <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                We believe that heating and cooling service shouldn't be stressful. That's why we recruit technicians who are not only technically proficient but also friendly, respectful, and committed to excellent service. 
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-6 pt-4 border-t border-slate-100">
                <div>
                  <div className="text-3xl font-heading font-extrabold text-primary-electric">100%</div>
                  <div className="text-xs text-text-secondary mt-1">Satisfaction Guarantee</div>
                </div>
                <div>
                  <div className="text-3xl font-heading font-extrabold text-primary-electric">24/7</div>
                  <div className="text-xs text-text-secondary mt-1">Emergency Dispatch</div>
                </div>
                <div>
                  <div className="text-3xl font-heading font-extrabold text-primary-electric">4.2★</div>
                  <div className="text-xs text-text-secondary mt-1">Google Customer Rating</div>
                </div>
              </div>
            </div>

            {/* Graphics Card */}
            <div className="lg:col-span-5 bg-slate-50 border border-slate-100 rounded-3xl p-8 space-y-6">
              <h3 className="text-lg font-heading font-bold text-primary-navy mb-4 text-left">
                Certifications & Licences
              </h3>
              
              {[
                "State Registered & Fully Insured HVAC Contractor",
                "EPA Certified Clean Air Act Compliance",
                "NATE-Ready Factory Trained Technicians",
                "Premium Carrier & Trane Equipment Partners",
              ].map((cert, index) => (
                <div key={index} className="flex items-start space-x-3 text-left">
                  <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                  <span className="text-sm font-medium text-slate-700">{cert}</span>
                </div>
              ))}

              <div className="bg-primary-navy text-white p-5 rounded-2xl flex items-center justify-between mt-6">
                <div>
                  <span className="block text-xs text-slate-400">Call the Owner Directly</span>
                  <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="text-base font-bold text-primary-sky hover:underline">
                    {BUSINESS_INFO.phone}
                  </a>
                </div>
                <Phone className="w-8 h-8 text-primary-sky animate-bounce" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Values */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-primary-electric font-sans font-bold text-xs uppercase tracking-widest bg-primary-electric/10 px-3.5 py-1.5 rounded-full">
              Our Pillars
            </span>
            <h2 className="text-3xl font-heading font-extrabold text-primary-navy mt-4 mb-4">
              The Principles That Guide Us
            </h2>
            <p className="text-sm text-text-secondary leading-relaxed">
              At Twin Air, we hold ourselves to the highest standards. We follow these four values on every dispatch, service check, and custom system installation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((value, i) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="bg-white rounded-2xl p-6 border border-slate-100 hover:shadow-md transition-shadow text-left"
                >
                  <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center mb-5 text-primary-electric">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-heading font-bold text-primary-navy mb-2.5">
                    {value.title}
                  </h3>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Mini CTA Section */}
      <section className="py-16 bg-gradient-to-r from-primary-navy to-slate-900 text-white text-center">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <h2 className="text-2xl sm:text-3xl font-heading font-extrabold">
            Ready to experience reliable climate comfort?
          </h2>
          <p className="text-sm text-slate-300 max-w-xl mx-auto">
            Book an appointment today and see why homeowners across Lenox rate us 4.2 stars on Google.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href={`tel:${BUSINESS_INFO.phoneRaw}`}
              className="bg-accent-orange hover:bg-orange-600 text-white font-bold px-6 py-3.5 rounded-xl shadow-md transition-colors text-sm flex items-center justify-center space-x-2"
            >
              <Phone className="w-4 h-4" />
              <span>Call (877) 894-6247</span>
            </a>
            <a
              href="/contact"
              className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-6 py-3.5 rounded-xl text-sm transition-colors"
            >
              Request Service Online
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
