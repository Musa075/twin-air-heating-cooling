"use client";

import React from "react";
import Link from "next/link";
import { Check, ShieldCheck, Heart, Zap } from "lucide-react";

export default function MaintenancePromo() {
  const perks = [
    {
      icon: ShieldCheck,
      title: "Priority Scheduling",
      description: "Skip the line when peak summer heatwaves or winter cold snaps strike.",
      color: "text-emerald-500",
    },
    {
      icon: Zap,
      title: "15% Discount on Repairs",
      description: "Receive a 15% discount on parts and labor for any repairs year-round.",
      color: "text-primary-sky",
    },
    {
      icon: Heart,
      title: "Extended Equipment Lifespan",
      description: "Regular tune-ups prevent strain on compressors and blowers, adding years to your system.",
      color: "text-rose-500",
    },
  ];

  return (
    <section className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Perks Cards Column */}
          <div className="lg:col-span-6 space-y-6 order-2 lg:order-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {perks.map((perk, i) => {
                const Icon = perk.icon;
                return (
                  <div
                    key={i}
                    className={`bg-slate-50 border border-slate-100 p-6 rounded-2xl text-left hover:shadow-md transition-shadow ${
                      i === 2 ? "sm:col-span-2" : ""
                    }`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shadow-sm mb-4">
                      <Icon className={`w-5 h-5 ${perk.color}`} />
                    </div>
                    <h3 className="text-base font-heading font-bold text-primary-navy mb-2">
                      {perk.title}
                    </h3>
                    <p className="text-xs text-text-secondary leading-relaxed">
                      {perk.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Marketing Content Column */}
          <div className="lg:col-span-6 space-y-6 text-left order-1 lg:order-2 lg:pl-6">
            <span className="text-primary-electric font-sans font-bold text-xs uppercase tracking-widest bg-primary-electric/10 px-3.5 py-1.5 rounded-full">
              Comfort Club Membership
            </span>
            
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-primary-navy leading-tight">
              Prevent Costly Breakdowns with Regular Maintenance
            </h2>
            
            <p className="text-base text-text-secondary leading-relaxed">
              Just like your car, your heating and cooling systems need routine checkups to perform at their best. Our preventive maintenance agreement includes spring AC tune-ups and fall heating checkups. 
            </p>

            <div className="space-y-3.5 pt-2">
              {[
                "Includes spring and fall inspections",
                "Protects manufacturer equipment warranties",
                "Lowers energy bills by optimizing airflow efficiency",
                "Includes a carbon monoxide safety check",
              ].map((text, i) => (
                <div key={i} className="flex items-center space-x-2.5">
                  <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5 stroke-[3]" />
                  </div>
                  <span className="text-sm font-medium text-slate-700">{text}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="/services/preventive-maintenance"
                className="bg-primary-navy hover:bg-slate-900 text-white font-bold px-7 py-3.5 rounded-xl shadow-md transition-colors text-center text-sm"
              >
                Learn About Comfort Club
              </Link>
              <Link
                href="/contact"
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold px-7 py-3.5 rounded-xl transition-colors text-center text-sm border border-slate-200"
              >
                Sign Up Now
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
