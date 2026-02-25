"use client";
import { motion } from "framer-motion";
import { slideInLeft, slideInRight } from "@/lib/animations";
import { newsItems } from "@/lib/news";

export default function AboutNewsTeaser() {
  const featured = newsItems[0];

  return (
    <section className="px-6 py-24 md:py-32 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* About card */}
        <motion.div
          initial={slideInLeft.initial}
          whileInView={slideInLeft.animate}
          viewport={{ once: true, margin: "-80px" }}
          transition={slideInLeft.transition}
          className="rounded-2xl p-10 bg-primary text-white flex flex-col justify-between min-h-64"
        >
          <div>
            <h2
              className="text-3xl font-bold mb-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              About Us
            </h2>
            <p className="text-white/80 leading-relaxed text-sm">
              Founded in <strong>2021</strong> with a mission to unlock the
              potential of biowaste, <strong>Green COP</strong> is a Singapore-based
              startup converting plant-based waste into sustainable biofuels.
              With our headquarters in Singapore and a pre-commercial production
              plant in Johor, Malaysia, we&apos;re scaling toward a cleaner
              future for maritime and transportation.
            </p>
          </div>
          <a
            href="/team"
            className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/40 text-white text-sm font-semibold hover:bg-white/10 transition-colors w-fit"
          >
            Meet Our Team →
          </a>
        </motion.div>

        {/* Featured news card */}
        <motion.div
          initial={slideInRight.initial}
          whileInView={slideInRight.animate}
          viewport={{ once: true, margin: "-80px" }}
          transition={slideInRight.transition}
          className="rounded-2xl overflow-hidden bg-white border border-primary/10 shadow-sm"
        >
          <div
            className="p-6"
            style={{ backgroundColor: featured.coverColor }}
          >
            <span className="text-xs font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-white/20 text-white">
              {featured.source}
            </span>
            <h3
              className="text-white font-bold text-lg mt-3 leading-snug"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {featured.title}
            </h3>
            <p className="text-white/70 text-xs mt-1">{featured.date}</p>
          </div>
          <div className="p-6">
            <p
              className="text-sm leading-relaxed"
              style={{ color: "var(--color-muted)" }}
            >
              {featured.excerpt}
            </p>
            <a
              href="/news"
              className="mt-4 inline-flex items-center gap-2 text-primary text-sm font-semibold hover:gap-3 transition-all"
            >
              View All News →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
