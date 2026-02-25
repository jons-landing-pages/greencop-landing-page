"use client";
import { motion } from "framer-motion";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";
import { teamMembers } from "@/lib/team";

export default function AdvisorsGrid() {
  const advisors = teamMembers.filter((m) => m.category !== "leadership");

  return (
    <section className="bg-bg-alt py-24 md:py-32">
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
            Advisors &amp; <span className="text-accent">Specialists</span>
          </h2>
          <p className="mt-3 max-w-xl mx-auto" style={{ color: "var(--color-muted)" }}>
            Industry experts and scientists guiding our technology and growth.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {advisors.map((member) => (
            <motion.div
              key={member.name}
              variants={staggerItem}
              className="group perspective-[600px]"
            >
              <div className="relative w-full transition-transform duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                {/* Front */}
                <div className="rounded-2xl p-6 bg-white border border-primary/10 shadow-sm text-center [backface-visibility:hidden] min-h-[220px] flex flex-col items-center justify-center">
                  <div
                    className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-xl font-bold"
                    style={{
                      fontFamily: "var(--font-display)",
                      background: `linear-gradient(135deg, ${member.gradientFrom}, ${member.gradientTo})`,
                    }}
                  >
                    {member.initials}
                  </div>
                  <h3
                    className="font-bold text-dark"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {member.name}
                  </h3>
                  <p className="text-accent text-sm font-medium mt-1">
                    {member.role}
                  </p>
                </div>
                {/* Back */}
                <div className="absolute inset-0 rounded-2xl p-6 bg-primary text-white [backface-visibility:hidden] [transform:rotateY(180deg)] min-h-[220px] flex flex-col items-center justify-center text-center">
                  <p className="text-sm leading-relaxed">
                    {member.bio}
                  </p>
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 mt-4 text-xs text-white/70 hover:text-white transition-colors"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                    LinkedIn
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
