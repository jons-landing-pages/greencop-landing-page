"use client";
import { motion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/lib/animations";

const recognitions = [
  { icon: "🏆", text: "2nd Place — MPA Smart Port Challenge 2022" },
  { icon: "📜", text: "2 Patents — Biofuel Production Process" },
  { icon: "🌍", text: "ISCC Certified — Sustainability Standard" },
  { icon: "💰", text: "Angel Funded — 2024" },
];

export default function RecognitionStrip() {
  return (
    <section
      className="py-8"
      style={{ backgroundColor: "var(--color-dark)" }}
    >
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-40px" }}
          className="grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-0"
        >
          {recognitions.map((item, i) => (
            <motion.div
              key={i}
              variants={staggerItem}
              className={`flex flex-col items-center text-center px-4 ${
                i < recognitions.length - 1
                  ? "md:border-r md:border-white/10"
                  : ""
              }`}
            >
              <span className="text-lg mb-1" aria-hidden="true">
                {item.icon}
              </span>
              <p className="text-xs text-white/70 leading-snug">{item.text}</p>
              <div className="mt-2 w-8 h-px bg-primary" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
