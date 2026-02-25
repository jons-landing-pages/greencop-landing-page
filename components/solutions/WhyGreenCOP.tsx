"use client";
import { motion } from "framer-motion";
import { slideInLeft, slideInRight } from "@/lib/animations";

export default function WhyGreenCOP() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={slideInLeft.initial}
            whileInView={slideInLeft.animate}
            viewport={{ once: true, margin: "-80px" }}
            transition={slideInLeft.transition}
          >
            <p className="text-accent text-sm uppercase tracking-widest font-semibold mb-3">
              Why Green COP
            </p>
            <h2
              className="text-3xl md:text-4xl font-bold text-dark mb-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Driven by{" "}
              <span className="text-primary">Sustainability</span>
            </h2>
            <p className="leading-relaxed mb-3" style={{ color: "var(--color-muted)" }}>
              Green COP was founded by a team of professionals dedicated to
              driving environmental sustainability. Our ethos centres on
              fulfilling our customers&apos; unique needs to help them achieve
              their business goals.
            </p>
            <p className="leading-relaxed mb-3" style={{ color: "var(--color-muted)" }}>
              We cultivate partnerships built on mutual respect and trust, while
              adding value to almost all types of plant-based waste — building
              towards our shared goal of a{" "}
              <strong className="text-dark">circular economy</strong>.
            </p>
            <p className="leading-relaxed" style={{ color: "var(--color-muted)" }}>
              Our co-founders&apos; journey began in{" "}
              <strong className="text-dark">2021</strong> with a mission to
              unlock the potential of biowaste and contribute continuous
              innovation through the biofuel sector.
            </p>
          </motion.div>

          <motion.div
            initial={slideInRight.initial}
            whileInView={slideInRight.animate}
            viewport={{ once: true, margin: "-80px" }}
            transition={slideInRight.transition}
            className="relative"
          >
            <div className="absolute -bottom-4 -right-4 w-16 h-full bg-primary/20 rounded-xl -z-10" />
            <div
              className="rounded-xl w-full shadow-lg bg-bg-alt"
              style={{
                height: "380px",
                backgroundImage: "url('https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&q=80')",
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
