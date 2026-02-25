"use client";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";

const feedstocks = [
  {
    name: "Sugarcane Bagasse",
    description: "Fibrous residue after juice extraction — abundant in tropical regions.",
    emoji: "🌿",
    color: "#16A34A",
  },
  {
    name: "Corn Stover",
    description: "Stalks, leaves, and cobs remaining after corn harvest.",
    emoji: "🌽",
    color: "#0891B2",
  },
  {
    name: "Rice Straw",
    description: "Agricultural waste from rice paddies — a major source in Asia.",
    emoji: "🌾",
    color: "#16A34A",
  },
  {
    name: "Palm Oil Waste",
    description: "Empty fruit bunches and other residuals from palm oil processing.",
    emoji: "🌴",
    color: "#0891B2",
  },
];

export default function FeedstockGrid() {
  return (
    <section className="bg-bg-alt py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true, margin: "-80px" }}
          transition={fadeInUp.transition}
          className="text-center mb-14"
        >
          <h2
            className="text-3xl md:text-4xl font-bold text-dark"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Diverse <span className="text-accent">Feedstocks</span>
          </h2>
          <p className="mt-3 max-w-xl mx-auto" style={{ color: "var(--color-muted)" }}>
            Our technology processes a wide range of plant-based waste materials.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {feedstocks.map((f) => (
            <motion.div
              key={f.name}
              variants={staggerItem}
              whileHover={{ scale: 1.03, y: -4 }}
              className="rounded-2xl p-6 bg-white shadow-sm border border-primary/10 text-center"
              style={{ borderTop: `3px solid ${f.color}` }}
            >
              <span className="text-4xl mb-3 block">{f.emoji}</span>
              <h3
                className="font-bold text-dark mb-2"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {f.name}
              </h3>
              <p className="text-xs leading-relaxed" style={{ color: "var(--color-muted)" }}>
                {f.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
