"use client";
import { motion } from "framer-motion";
import { fadeInUp } from "@/lib/animations";

const nodes = [
  {
    emoji: "\u{1F33F}",
    title: "Feedstock",
    subtitle: "Plant-based waste",
    color: "#D97706",
    bg: "rgba(217,119,6,0.1)",
  },
  {
    emoji: "\u{2697}\uFE0F",
    title: "Pretreatment",
    subtitle: "Patented, ambient",
    color: "#2563EB",
    bg: "rgba(37,99,235,0.1)",
  },
  {
    emoji: "\u{1F9EC}",
    title: "Fermentation",
    subtitle: "Aerobic bioprocess",
    color: "#16A34A",
    bg: "rgba(22,163,74,0.1)",
  },
  {
    emoji: "\u{26FD}",
    title: "Biofuel",
    subtitle: "Drop-in compatible",
    color: "#059669",
    bg: "rgba(5,150,105,0.1)",
  },
];

const feedstockItems = ["Palm residue", "Wood chips", "Rice husks"];
const outputItems = ["Maritime fuel", "Aviation fuel", "Green chemicals"];

export default function AnimatedProcessFlow() {
  return (
    <section className="py-24 md:py-32 bg-bg-alt">
      <div className="max-w-6xl mx-auto px-6">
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
            The Green COP{" "}
            <span className="text-primary">Pipeline</span>
          </h2>
          <p
            className="mt-3 max-w-lg mx-auto"
            style={{ color: "var(--color-muted)" }}
          >
            From waste to fuel — our patented process in action.
          </p>
        </motion.div>

        {/* Desktop horizontal flow */}
        <div className="hidden md:block">
          <div className="relative">
            {/* Connecting lines (SVG) */}
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 1000 200"
              preserveAspectRatio="none"
              style={{ top: 0, left: 0 }}
            >
              {[0, 1, 2].map((i) => {
                const x1 = 125 + i * 250 + 60;
                const x2 = 125 + (i + 1) * 250 - 60;
                return (
                  <motion.line
                    key={i}
                    x1={x1}
                    y1={100}
                    x2={x2}
                    y2={100}
                    stroke="var(--color-primary)"
                    strokeWidth="2"
                    strokeDasharray="6 4"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 0.4 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.8,
                      delay: 0.3 + i * 0.4,
                      ease: "easeInOut",
                    }}
                  />
                );
              })}
              {/* Animated traveling dots */}
              {[0, 1, 2].map((i) => {
                const x1 = 125 + i * 250 + 60;
                const x2 = 125 + (i + 1) * 250 - 60;
                return (
                  <motion.circle
                    key={`dot-${i}`}
                    r="4"
                    fill="var(--color-primary-light)"
                    initial={{ cx: x1, cy: 100, opacity: 0 }}
                    whileInView={{
                      cx: [x1, x2],
                      cy: 100,
                      opacity: [0, 1, 1, 0],
                    }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 2,
                      delay: 0.8 + i * 0.4,
                      repeat: Infinity,
                      repeatDelay: 2,
                      ease: "easeInOut",
                    }}
                  />
                );
              })}
            </svg>

            {/* Node cards */}
            <div className="relative grid grid-cols-4 gap-4">
              {nodes.map((node, i) => (
                <motion.div
                  key={node.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.3 }}
                  className="flex flex-col items-center text-center"
                >
                  <div
                    className="w-28 h-28 rounded-2xl flex items-center justify-center text-4xl mb-4 shadow-sm border"
                    style={{
                      backgroundColor: node.bg,
                      borderColor: `${node.color}30`,
                    }}
                  >
                    {node.emoji}
                  </div>
                  <h4
                    className="font-bold text-dark text-sm"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {node.title}
                  </h4>
                  <p className="text-xs mt-1" style={{ color: node.color }}>
                    {node.subtitle}
                  </p>

                  {/* Sub-items for first and last nodes */}
                  {i === 0 && (
                    <div className="mt-3 flex flex-col gap-1">
                      {feedstockItems.map((item) => (
                        <span
                          key={item}
                          className="text-[10px] px-2 py-0.5 rounded-full bg-white border border-primary/10 text-dark/50"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  )}
                  {i === 3 && (
                    <div className="mt-3 flex flex-col gap-1">
                      {outputItems.map((item) => (
                        <span
                          key={item}
                          className="text-[10px] px-2 py-0.5 rounded-full bg-white border border-primary/10 text-dark/50"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile vertical flow */}
        <div className="md:hidden space-y-4">
          {nodes.map((node, i) => (
            <div key={node.title}>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.15 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-white shadow-sm border border-primary/10"
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl shrink-0"
                  style={{
                    backgroundColor: node.bg,
                    borderColor: `${node.color}30`,
                  }}
                >
                  {node.emoji}
                </div>
                <div>
                  <h4
                    className="font-bold text-dark text-sm"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {node.title}
                  </h4>
                  <p className="text-xs" style={{ color: node.color }}>
                    {node.subtitle}
                  </p>
                </div>
              </motion.div>
              {/* Vertical connector */}
              {i < nodes.length - 1 && (
                <div className="flex justify-center py-1">
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: 24 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: i * 0.15 + 0.2 }}
                    className="w-px bg-primary/30"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
