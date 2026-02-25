"use client";
import { motion } from "framer-motion";
import { fadeIn } from "@/lib/animations";

export default function QuoteBanner() {
  return (
    <section className="relative bg-primary py-20 md:py-24 overflow-hidden">
      {/* Dot pattern for texture */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "radial-gradient(circle at 2px 2px, #fff 1px, transparent 0)",
          backgroundSize: "32px 32px",
        }}
      />
      {/* Decorative circles */}
      <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full bg-white/5 blur-2xl" />
      <div className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full bg-white/5 blur-2xl" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={fadeIn.initial}
          whileInView={fadeIn.animate}
          viewport={{ once: true, margin: "-80px" }}
          transition={fadeIn.transition}
        >
          <p className="text-white/20 text-7xl mb-4" aria-hidden="true">
            &ldquo;
          </p>
          <blockquote
            className="text-2xl md:text-3xl text-white font-light leading-relaxed italic"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Our goal is to create a greener earth by enabling the production of
            biofuels from plant-based waste.
          </blockquote>
          <div className="mt-8 flex items-center justify-center gap-3">
            <div className="w-8 h-px bg-white/30" />
            <p className="text-white/60 text-sm font-medium">
              Co-founders of Green COP
            </p>
            <div className="w-8 h-px bg-white/30" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
