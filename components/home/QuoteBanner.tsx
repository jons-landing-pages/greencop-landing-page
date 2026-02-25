"use client";
import { motion } from "framer-motion";
import { fadeIn } from "@/lib/animations";

export default function QuoteBanner() {
  return (
    <section className="bg-primary py-20 md:py-24">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={fadeIn.initial}
          whileInView={fadeIn.animate}
          viewport={{ once: true, margin: "-80px" }}
          transition={fadeIn.transition}
        >
          <p className="text-white/30 text-6xl mb-4" aria-hidden="true">
            &ldquo;
          </p>
          <blockquote
            className="text-2xl md:text-3xl text-white font-light leading-relaxed italic"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Our goal is to create a greener earth by enabling the production of
            biofuels from plant-based waste.
          </blockquote>
          <p className="mt-6 text-white/60 text-sm font-medium">
            — Co-founders of Green COP
          </p>
        </motion.div>
      </div>
    </section>
  );
}
