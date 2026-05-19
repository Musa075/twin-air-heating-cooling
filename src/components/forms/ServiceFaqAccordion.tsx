"use client";

import React, { useState } from "react";
import { Plus, Minus } from "lucide-react";

interface FaqItem {
  q: string;
  a: string;
}

interface ServiceFaqAccordionProps {
  faqs: FaqItem[];
}

export default function ServiceFaqAccordion({ faqs }: ServiceFaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    if (openIndex === index) {
      setOpenIndex(null);
    } else {
      setOpenIndex(index);
    }
  };

  return (
    <div className="space-y-4">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={index}
            className="bg-slate-50 border border-slate-100 rounded-2xl overflow-hidden transition-all duration-200"
          >
            <button
              onClick={() => toggle(index)}
              className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none cursor-pointer"
            >
              <span className="font-heading font-bold text-sm sm:text-base text-primary-navy pr-4">
                {faq.q}
              </span>
              <div className="shrink-0 p-1 bg-white rounded-lg border border-slate-200 text-slate-700">
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </div>
            </button>
            
            {/* Answer Content */}
            <div
              className={`transition-all duration-300 ease-in-out overflow-hidden ${
                isOpen ? "max-h-[300px] border-t border-slate-100/50" : "max-h-0"
              }`}
            >
              <div className="px-6 py-5 text-sm text-text-secondary leading-relaxed bg-white">
                {faq.a}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
