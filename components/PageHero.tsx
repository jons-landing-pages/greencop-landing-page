"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

interface PageHeroProps {
  title: string;
  subtitle?: string;
}

export default function PageHero({ title, subtitle }: PageHeroProps) {
  return (
    <section
      className="relative bg-primary/85 pt-28 pb-20"
      style={{
        clipPath: "polygon(0 0, 100% 0, 100% 85%, 0 100%)",
      }}
    >
      <div className="mx-auto max-w-4xl px-6 text-center text-white">
        {/* Eyebrow */}
        <motion.p
          {...fadeInUp}
          className="mb-4 text-sm font-medium tracking-widest uppercase text-white/70"
        >
          Green COP &middot; Biofuels from Biowaste
        </motion.p>

        {/* Title */}
        <motion.h1
          {...fadeInUp}
          transition={{ ...fadeInUp.transition, delay: 0.1 }}
          className="font-display text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl"
        >
          {title}
        </motion.h1>

        {/* Optional subtitle */}
        {subtitle && (
          <motion.p
            {...fadeInUp}
            transition={{ ...fadeInUp.transition, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/80"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}
