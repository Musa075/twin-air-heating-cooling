"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { DollarSign, ShieldCheck, FileText, Check } from "lucide-react";

export default function FinancingBanner() {
  const benefits = [
    "No-down-payment options",
    "Pre-qualification without credit score impact",
    "Competitive rates and flexible terms",
    "Available for full system replacements",
  ];

  return (
    <section className="py-16 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-gradient-to-br from-primary-navy via-slate-900 to-primary-navy text-white rounded-3xl overflow-hidden shadow-2xl border border-white/5 grid grid-cols-1 lg:grid-cols-12 gap-8 p-8 md:p-12 items-center">
          
          {/* Text/Content Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center space-x-2 bg-primary-sky/15 border border-primary-sky/30 px-3.5 py-1.5 rounded-full text-primary-sky text-xs font-bold uppercase tracking-wider">
              <DollarSign className="w-3.5 h-3.5" />
              <span>Easy Financing Plans Available</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-white leading-tight">
              Upgrade Your Comfort Today, Pay Over Time
            </h2>
            
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              An unexpected HVAC replacement shouldn't strain your savings. We partner with top lenders to provide low-interest monthly financing. Get approved in minutes and enjoy reliable air conditioning today.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm pt-2">
              {benefits.map((benefit, i) => (
                <li key={i} className="flex items-center space-x-2 text-slate-300">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action/Badge Column */}
          <div className="lg:col-span-5 bg-white/5 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-white/10 text-center flex flex-col justify-between h-full space-y-6">
            <div>
              <span className="text-xs text-primary-sky font-bold tracking-widest uppercase block mb-1">
                Flexible Budgeting
              </span>
              <div className="text-3xl sm:text-4xl font-heading font-black text-white">
                Low Monthly Payments
              </div>
              <p className="text-xs text-slate-400 mt-2 max-w-xs mx-auto">
                Select plans offering promotional 0% APR periods for qualifying customers.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <Link
                href="/financing"
                className="bg-accent-orange hover:bg-orange-600 text-white font-bold px-6 py-3.5 rounded-xl shadow-md transition-colors text-sm flex items-center justify-center space-x-2"
              >
                <FileText className="w-4 h-4" />
                <span>Apply For Financing</span>
              </Link>
              <Link
                href="/contact"
                className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-6 py-3.5 rounded-xl text-sm transition-colors"
              >
                Get a Free Estimate
              </Link>
            </div>

            <div className="flex items-center justify-center space-x-1.5 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Safe & Secure Encryption</span>
            </div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
