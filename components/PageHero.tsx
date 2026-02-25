"use client";

import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  image?: string;
}

const DEFAULT_IMAGE =
  "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=1600&q=80";

export default function PageHero({
  title,
  subtitle,
  image = DEFAULT_IMAGE,
}: PageHeroProps) {
  return (
    <section
      className="relative pt-28 pb-20 overflow-hidden"
      style={{
        clipPath: "polygon(0 0, 100% 0, 100% 85%, 0 100%)",
      }}
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url('${image}')` }}
      />
      {/* Green overlay */}
      <div className="absolute inset-0 bg-primary/80" />
      {/* Subtle dot pattern */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 2px 2px, #fff 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative mx-auto max-w-4xl px-6 text-center text-white">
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
