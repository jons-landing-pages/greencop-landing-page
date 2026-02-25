"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { staggerContainer, staggerItem } from "@/lib/animations";

const CERTIFICATION_BADGES = [
  { label: "ISCC Certified", duration: 3.2 },
  { label: "Shell StartupEngine", duration: 4.1 },
  { label: "PIER71 & MPA", duration: 3.7 },
  { label: "NUS Enterprise", duration: 4.6 },
] as const;

export default function Hero() {
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 1000], [0, -200]);
  const parallaxScale = useTransform(scrollY, [0, 1000], [1, 1.05]);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background image with parallax - maritime/biofuel imagery */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?w=1600&q=80')`,
          y: parallaxY,
          scale: parallaxScale,
        }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-dark/65" />

      {/* Animated gradient mesh */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -inset-1/2 animate-hero-mesh opacity-15"
          style={{
            background:
              "radial-gradient(ellipse at 30% 40%, #16A34A 0%, transparent 60%), radial-gradient(ellipse at 70% 60%, #0891B2 0%, transparent 60%)",
          }}
        />
      </div>

      {/* Green dot pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, #4ADE80 1px, transparent 0)`,
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-16">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="max-w-3xl"
        >
          {/* Badge */}
          <motion.div variants={staggerItem} className="mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 border border-primary/40 text-white text-sm font-medium backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-primary-light animate-pulse" />
              Biofuels from Biowaste
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={staggerItem}
            className="text-5xl sm:text-6xl md:text-7xl font-bold text-white leading-tight mb-4"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Powering a{" "}
            <span className="text-primary-light">Sustainable</span>{" "}
            Future
          </motion.h1>

          {/* Subline */}
          <motion.p
            variants={staggerItem}
            className="text-xl text-white/70 mb-8 max-w-xl"
          >
            Converting plant-based waste into drop-in biofuels for maritime and
            aviation — certified, scalable, and ready to deploy.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={staggerItem}
            className="flex flex-col sm:flex-row gap-4 items-start"
          >
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg bg-primary text-white font-semibold hover:bg-primary/90 transition-colors animate-cta-pulse"
            >
              Get in Touch →
            </a>
            <a
              href="/solutions"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg border border-white/30 text-white font-semibold hover:bg-white/10 transition-colors backdrop-blur-sm"
            >
              Our Solutions ↓
            </a>
          </motion.div>

          {/* Certification / recognition badges */}
          <motion.div
            variants={staggerItem}
            className="flex flex-wrap gap-3 mt-8"
          >
            {CERTIFICATION_BADGES.map((badge, i) => (
              <motion.span
                key={badge.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: [0, -6, 0] }}
                transition={{
                  opacity: { delay: 1.0 + i * 0.15, duration: 0.4 },
                  y: {
                    delay: 1.0 + i * 0.15,
                    duration: badge.duration,
                    repeat: Infinity,
                    ease: "easeInOut",
                  },
                }}
                className="inline-flex items-center px-3 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm text-white/60 text-xs"
              >
                {badge.label}
              </motion.span>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/40 text-xs"
      >
        <span>scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.4 }}
        >
          ↓
        </motion.div>
      </motion.div>
    </section>
  );
}
