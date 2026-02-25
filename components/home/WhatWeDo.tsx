"use client";
import { motion } from "framer-motion";
import { slideInLeft, slideInRight } from "@/lib/animations";

export default function WhatWeDo() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={slideInLeft.initial}
            whileInView={slideInLeft.animate}
            viewport={{ once: true, margin: "-80px" }}
            transition={slideInLeft.transition}
            className="relative"
          >
            <div className="absolute -top-4 -left-4 w-16 h-full bg-accent/20 rounded-xl -z-10" />
            <div
              className="rounded-xl w-full shadow-lg bg-bg-alt"
              style={{
                height: "320px",
                backgroundImage:
                  "url('https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=800&q=80')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={slideInRight.initial}
            whileInView={slideInRight.animate}
            viewport={{ once: true, margin: "-80px" }}
            transition={slideInRight.transition}
          >
            <p className="text-primary text-sm uppercase tracking-widest font-semibold mb-3">
              Our Mission
            </p>
            <h2
              className="text-3xl md:text-4xl font-bold text-dark mb-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Enabling the Circular{" "}
              <span className="text-primary">Economy</span>
            </h2>
            <p
              className="leading-relaxed mb-3"
              style={{ color: "var(--color-muted)" }}
            >
              Our patented innovations actively contribute to the circular
              economy by enabling the conversion of biowaste into renewable
              energy solutions, with a primary focus aimed at enhancing
              sustainability in maritime and transportation industries.
            </p>
            <p
              className="leading-relaxed mb-6"
              style={{ color: "var(--color-muted)" }}
            >
              As a member of the{" "}
              <strong className="text-dark">
                Coastal Sustainability Alliance (CSA)
              </strong>
              , we are committed to developing technological solutions to
              decarbonise Singapore&apos;s next-generation coastal logistics
              ecosystem.
            </p>
            <a
              href="/solutions"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-white font-semibold hover:bg-primary/90 transition-colors text-sm"
            >
              Explore Solutions →
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
