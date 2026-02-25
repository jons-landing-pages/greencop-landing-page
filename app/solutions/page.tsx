"use client";
import PageHero from "@/components/PageHero";
import WhyGreenCOP from "@/components/solutions/WhyGreenCOP";
import InnovationEdge from "@/components/solutions/InnovationEdge";
import ProcessDiagram from "@/components/solutions/ProcessDiagram";
import AnimatedProcessFlow from "@/components/solutions/AnimatedProcessFlow";
import FeedstockGrid from "@/components/solutions/FeedstockGrid";
import MilestonesTimeline from "@/components/solutions/MilestonesTimeline";

export default function SolutionsPage() {
  return (
    <main>
      <PageHero
        title="Solutions"
        subtitle="Patented technology enabling biofuel production from plant-based waste"
        image="https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=1600&q=80"
      />
      <WhyGreenCOP />
      <InnovationEdge />
      <ProcessDiagram />
      <AnimatedProcessFlow />
      <FeedstockGrid />
      <MilestonesTimeline />
    </main>
  );
}
