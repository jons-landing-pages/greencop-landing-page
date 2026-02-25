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
      />
      <LeadershipGrid />
      <AdvisorsGrid />
    </main>
  );
}
