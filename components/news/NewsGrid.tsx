"use client";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";
import { newsItems } from "@/lib/news";

export default function NewsGrid() {
  return (
    <section className="py-24 md:py-32">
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
            Latest <span className="text-primary">Coverage</span>
          </h2>
          <p className="mt-3 max-w-lg mx-auto" style={{ color: "var(--color-muted)" }}>
            Green COP in the news — press coverage and company announcements.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {newsItems.map((item, i) => (
            <motion.a
              key={i}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              variants={staggerItem}
              whileHover={{ scale: 1.02, y: -4 }}
              className="rounded-2xl overflow-hidden bg-white border border-primary/10 shadow-sm block group card-shimmer"
            >
              {/* Colored header strip */}
              <div
                className="p-5"
                style={{
                  background: `linear-gradient(135deg, ${item.coverColor}, ${item.coverColorDark})`,
                }}
              >
                <span className="text-xs font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-white/20 text-white">
                  {item.source}
                </span>
                <h3
                  className="text-white font-bold mt-3 leading-snug text-sm"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {item.title}
                </h3>
              </div>

              {/* Content */}
              <div className="p-5">
                <p className="text-xs text-dark/40 mb-2">{item.date}</p>
                <p className="text-sm leading-relaxed" style={{ color: "var(--color-muted)" }}>
                  {item.excerpt}
                </p>
                <span className="mt-3 inline-flex items-center gap-2 text-primary text-sm font-semibold group-hover:gap-3 transition-all">
                  Read More →
                </span>
              </div>
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
