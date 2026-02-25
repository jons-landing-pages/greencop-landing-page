"use client";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";

const locations = [
  {
    flag: "\u{1F1F8}\u{1F1EC}",
    country: "Singapore",
    type: "Headquarters",
    description:
      "Our main office and R&D hub, driving innovation in biofuel technology.",
    accentColor: "#16A34A",
  },
  {
    flag: "\u{1F1F2}\u{1F1FE}",
    country: "Malaysia",
    type: "Pre-commercial Biofuel Production Plant",
    description:
      "Located in Johor \u2014 our production facility established in March 2024 via wholly-owned subsidiary Green COP Malaysia Sdn Bhd.",
    accentColor: "#0891B2",
  },
];

export default function LocationsSection() {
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
            Our <span className="text-accent">Locations</span>
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
        >
          {locations.map((loc) => (
            <motion.div
              key={loc.country}
              variants={staggerItem}
              whileHover={{ scale: 1.02, y: -4 }}
              className="rounded-2xl p-8 bg-white shadow-sm border border-primary/10 card-shimmer"
              style={{ borderTop: `3px solid ${loc.accentColor}` }}
            >
              <span className="text-4xl mb-4 block">{loc.flag}</span>
              <h3
                className="text-xl font-bold text-dark mb-1"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {loc.country}
              </h3>
              <p className="text-primary text-sm font-semibold mb-3">
                {loc.type}
              </p>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "var(--color-muted)" }}
              >
                {loc.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
