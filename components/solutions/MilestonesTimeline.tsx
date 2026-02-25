"use client";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";

const milestones = [
  {
    year: "2021",
    title: "Founded",
    description: "Green COP founded in Singapore with a mission to convert biowaste into biofuels.",
  },
  {
    year: "2022",
    title: "Smart Port Challenge",
    description: "Awarded 2nd place at MPA & NUS Enterprise Smart Port Challenge.",
  },
  {
    year: "2023",
    title: "Patent & ISCC",
    description: "Secured patents for our two-step biofuel process. Achieved ISCC certification.",
  },
  {
    year: "2024",
    title: "Angel Funding & Plant",
    description: "Secured angel investment. Established pre-commercial plant in Johor, Malaysia.",
  },
  {
    year: "2025",
    title: "IOI Partnership",
    description: "Partnered with IOI Group to commercialise sustainable marine fuels at scale.",
  },
];

export default function MilestonesTimeline() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true, margin: "-80px" }}
          transition={fadeInUp.transition}
          className="text-center mb-16"
        >
          <h2
            className="text-3xl md:text-4xl font-bold text-dark"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Our <span className="text-primary">Journey</span>
          </h2>
          <p className="mt-3 max-w-lg mx-auto" style={{ color: "var(--color-muted)" }}>
            From founding to scale — key milestones in our mission.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="relative"
        >
          {/* Center line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-primary/20 md:-translate-x-px" />

          {milestones.map((m, i) => {
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={m.year}
                variants={staggerItem}
                className={`relative flex items-start gap-6 mb-12 last:mb-0 ${
                  isLeft ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Content */}
                <div
                  className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] ${
                    isLeft ? "md:text-right md:pr-8" : "md:text-left md:pl-8"
                  }`}
                >
                  <span className="text-primary font-bold text-sm">{m.year}</span>
                  <h3
                    className="font-bold text-dark text-lg mt-1"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {m.title}
                  </h3>
                  <p className="text-sm mt-1 leading-relaxed" style={{ color: "var(--color-muted)" }}>
                    {m.description}
                  </p>
                </div>

                {/* Dot on the line */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary ring-4 ring-bg mt-1.5" />

                {/* Spacer for opposite side */}
                <div className="hidden md:block md:w-[calc(50%-2rem)]" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
