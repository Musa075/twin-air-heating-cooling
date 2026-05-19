import React from "react";
import { Shield, Star, Zap, DollarSign, Home } from "lucide-react";

export default function TrustBar() {
  const items = [
    {
      icon: Shield,
      text: "Licensed & Insured",
      subtext: "Complete safety compliance",
      color: "text-emerald-500",
    },
    {
      icon: Star,
      text: "4.2 Star Google Rated",
      subtext: "Trusted local reputation",
      color: "text-amber-500",
      fill: true,
    },
    {
      icon: Zap,
      text: "Fast Response Times",
      subtext: "Same-day HVAC solutions",
      color: "text-primary-sky",
    },
    {
      icon: DollarSign,
      text: "Financing Available",
      subtext: "Flexible payment plans",
      color: "text-indigo-500",
    },
    {
      icon: Home,
      text: "Locally Owned & Operated",
      subtext: "Proudly serving Lenox & surrounding GA",
      color: "text-accent-orange",
    },
  ];

  return (
    <section className="relative z-20 -mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-6 md:p-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 divide-y md:divide-y-0 lg:divide-x divide-slate-100">
          {items.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className={`flex flex-col items-center text-center p-3 ${
                  index >= 2 ? "pt-6 md:pt-3" : ""
                } ${index >= 3 ? "pt-6 lg:pt-3" : ""} lg:first:pl-0 lg:pl-6`}
              >
                <div className={`p-2.5 rounded-xl bg-slate-50 mb-3`}>
                  <Icon
                    className={`w-6 h-6 ${item.color} ${
                      item.fill ? "fill-amber-500" : ""
                    }`}
                  />
                </div>
                <h4 className="text-sm font-bold font-heading text-primary-navy">
                  {item.text}
                </h4>
                <p className="text-xs text-text-secondary mt-1">{item.subtext}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
