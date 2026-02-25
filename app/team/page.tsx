"use client";
import PageHero from "@/components/PageHero";
import LeadershipGrid from "@/components/team/LeadershipGrid";
import AdvisorsGrid from "@/components/team/AdvisorsGrid";

export default function TeamPage() {
  return (
    <main>
      <PageHero
        title="Our Team"
        subtitle="The backbone of our success"
        image="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1600&q=80"
      />
      <LeadershipGrid />
      <AdvisorsGrid />
    </main>
  );
}
