"use client";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";
import StatCounter from "@/components/ui/StatCounter";

export default function ImpactStats() {
  return (
    <section
      className="py-20 md:py-28"
      style={{ backgroundColor: "var(--color-dark)" }}
    >
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true, margin: "-80px" }}
          transition={fadeInUp.transition}
          className="text-center mb-14"
        >
          <p className="text-accent text-xs uppercase tracking-widest font-semibold mb-3">
            Performance That Matters
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Our <span className="text-primary-light">Biofuel</span> Advantage
          </h2>
          <p className="mt-3 max-w-xl mx-auto text-white/50 text-sm">
            Drop-in biofuels with performance that exceeds industry standards.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <StatCounter
            value={24}
            suffix="+"
            label="Months Extended Shelf Life"
            dark
          />
          <StatCounter
            value={30}
            suffix="%"
            label="Less NOx Emissions"
            dark
          />
          <StatCounter
            value={100}
            suffix="%"
            label="Drop-in Compatible"
            dark
          />
        </div>
      </div>
    </section>
  );
}
