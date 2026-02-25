"use client";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

const conventional = [
  "Multi-step pretreatment",
  "Energy-intensive processing",
  "Limited feedstock flexibility",
  "Standard shelf life output",
];

const greenCOP = [
  "Pretreatment (Patented) — Non-energy-intensive process at ambient conditions",
  "Aerobic Fermentation (Patented) — Biowaste → Biofuels + Soluble Lignin",
];

export default function ProcessDiagram() {
  return (
    <section className="px-6 py-20 max-w-5xl mx-auto">
      <motion.div
        initial={fadeInUp.initial}
        whileInView={fadeInUp.animate}
        viewport={{ once: true, margin: "-80px" }}
        transition={fadeInUp.transition}
        className="text-center mb-12"
      >
        <h2
          className="text-3xl md:text-4xl font-bold text-dark"
          style={{ fontFamily: "var(--font-display)" }}
        >
          How We Produce Our{" "}
          <span className="text-primary">Biofuels</span>
        </h2>
        <p className="mt-3 max-w-lg mx-auto" style={{ color: "var(--color-muted)" }}>
          Our patented two-step process transforms plant-based waste into
          sustainable biofuels with minimal energy input.
        </p>
      </motion.div>

      <div className="relative grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Conventional */}
        <motion.div
          initial={fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true }}
          transition={fadeInUp.transition}
          className="rounded-2xl p-8 bg-white shadow-sm"
          style={{
            borderTop: "3px solid #9CA3AF",
            border: "1px solid #F3F4F6",
            borderTopWidth: "3px",
            borderTopColor: "#9CA3AF",
          }}
        >
          <span className="text-xs font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-gray-100 text-gray-500">
            Conventional
          </span>
          <h3
            className="font-bold text-dark mt-3 mb-1"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Traditional Biofuel Production
          </h3>
          <p className="text-sm mb-6 text-gray-400">
            4+ steps · Energy intensive · Limited feedstock
          </p>
          <ol className="space-y-3">
            {conventional.map((step, i) => (
              <li key={i} className="flex items-center gap-3 text-sm text-dark/60">
                <span className="w-6 h-6 rounded-full bg-gray-100 border border-gray-200 text-gray-500 text-xs font-bold flex items-center justify-center shrink-0">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
          <div className="mt-6 pt-5 border-t border-gray-100 text-xs text-gray-400">
            Higher costs · Standard shelf life · Higher emissions
          </div>
        </motion.div>

        {/* VS badge */}
        <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
          <span className="w-10 h-10 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shadow-lg ring-4 ring-bg">
            VS
          </span>
        </div>

        {/* Green COP */}
        <motion.div
          initial={fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true }}
          transition={{ ...fadeInUp.transition, delay: 0.15 }}
          className="rounded-2xl p-8 bg-white shadow-md"
          style={{
            borderTop: "3px solid #16A34A",
            border: "1px solid rgba(22,163,74,0.15)",
            borderTopWidth: "3px",
            borderTopColor: "#16A34A",
            boxShadow: "0 4px 32px 0 rgba(22,163,74,0.10)",
          }}
        >
          <span className="text-xs font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-primary/10 text-primary">
            Green COP
          </span>
          <h3
            className="font-bold text-dark mt-3 mb-1"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Patented Process
          </h3>
          <p className="text-primary text-sm font-semibold mb-6">
            2 steps · Ambient conditions · Any plant waste
          </p>
          <ol className="space-y-3">
            {greenCOP.map((step, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-dark/70">
                <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
          <div className="mt-6 pt-5 border-t border-primary/10 text-xs text-primary font-semibold">
            24+ months shelf life · 30% less NOx · Drop-in compatible
          </div>
        </motion.div>
      </div>
    </section>
  );
}
