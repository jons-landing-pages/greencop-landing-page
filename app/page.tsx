"use client";
import Hero from "@/components/home/Hero";
import PartnersBar from "@/components/home/PartnersBar";
import WhatWeDo from "@/components/home/WhatWeDo";
import ProductAreasGrid from "@/components/home/ProductAreasGrid";
import ImpactStats from "@/components/home/ImpactStats";
import RecognitionStrip from "@/components/home/RecognitionStrip";
import QuoteBanner from "@/components/home/QuoteBanner";
import VideoSection from "@/components/home/VideoSection";
import AboutNewsTeaser from "@/components/home/AboutNewsTeaser";
import LocationsSection from "@/components/home/LocationsSection";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <PartnersBar />
      <WhatWeDo />
      <ProductAreasGrid />
      <ImpactStats />
      <RecognitionStrip />
      <QuoteBanner />
      <VideoSection />
      <AboutNewsTeaser />
      <LocationsSection />
    </main>
  );
}
