"use client";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";
import { products } from "@/lib/products";
import TiltCard from "@/components/ui/TiltCard";

export default function ProductAreasGrid() {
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
            Our{" "}
            <span className="text-primary">Product Areas</span>
          </h2>
          <p
            className="mt-3 max-w-xl mx-auto"
            style={{ color: "var(--color-muted)" }}
          >
            From biofuels to green chemicals — multiple revenue streams from
            plant-based waste.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {products.map((p) => (
            <motion.div key={p.num} variants={staggerItem}>
              <TiltCard
                className="rounded-2xl p-8 bg-white shadow-sm border-l border-r border-b border-primary/10 card-shimmer"
                style={{ borderTop: `3px solid ${p.accentColor}` }}
              >
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary text-white font-bold text-sm mb-4">
                  {p.num}
                </span>
                <h3
                  className="text-lg font-bold text-dark mb-2"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {p.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--color-muted)" }}
                >
                  {p.description}
                </p>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
