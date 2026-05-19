"use client";

import React from "react";
import { motion } from "framer-motion";
import { Shield, Clock, Award, Heart, CheckCircle2 } from "lucide-react";

export default function WhyChooseUs() {
  const points = [
    {
      icon: Award,
      title: "Experienced Technicians",
      description: "Our certified technicians undergo extensive training to handle complex diagnostics, new installations, and system optimizations.",
    },
    {
      icon: CheckCircle2,
      title: "Honest Upfront Pricing",
      description: "No hidden fees or bait-and-switch billing. We provide precise visual estimates and wait for your approval before starting any work.",
    },
    {
      icon: Clock,
      title: "Same-Day & Emergency Support",
      description: "HVAC failures happen at the worst times. We offer fast emergency response dispatching and same-day slots for critical repairs.",
    },
    {
      icon: Shield,
      title: "Licensed & EPA Certified",
      description: "We adhere strictly to safety regulations, environmental standards, and local codes to protect your home and equipment warranty.",
    },
    {
      icon: Heart,
      title: "100% Satisfaction Guarantee",
      description: "We are committed to getting the job done right the first time. If you aren't completely satisfied, we will make it right.",
    },
  ];

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-primary-sky/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-0 w-72 h-72 bg-primary-electric/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Column - Graphic/Copy */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <span className="text-accent-orange font-sans font-bold text-xs uppercase tracking-widest bg-accent-orange/10 px-3.5 py-1.5 rounded-full">
              Why Twin Air
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-primary-navy leading-tight">
              Lenox's First Choice For Heating & Cooling
            </h2>
            <p className="text-base text-text-secondary leading-relaxed">
              We understand that choosing an HVAC service provider requires trust. As a locally owned business, we treat our customers like neighbors, providing premium service at prices families can afford.
            </p>

            {/* Visual Box */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex items-center space-x-4">
              <div className="text-4xl font-heading font-extrabold text-primary-electric">4.2</div>
              <div>
                <div className="flex space-x-0.5 text-amber-500 mb-1">
                  {"★".repeat(5).split("").map((star, i) => (
                    <span key={i}>★</span>
                  ))}
                </div>
                <div className="text-xs text-text-secondary font-medium">
                  Average customer rating across Lenox & surrounding areas
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Features list */}
          <div className="lg:col-span-7 space-y-6">
            {points.map((point, index) => {
              const Icon = point.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex space-x-4 bg-slate-50/50 p-5 rounded-2xl border border-slate-100 hover:bg-slate-50 transition-colors"
                >
                  <div className="p-3 rounded-xl bg-white text-primary-electric shadow-sm shrink-0 h-fit">
                    <Icon className="w-5 h-5 text-primary-electric" />
                  </div>
                  <div className="text-left">
                    <h3 className="text-base font-heading font-bold text-primary-navy mb-1.5">
                      {point.title}
                    </h3>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
