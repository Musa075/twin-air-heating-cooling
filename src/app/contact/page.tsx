"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle,
  AlertTriangle,
  Calendar,
} from "lucide-react";
import { BUSINESS_INFO, HERO_IMAGES, SERVICE_AREAS } from "@/lib/constants";

export default function ContactPage() {
  const [success, setSuccess] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("AC Repair");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Trigger confetti micro-animation for satisfying conversion feedback
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
    });

    setSuccess(true);
  };

  return (
    <div className="bg-slate-50">
      {/* 1. Page Hero */}
      <section className="relative bg-primary-navy py-24 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={HERO_IMAGES.contact}
            alt="Customer service call center support"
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
              Get in Touch
            </span>
            <h1 className="text-4xl sm:text-5xl font-heading font-extrabold tracking-tight">
              Contact Twin Air HVAC
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Fast diagnostics, transparent pricing, and 24/7 emergency dispatching.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Form & Direct Contact Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            
            {/* Direct Contact Methods & Hours */}
            <div className="lg:col-span-5 space-y-8 text-left">
              <div>
                <span className="text-accent-orange font-sans font-bold text-xs uppercase tracking-widest bg-accent-orange/10 px-3.5 py-1.5 rounded-full">
                  Direct Lines
                </span>
                <h2 className="text-2xl font-heading font-extrabold text-primary-navy mt-4 mb-4">
                  Need a Technician Sent Right Away?
                </h2>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Call our dispatch hotline directly for same-day cooling and heating repairs, furnace inspections, and emergency calls.
                </p>
              </div>

              {/* Contact Cards */}
              <div className="space-y-4">
                <a
                  href={`tel:${BUSINESS_INFO.phoneRaw}`}
                  className="flex items-center space-x-4 bg-slate-50 border border-slate-100 rounded-2xl p-5 hover:bg-slate-100 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary-electric/10 flex items-center justify-center text-primary-electric shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                      24/7 Dispatch Hotline
                    </span>
                    <span className="block text-base font-extrabold text-primary-navy">
                      {BUSINESS_INFO.phone}
                    </span>
                  </div>
                </a>

                <div className="flex items-center space-x-4 bg-slate-50 border border-slate-100 rounded-2xl p-5">
                  <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-500 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                      Office / Service Hours
                    </span>
                    <span className="block text-sm font-semibold text-slate-800">
                      {BUSINESS_INFO.officeHours}
                    </span>
                    <span className="block text-[11px] text-emerald-600 font-bold">
                      24 Hour Emergency Service Always Active
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-4 bg-slate-50 border border-slate-100 rounded-2xl p-5">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                      Our Service Address
                    </span>
                    <a
                      href={BUSINESS_INFO.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-sm font-semibold text-slate-800 hover:text-primary-electric transition-colors"
                    >
                      {BUSINESS_INFO.address}
                    </a>
                  </div>
                </div>
              </div>

              {/* Emergency Alert Box */}
              <div className="bg-red-50 border border-red-100 p-5 rounded-2xl flex items-start space-x-3 text-red-800">
                <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-red-600 animate-pulse" />
                <div className="text-xs">
                  <span className="font-bold block">HVAC Emergency?</span>
                  <span className="block mt-1 leading-relaxed">
                    If your heating or AC system fails during extreme weather, do not wait for email. Call us at{" "}
                    <a href={`tel:${BUSINESS_INFO.phoneRaw}`} className="underline font-bold">
                      (877) 894-6247
                    </a>{" "}
                    for immediate dispatching.
                  </span>
                </div>
              </div>
            </div>

            {/* Booking Form Column */}
            <div className="lg:col-span-7">
              <div className="bg-slate-50 border border-slate-100 rounded-3xl p-6 sm:p-8 text-left shadow-md">
                {success ? (
                  <div className="text-center py-16 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mx-auto">
                      <CheckCircle className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-heading font-bold text-primary-navy">
                      Service Request Sent!
                    </h3>
                    <p className="text-sm text-text-secondary max-w-sm mx-auto leading-relaxed">
                      Thank you, <span className="font-semibold text-slate-800">{name}</span>. A dispatch coordinator will contact you shortly at <span className="font-semibold text-slate-800">{phone}</span> to confirm your scheduling window.
                    </p>
                    <button
                      onClick={() => setSuccess(false)}
                      className="text-xs text-primary-electric font-semibold hover:underline mt-4 cursor-pointer"
                    >
                      Send another request
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="flex items-center space-x-2 text-primary-electric mb-2">
                      <Calendar className="w-5 h-5" />
                      <h3 className="text-lg font-heading font-bold text-primary-navy">
                        Schedule an Appointment
                      </h3>
                    </div>
                    <p className="text-[11px] text-text-secondary mb-6">
                      Fill out the form below. We'll contact you shortly to lock in your appointment.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                          Full Name
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-electric/50"
                          placeholder="John Doe"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-electric/50"
                          placeholder="(229) 555-0199"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-electric/50"
                        placeholder="john@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                        Service Requested
                      </label>
                      <select
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-electric/50"
                      >
                        <option>AC Repair</option>
                        <option>AC Installation</option>
                        <option>Heating Repair</option>
                        <option>Furnace Installation</option>
                        <option>Heat Pump Service</option>
                        <option>Comfort Club Maintenance</option>
                        <option>Indoor Air Quality Check</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                        How can we help you?
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-electric/50 resize-none"
                        placeholder="Describe your heating/cooling issue or requested project..."
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-accent-orange hover:bg-orange-600 text-white font-bold py-3.5 px-4 rounded-xl shadow-md transition-colors mt-2 cursor-pointer text-sm"
                    >
                      Submit Appointment Request
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. Service Location Map Section */}
      <section className="py-0 relative h-96 w-full border-t border-slate-100">
        <iframe
          title="Twin Air Heating and Cooling Location"
          src={BUSINESS_INFO.googleMapsEmbed}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen={false}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </div>
  );
}
