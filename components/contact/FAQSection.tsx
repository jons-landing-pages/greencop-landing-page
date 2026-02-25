"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { fadeInUp, staggerContainer, staggerItem } from "@/lib/animations";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "What types of feedstock can Green COP process?",
    answer:
      "Our patented technology can process a wide range of plant-based waste including palm oil residues, wood chips, rice husks, and other agricultural waste. We are feedstock-flexible \u2014 unlike conventional biofuel processes that require specific inputs.",
  },
  {
    question: "Are your biofuels ISCC certified?",
    answer:
      "Yes, we are ISCC (International Sustainability & Carbon Certification) certified. This ensures our biofuels meet strict sustainability criteria across the entire supply chain, from feedstock sourcing to final product.",
  },
  {
    question: "How do your biofuels compare to conventional fuel?",
    answer:
      "Our biofuels are drop-in compatible, meaning they can be used directly in existing engines without modification. They produce 30% less NOx emissions and have a shelf life exceeding 24 months \u2014 significantly longer than conventional biofuels.",
  },
  {
    question: "Where are you currently operating?",
    answer:
      "Our headquarters and R&D hub are in Singapore. We also have a pre-commercial production plant in Johor, Malaysia, established in March 2024 through our wholly-owned subsidiary Green COP Malaysia Sdn Bhd.",
  },
  {
    question: "Are you open to partnerships or investment?",
    answer:
      "Absolutely. We\u2019re actively exploring partnerships with feedstock suppliers, fuel distributors, maritime operators, and investors aligned with the green transition. Please reach out through our contact form to start a conversation.",
  },
  {
    question: "What industries do your biofuels serve?",
    answer:
      "We primarily target the maritime and aviation sectors \u2014 two industries with limited electrification options that urgently need sustainable fuel alternatives. We also produce green chemicals as a co-product.",
  },
];

function AccordionItem({
  item,
  isOpen,
  toggle,
}: {
  item: FAQItem;
  isOpen: boolean;
  toggle: () => void;
}) {
  return (
    <motion.div variants={staggerItem} className="border-b border-primary/10">
      <button
        onClick={toggle}
        className="w-full flex items-center justify-between py-5 text-left group"
      >
        <span
          className="font-semibold text-dark text-sm pr-8"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {item.question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className="text-primary text-xl shrink-0"
        >
          +
        </motion.span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p
              className="pb-5 text-sm leading-relaxed"
              style={{ color: "var(--color-muted)" }}
            >
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQSection() {
  const [openIndices, setOpenIndices] = useState<Set<number>>(new Set());

  const toggle = (index: number) => {
    setOpenIndices((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  return (
    <section className="py-24 md:py-32">
      <div className="max-w-3xl mx-auto px-6">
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
            Frequently Asked{" "}
            <span className="text-primary">Questions</span>
          </h2>
          <p
            className="mt-3 max-w-lg mx-auto"
            style={{ color: "var(--color-muted)" }}
          >
            Everything you need to know about Green COP and our biofuel
            solutions.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
        >
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              item={faq}
              isOpen={openIndices.has(index)}
              toggle={() => toggle(index)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
