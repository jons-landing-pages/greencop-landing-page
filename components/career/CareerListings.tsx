"use client";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";

const openings = [
  {
    title: "Principal Investigator (PI) – R&D (Biomass Valorisation / Synthetic Biology)",
    location: "Singapore",
    type: "Full-time",
    department: "Research & Development",
  },
];

export default function CareerListings() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-6">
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
            Open <span className="text-primary">Positions</span>
          </h2>
          <p className="mt-3 max-w-lg mx-auto" style={{ color: "var(--color-muted)" }}>
            We&apos;re looking for passionate people to help us build the future of sustainable energy.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="space-y-4"
        >
          {openings.map((job) => (
            <motion.div
              key={job.title}
              variants={staggerItem}
              whileHover={{ scale: 1.01, y: -2 }}
              className="rounded-2xl p-6 md:p-8 bg-white border border-primary/10 shadow-sm"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h3
                    className="font-bold text-dark text-lg"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {job.title}
                  </h3>
                  <div className="flex flex-wrap gap-3 mt-2">
                    <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-primary/10 text-primary">
                      {job.location}
                    </span>
                    <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-accent/10 text-accent">
                      {job.type}
                    </span>
                    <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-dark/5 text-dark/60">
                      {job.department}
                    </span>
                  </div>
                </div>
                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-primary/90 transition-colors shrink-0 w-fit"
                >
                  Apply Now →
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={fadeInUp.initial}
          whileInView={fadeInUp.animate}
          viewport={{ once: true }}
          transition={{ ...fadeInUp.transition, delay: 0.2 }}
          className="mt-16 text-center rounded-2xl p-10 bg-bg-alt border border-primary/10"
        >
          <h3
            className="font-bold text-dark text-xl mb-2"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Don&apos;t see a role that fits?
          </h3>
          <p className="text-sm mb-6" style={{ color: "var(--color-muted)" }}>
            We&apos;re always interested in meeting talented people. Send us your CV and tell us how you can contribute.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-primary text-primary text-sm font-semibold hover:bg-primary/5 transition-colors"
          >
            Get in Touch →
          </a>
        </motion.div>
      </div>
    </section>
  );
}
