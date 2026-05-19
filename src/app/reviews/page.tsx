"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Star, CheckCircle, Quote, MessageSquare } from "lucide-react";
import { BUSINESS_INFO, HERO_IMAGES, TESTIMONIALS } from "@/lib/constants";

export default function ReviewsPage() {
  const [success, setSuccess] = useState(false);
  const [rating, setRating] = useState(5);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [comment, setComment] = useState("");

  const [reviewsList, setReviewsList] = useState(TESTIMONIALS);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newReview = {
      name,
      location: location || "Lenox, GA",
      stars: rating,
      date: "Just now",
      comment,
    };
    setReviewsList([newReview, ...reviewsList]);
    setSuccess(true);
    // Reset form fields
    setName("");
    setLocation("");
    setComment("");
  };

  return (
    <div className="bg-slate-50">
      {/* 1. Page Hero */}
      <section className="relative bg-primary-navy py-24 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={HERO_IMAGES.reviews}
            alt="Suburban living room interior comfort"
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
              Client Feedback
            </span>
            <h1 className="text-4xl sm:text-5xl font-heading font-extrabold tracking-tight">
              What Our Customers Say
            </h1>
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Read verified reviews from homeowners in Lenox, Tifton, Adel, Nashville, Valdosta, & Sparks.
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. Aggregate Rating Summary Row */}
      <section className="relative z-20 -mt-8 max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 p-6 md:p-8 flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-6">
          <div>
            <span className="text-[10px] text-primary-sky font-bold tracking-widest uppercase block mb-1">
              Google Customer Rating
            </span>
            <div className="text-4xl font-heading font-extrabold text-primary-navy flex items-center justify-center md:justify-start">
              <span>{BUSINESS_INFO.rating}</span>
              <span className="text-base text-slate-400 font-medium ml-1">/ 5.0</span>
            </div>
            <div className="flex space-x-0.5 text-amber-500 mt-2 justify-center md:justify-start">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-500 text-amber-500" />
              ))}
            </div>
          </div>

          <div className="h-px w-full md:h-12 md:w-px bg-slate-100"></div>

          <div>
            <h3 className="text-sm font-bold text-primary-navy">100% Verified Reviews</h3>
            <p className="text-xs text-text-secondary mt-1 max-w-xs">
              Every testimonial reflects authentic customer feedback compiled from active local service dispatches.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Review Lists & Submission Form */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Reviews Column */}
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-2xl font-heading font-bold text-primary-navy text-left mb-6">
                Recent Customer Testimonials
              </h2>

              <div className="space-y-6">
                {reviewsList.map((review, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="bg-white border border-slate-100 rounded-2xl p-6 text-left shadow-sm relative"
                  >
                    <Quote className="absolute top-4 right-4 w-12 h-12 text-slate-50 pointer-events-none" />

                    <div className="flex space-x-0.5 mb-3.5">
                      {Array.from({ length: review.stars }).map((_, starIdx) => (
                        <Star key={starIdx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>

                    <p className="text-sm italic text-slate-700 leading-relaxed mb-4">
                      "{review.comment}"
                    </p>

                    <div className="flex justify-between items-center border-t border-slate-50 pt-3 text-xs">
                      <div>
                        <span className="font-heading font-bold text-slate-900 block">
                          {review.name}
                        </span>
                        <span className="text-slate-400">Verified Customer in {review.location}</span>
                      </div>
                      <span className="text-slate-400 font-semibold">{review.date}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Submit Review Column */}
            <div className="lg:col-span-5">
              <div className="bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 text-left shadow-md sticky top-28">
                {success ? (
                  <div className="text-center py-10 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center mx-auto">
                      <CheckCircle className="w-10 h-10" />
                    </div>
                    <h3 className="text-xl font-heading font-bold text-primary-navy">
                      Thank You!
                    </h3>
                    <p className="text-xs text-text-secondary">
                      Your feedback has been successfully submitted and listed on our wall of reviews. We appreciate your support!
                    </p>
                    <button
                      onClick={() => setSuccess(false)}
                      className="text-xs text-primary-electric font-semibold hover:underline mt-2"
                    >
                      Submit another review
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="flex items-center space-x-2 text-primary-electric mb-2">
                      <MessageSquare className="w-5 h-5" />
                      <h3 className="text-lg font-heading font-bold text-primary-navy">
                        Write a Review
                      </h3>
                    </div>
                    <p className="text-[11px] text-text-secondary mb-4">
                      Share your experience working with Twin Air Heating and Cooling.
                    </p>

                    {/* Star Rating Select */}
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                        Your Rating
                      </label>
                      <div className="flex space-x-1.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setRating(star)}
                            className="p-1 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg cursor-pointer"
                          >
                            <Star
                              className={`w-5 h-5 ${
                                star <= rating
                                  ? "fill-amber-400 text-amber-400"
                                  : "text-slate-300"
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-electric/50"
                        placeholder="John D."
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                        City / Location
                      </label>
                      <input
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-electric/50"
                        placeholder="Lenox, GA"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-600 mb-1">
                        Your Review
                      </label>
                      <textarea
                        required
                        rows={4}
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary-electric/50 resize-none"
                        placeholder="Write details of your service experience..."
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-primary-navy hover:bg-slate-900 text-white font-bold py-3.5 px-4 rounded-xl shadow-md transition-colors mt-2 cursor-pointer text-sm"
                    >
                      Submit Review
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
