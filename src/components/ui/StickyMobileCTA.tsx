"use client";

import React from "react";
import Link from "next/link";
import { Phone, Calendar } from "lucide-react";
import { BUSINESS_INFO } from "@/lib/constants";

export default function StickyMobileCTA() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-slate-200 px-4 py-3 shadow-[0_-8px_20px_rgba(0,0,0,0.08)] flex items-center justify-between gap-3 animate-fade-in-up">
      {/* Click to Call Button */}
      <a
        href={`tel:${BUSINESS_INFO.phoneRaw}`}
        className="flex-1 flex items-center justify-center space-x-2 bg-primary-navy hover:bg-slate-900 text-white font-bold py-3 px-4 rounded-xl shadow-md transition-all active:scale-95 text-center text-sm"
      >
        <Phone className="w-4 h-4 text-primary-sky animate-bounce" />
        <span>Call Now</span>
      </a>

      {/* Request Service Button */}
      <Link
        href="/contact"
        className="flex-1 flex items-center justify-center space-x-2 bg-accent-orange hover:bg-orange-600 text-white font-bold py-3 px-4 rounded-xl shadow-md transition-all active:scale-95 text-center text-sm"
      >
        <Calendar className="w-4 h-4" />
        <span>Schedule online</span>
      </Link>
    </div>
  );
}
