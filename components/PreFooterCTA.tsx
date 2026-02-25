"use client";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";
import Link from "next/link";

export default function PreFooterCTA() {
  return (
    <section className="relative overflow-hidden bg-dark py-24 md:py-32">
      {/* Decorative gradient orb */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-20 blur-3xl pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, var(--color-primary) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <motion.div
          initial={fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true, margin: "-80px" }}
          transition={fadeInUp.transition}
        >
          <p className="text-primary-light text-sm uppercase tracking-widest font-semibold mb-4">
            Ready to Get Started?
          </p>
          <h2
            className="text-3xl md:text-5xl font-bold text-white mb-4 leading-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Let&apos;s Build a{" "}
            <span className="text-primary-light">Greener Future</span> Together
          </h2>
          <p className="text-white/50 mb-10 max-w-xl mx-auto">
            Whether you&apos;re interested in our biofuel solutions, partnership
            opportunities, or joining our team — we&apos;d love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg bg-primary text-white font-semibold hover:bg-primary/90 transition-colors animate-cta-pulse"
            >
              Get in Touch &rarr;
            </Link>
            <Link
              href="/solutions"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg border border-white/20 text-white font-semibold hover:bg-white/5 transition-colors"
            >
              Explore Solutions
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
