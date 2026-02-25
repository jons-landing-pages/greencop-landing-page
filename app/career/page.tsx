"use client";
import PageHero from "@/components/PageHero";
import CareerListings from "@/components/career/CareerListings";

export default function CareerPage() {
  return (
    <main>
      <PageHero
        title="Career"
        subtitle="Join our mission to create a greener earth"
        image="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1600&q=80"
      />
      <CareerListings />
    </main>
  );
}
