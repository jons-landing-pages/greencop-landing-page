"use client";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";

const features = [
  {
    icon: "⚓",
    title: "Drop-in Compatible",
    description:
      "Our biofuels have properties that may allow use within current maritime and aviation infrastructure, subject to required safety assessments.",
    accentColor: "#16A34A",
  },
  {
    icon: "⏱",
    title: "Extended Shelf Life",
    description:
      "With a shelf life 24 months beyond industry norms and 30% less NOx emissions, our biofuels offer unparalleled stability.",
    accentColor: "#0891B2",
  },
  {
    icon: "🌡",
    title: "Energy Efficient",
    description:
      "Our processes require only ambient temperature and atmospheric pressure — a non-energy-intensive pretreatment that reduces operating costs.",
    accentColor: "#16A34A",
  },
  {
    icon: "📐",
    title: "Scalable Solutions",
    description:
      "We provide tailored, scalable solutions for diverse feedstocks, accommodating businesses of any nature and scale.",
    accentColor: "#0891B2",
  },
];

export default function InnovationEdge() {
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
            Our Innovative <span className="text-primary">Edge</span>
          </h2>
          <p className="mt-3 max-w-xl mx-auto" style={{ color: "var(--color-muted)" }}>
            Technology that sets a new standard for sustainable biofuel production.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {features.map((f) => (
            <motion.div
              key={f.title}
              variants={staggerItem}
              whileHover={{ scale: 1.02, y: -4 }}
              className="rounded-2xl p-8 bg-white shadow-sm border border-primary/10"
              style={{ borderLeft: `4px solid ${f.accentColor}` }}
            >
              <span
                className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4"
                style={{ backgroundColor: `${f.accentColor}12` }}
              >
                {f.icon}
              </span>
              <h3
                className="text-lg font-bold text-dark mb-2"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {f.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "var(--color-muted)" }}>
                {f.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
