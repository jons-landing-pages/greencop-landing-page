"use client";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

export default function CTABanner() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true, margin: "-80px" }}
          transition={fadeInUp.transition}
        >
          <h2
            className="text-2xl md:text-3xl font-bold text-dark mb-3"
            style={{ fontFamily: "var(--font-display)" }}
          >
            To leverage our expertise in developing new revenue streams from
            plant-based waste
          </h2>
          <p
            className="text-3xl md:text-4xl font-bold text-primary mb-8"
            style={{ fontFamily: "var(--font-display)" }}
          >
            We invite you to connect with our team
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-primary text-white font-semibold hover:bg-primary/90 transition-colors text-base animate-cta-pulse"
          >
            Get in Touch →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
