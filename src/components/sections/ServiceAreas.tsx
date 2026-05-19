"use client";

import React from "react";
import Link from "next/link";
import { MapPin, Phone, Check } from "lucide-react";
import { SERVICE_AREAS, BUSINESS_INFO } from "@/lib/constants";

export default function ServiceAreas() {
  return (
    <section className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Text/Info Column */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <span className="text-primary-electric font-sans font-bold text-xs uppercase tracking-widest bg-primary-electric/10 px-3.5 py-1.5 rounded-full">
              Where We Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-primary-navy leading-tight">
              Proudly Serving Lenox, Georgia & Surrounding Counties
            </h2>
            <p className="text-base text-text-secondary leading-relaxed">
              Based in Lenox, Twin Air Heating and Cooling provides top-tier residential and light commercial HVAC solutions to communities across Cook, Tift, Berrien, and Lowndes counties. 
            </p>
            <p className="text-sm text-text-secondary leading-relaxed">
              We offer same-day service, 24/7 emergency repair dispatch, and scheduled heating/cooling installations in the following areas:
            </p>

            <div className="flex items-center space-x-3 text-sm pt-2">
              <Phone className="w-5 h-5 text-accent-orange shrink-0 animate-pulse" />
              <div>
                <span className="block text-xs text-text-secondary uppercase tracking-wider font-semibold">
                  Call for Dispatch Availability
                </span>
                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="text-base font-bold text-primary-navy hover:text-primary-electric transition-colors"
                >
                  {BUSINESS_INFO.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Area Grid Column */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {SERVICE_AREAS.map((area, i) => (
                <div
                  key={i}
                  className="bg-slate-50 border border-slate-100 hover:border-primary-sky/20 rounded-2xl p-5 text-left transition-all duration-200 hover:shadow-sm"
                >
                  <div className="flex items-center space-x-2.5 mb-2.5">
                    <div className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-primary-electric">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-sm font-heading font-bold text-primary-navy">
                        {area.name}, GA
                      </h3>
                      <span className="text-[10px] text-primary-sky font-semibold font-mono tracking-wider">
                        ZIP: {area.zip}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    {area.desc}
                  </p>
                </div>
              ))}
            </div>
            
            {/* SEO Footnote */}
            <div className="mt-8 text-center sm:text-left bg-slate-50 p-4 rounded-xl border border-slate-100 flex items-center space-x-2.5 text-xs text-text-secondary">
              <Check className="w-4 h-4 text-emerald-500 shrink-0" />
              <span>
                Don't see your town listed? We cover most of Cook and Tift counties. Give us a call to confirm coverage.
              </span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
