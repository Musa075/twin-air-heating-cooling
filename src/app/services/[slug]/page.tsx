import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { SERVICES, HERO_IMAGES, BUSINESS_INFO } from "@/lib/constants";
import { CheckCircle, Phone, Calendar, ArrowLeft } from "lucide-react";
import ServiceFaqAccordion from "@/components/forms/ServiceFaqAccordion";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.id,
  }));
}

// Custom FAQs by service slug
const getFaqData = (slug: string) => {
  switch (slug) {
    case "ac-repair":
      return [
        {
          q: "How do I know if my AC needs repair or replacement?",
          a: "If your system is over 10-15 years old, breaks down frequently, and repairs cost more than 50% of the price of a new unit, we recommend a replacement. Otherwise, a prompt repair is usually the most cost-effective path.",
        },
        {
          q: "Why is my air conditioner blowing warm air?",
          a: "This is usually caused by a dirty air filter blocking airflow, low refrigerant levels from a leak, a malfunctioning compressor, or frozen coils. Turn the unit off and call Twin Air for diagnostic support.",
        },
        {
          q: "Do you offer emergency after-hours AC repair?",
          a: "Yes! We provide 24/7 emergency AC repair services across Lenox, GA and surrounding communities. Call us at (877) 894-6247 for immediate dispatch.",
        },
      ];
    case "ac-installation":
      return [
        {
          q: "How long does a new AC installation take?",
          a: "A typical residential air conditioning installation is completed within 1 business day. More complex installations or full duct retrofits can take 2 days.",
        },
        {
          q: "What size AC unit does my home need?",
          a: "Our technicians run a Manual J load calculation, which factors in your home's square footage, ceiling heights, insulation ratings, and window configurations to size your system perfectly.",
        },
        {
          q: "What brands of air conditioners do you install?",
          a: "We install and service all major premium brands, with a focus on high-efficiency Carrier, Trane, and Goodman systems that carry strong manufacturer warranties.",
        },
      ];
    case "heating-repair":
      return [
        {
          q: "What are the common signs my heater needs repair?",
          a: "Look out for weak airflow, blowing cold air, strange banging or squealing noises, a sudden spike in your monthly gas/electric bills, or a furnace that frequently cycles on and off.",
        },
        {
          q: "Can I run my heater if it is making a loud noise?",
          a: "We recommend shutting the heater off immediately if you hear loud banging or grinding. Continuing to run it can cause severe damage to internal blowers or heat exchangers.",
        },
      ];
    default:
      return [
        {
          q: "How often should HVAC systems be serviced?",
          a: "We recommend scheduling an AC tune-up in the spring and a heating system tune-up in the fall. Regular maintenance ensures efficiency and catches minor issues before they cause failures.",
        },
        {
          q: "What makes Twin Air stand out from competitors?",
          a: "We are locally owned, EPA-certified, offer honest upfront pricing, and back all of our repair and install work with a 100% satisfaction guarantee.",
        },
      ];
  }
};

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.id === slug);

  if (!service) {
    notFound();
  }

  const faqs = getFaqData(service.id);

  return (
    <div className="bg-slate-50">
      {/* 1. Dynamic Hero */}
      <section className="relative bg-primary-navy py-24 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover opacity-80 object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-primary-navy/80 via-primary-navy to-primary-navy"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-left">
          <div className="max-w-3xl space-y-4">
            <Link
              href="/services"
              className="inline-flex items-center space-x-2 text-primary-sky hover:text-white transition-colors text-xs font-semibold uppercase tracking-wider mb-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Services</span>
            </Link>
            <h1 className="text-4xl sm:text-5xl font-heading font-extrabold tracking-tight">
              {service.title} in Lenox, GA
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Professional, honest, and EPA-certified specialists ready to optimize your HVAC performance.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Service Details & FAQ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            
            {/* Left Content column */}
            <div className="lg:col-span-8 space-y-8 text-left">
              <div>
                <h2 className="text-2xl font-heading font-bold text-primary-navy mb-4">
                  Overview of our {service.title} Services
                </h2>
                <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
                  {service.longDescription}
                </p>
              </div>

              {/* Benefits checklist */}
              <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 sm:p-8">
                <h3 className="text-lg font-heading font-bold text-primary-navy mb-5">
                  Key Benefits & Scope of Work
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.features.map((feature, i) => (
                    <div key={i} className="flex items-start space-x-3 text-sm text-slate-700 font-medium">
                      <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Service FAQ Accordion */}
              <div>
                <h3 className="text-xl font-heading font-bold text-primary-navy mb-6">
                  Frequently Asked Questions
                </h3>
                <ServiceFaqAccordion faqs={faqs} />
              </div>
            </div>

            {/* Right sidebar contact card */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-primary-navy text-white rounded-3xl p-6 sm:p-8 border border-white/10 text-left shadow-lg space-y-6">
                <span className="text-[10px] text-primary-sky font-bold tracking-widest uppercase block">
                  Need Help Fast?
                </span>
                <h3 className="text-xl font-heading font-bold text-white">
                  Schedule {service.title} Today
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Our dispatchers are standing by to connect you with a certified HVAC technician. We serve Lenox, Tifton, Adel, Nashville, Valdosta, and Sparks.
                </p>

                <div className="space-y-4">
                  <a
                    href={`tel:${BUSINESS_INFO.phoneRaw}`}
                    className="w-full bg-accent-orange hover:bg-orange-600 text-white font-bold py-3.5 px-4 rounded-xl text-center text-sm flex items-center justify-center space-x-2 shadow-md transition-colors"
                  >
                    <Phone className="w-4 h-4 animate-bounce" />
                    <span>Call Now: {BUSINESS_INFO.phone}</span>
                  </a>
                  <Link
                    href="/contact"
                    className="w-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold py-3.5 px-4 rounded-xl text-center text-sm block transition-colors"
                  >
                    Request Estimate Online
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
