import React from "react";
import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import ServicesGrid from "@/components/sections/ServicesGrid";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import FinancingBanner from "@/components/sections/FinancingBanner";
import MaintenancePromo from "@/components/sections/MaintenancePromo";
import ReviewSlider from "@/components/sections/ReviewSlider";
import ServiceAreas from "@/components/sections/ServiceAreas";

export default function Home() {
  return (
    <>
      {/* 1. Homepage Hero Section */}
      <Hero />

      {/* 2. Trust Badges & Ratings Bar */}
      <TrustBar />

      {/* 3. Core Services Grid */}
      <ServicesGrid />

      {/* 4. Brand Strengths / Value Props */}
      <WhyChooseUs />

      {/* 5. Special Low Monthly Financing Promo */}
      <FinancingBanner />

      {/* 6. Comfort Club Recurring Maintenance Promo */}
      <MaintenancePromo />

      {/* 7. Local Reviews & Google Ratings */}
      <ReviewSlider />

      {/* 8. Geo-targeted Service Area Map & Zips */}
      <ServiceAreas />
    </>
  );
}
