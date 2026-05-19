"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS, BUSINESS_INFO } from "@/lib/constants";

export default function ReviewSlider() {
  const [index, setIndex] = useState(0);

  // Auto scroll testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [index]);

  const handleNext = () => {
    setIndex((prevIndex) => (prevIndex + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setIndex((prevIndex) => (prevIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <section className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-accent-orange font-sans font-bold text-xs uppercase tracking-widest bg-accent-orange/10 px-3.5 py-1.5 rounded-full">
            Reviews
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-primary-navy mt-4 mb-4">
            What Your Neighbors Are Saying
          </h2>
          
          {/* Trust Rating Badge */}
          <div className="flex items-center justify-center space-x-2.5 mt-2">
            <div className="flex space-x-0.5 text-amber-500">
              {"★".repeat(5).split("").map((star, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-500 text-amber-500" />
              ))}
            </div>
            <span className="text-sm font-bold text-slate-800">
              {BUSINESS_INFO.rating} Stars / {BUSINESS_INFO.reviewsCount} Google Reviews
            </span>
          </div>
        </div>

        {/* Testimonials Slider */}
        <div className="max-w-4xl mx-auto relative px-8">
          <div className="relative overflow-hidden bg-white border border-slate-100 rounded-3xl p-8 sm:p-12 shadow-md">
            
            {/* Quote Icon Background */}
            <Quote className="absolute top-6 right-8 w-20 h-20 text-slate-100/70 pointer-events-none" />

            <div className="relative z-10 min-h-[160px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6 text-left"
                >
                  {/* Rating */}
                  <div className="flex space-x-0.5">
                    {Array.from({ length: TESTIMONIALS[index].stars }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  {/* Comment */}
                  <p className="text-base sm:text-lg italic text-slate-700 leading-relaxed font-sans">
                    "{TESTIMONIALS[index].comment}"
                  </p>

                  {/* Customer Info */}
                  <div className="flex items-center justify-between border-t border-slate-100 pt-4">
                    <div>
                      <h4 className="font-heading font-bold text-primary-navy text-sm sm:text-base">
                        {TESTIMONIALS[index].name}
                      </h4>
                      <p className="text-xs text-text-secondary">
                        Verified Customer in {TESTIMONIALS[index].location}
                      </p>
                    </div>
                    <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                      {TESTIMONIALS[index].date}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Navigation Controls */}
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 bg-white border border-slate-100 hover:bg-slate-50 rounded-full flex items-center justify-center shadow-md transition-colors cursor-pointer"
            aria-label="Previous review"
          >
            <ChevronLeft className="w-5 h-5 text-slate-700" />
          </button>
          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 bg-white border border-slate-100 hover:bg-slate-50 rounded-full flex items-center justify-center shadow-md transition-colors cursor-pointer"
            aria-label="Next review"
          >
            <ChevronRight className="w-5 h-5 text-slate-700" />
          </button>
        </div>

        {/* Review Submission Link */}
        <div className="text-center mt-10">
          <p className="text-sm text-text-secondary">
            Are you an existing customer? We'd love your feedback!{" "}
            <a href="/reviews" className="text-primary-electric font-semibold hover:underline">
              Write a Review
            </a>
          </p>
        </div>

      </div>
    </section>
  );
}
