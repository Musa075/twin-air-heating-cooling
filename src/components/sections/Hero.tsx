"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, Calendar, Star, ShieldCheck, Award } from "lucide-react";
import { BUSINESS_INFO, HERO_IMAGES } from "@/lib/constants";

export default function Hero() {
  return (
    <section className="relative bg-primary-navy overflow-hidden min-h-[85vh] flex items-center pt-8 md:pt-16 pb-24 md:pb-32">
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_IMAGES.home}
          alt="Professional HVAC Technician working on AC system"
          className="w-full h-full object-cover opacity-80 object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-navy via-primary-navy/95 to-primary-navy/40"></div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-light-bg to-transparent"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Content */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Availability Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center space-x-2 bg-accent-orange/15 border border-accent-orange/30 px-3.5 py-1.5 rounded-full text-accent-orange text-xs font-bold uppercase tracking-wider shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-accent-orange animate-ping"></span>
              <span>24/7 Emergency HVAC Support Available</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-heading font-extrabold text-white leading-tight tracking-tight"
            >
              Fast & Reliable Heating &{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-sky to-primary-electric">
                Cooling Services
              </span>{" "}
              in Lenox, GA
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-slate-300 max-w-2xl font-normal leading-relaxed"
            >
              Keeping South Georgia comfortable all year round. From urgent midnight emergency AC repairs to energy-saving system installations, our certified local experts deliver honest pricing and fast response times.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2"
            >
              {/* Click-to-Call */}
              <a
                href={`tel:${BUSINESS_INFO.phoneRaw}`}
                className="flex items-center justify-center space-x-3 bg-primary-electric hover:bg-blue-600 text-white font-bold px-8 py-4 rounded-xl shadow-lg hover:shadow-primary-electric/20 hover:-translate-y-0.5 transition-all duration-300"
              >
                <Phone className="w-5 h-5 animate-pulse text-sky-200" />
                <span>Call Now: {BUSINESS_INFO.phone}</span>
              </a>

              {/* Schedule Form Link */}
              <Link
                href="/contact"
                className="flex items-center justify-center space-x-2 bg-white/10 hover:bg-white/20 text-white hover:text-white border border-white/20 font-semibold px-8 py-4 rounded-xl shadow-md hover:-translate-y-0.5 transition-all duration-300"
              >
                <Calendar className="w-5 h-5 text-primary-sky" />
                <span>Schedule Online</span>
              </Link>
            </motion.div>

            {/* Micro Trust Indicators */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap items-center gap-6 pt-4 border-t border-white/10"
            >
              <div className="flex items-center space-x-2 text-slate-300">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                <span className="text-sm font-medium">Licensed & Insured</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-300">
                <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                <span className="text-sm font-medium">
                  {BUSINESS_INFO.rating} Star rated local experts
                </span>
              </div>
              <div className="flex items-center space-x-2 text-slate-300">
                <Award className="w-5 h-5 text-primary-sky" />
                <span className="text-sm font-medium">EPA Certified</span>
              </div>
            </motion.div>
          </div>

          {/* Quick Schedule Form Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 bg-white/95 backdrop-blur-md p-6 sm:p-8 rounded-3xl shadow-2xl border border-white/20 max-w-md mx-auto w-full"
          >
            <h3 className="text-xl font-heading font-bold text-primary-navy mb-2">
              Need Help Fast?
            </h3>
            <p className="text-xs text-slate-500 mb-6">
              Fill out this quick form and an HVAC specialist will contact you in minutes.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                // We'll handle visual success indicators.
                alert("Thank you! Our dispatcher will contact you in minutes.");
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-electric/50 text-slate-800"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  required
                  placeholder="(229) 555-0199"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-electric/50 text-slate-800"
                />
              </div>

              <div>
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-600 mb-1">
                  Service Needed
                </label>
                <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-electric/50 text-slate-800">
                  <option>AC Repair</option>
                  <option>AC Installation</option>
                  <option>Heating Repair</option>
                  <option>Furnace / Heat Pump Service</option>
                  <option>Maintenance Tune-Up</option>
                  <option>Other / Emergency Support</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-accent-orange hover:bg-orange-600 text-white font-bold py-3.5 px-4 rounded-xl shadow-md transition-colors duration-200 mt-2 cursor-pointer"
              >
                Send Request
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
