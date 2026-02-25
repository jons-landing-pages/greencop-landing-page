"use client";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

export default function VideoSection() {
  return (
    <section className="bg-bg-alt py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true, margin: "-80px" }}
          transition={fadeInUp.transition}
          className="text-center mb-10"
        >
          <h2
            className="text-3xl md:text-4xl font-bold text-dark"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Witness Our Pre-commercial Plant{" "}
            <span className="text-primary">Bring Innovation to Life</span>
          </h2>
          <p className="mt-3 max-w-lg mx-auto" style={{ color: "var(--color-muted)" }}>
            Bridging the gap from lab innovation to real-world impact
          </p>
        </motion.div>

        <motion.div
          initial={fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true }}
          transition={{ ...fadeInUp.transition, delay: 0.15 }}
          className="relative aspect-video rounded-2xl overflow-hidden shadow-xl border border-primary/10"
        >
          {/* Video thumbnail/placeholder */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1581093588401-fbb62a02f120?w=1200&q=80')",
            }}
          />
          <div className="absolute inset-0 bg-dark/40" />
          {/* Play button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-primary/90 flex items-center justify-center shadow-lg cursor-pointer hover:bg-primary transition-colors hover:scale-110 transform duration-200">
              <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
          </div>
          {/* Bottom gradient overlay with text */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-dark/80 to-transparent p-6">
            <p className="text-white text-sm font-medium">
              Green COP Pre-commercial Plant — Johor, Malaysia
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
