"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import { slideInLeft, slideInRight } from "@/lib/animations";

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="px-6 py-24 md:py-32 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-start">
        {/* Contact details */}
        <motion.div
          initial={slideInLeft.initial}
          whileInView={slideInLeft.animate}
          viewport={{ once: true, margin: "-80px" }}
          transition={slideInLeft.transition}
        >
          <h3
            className="text-2xl font-bold text-dark mb-2"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Connect <span className="text-primary">With Us</span>
          </h3>
          <p className="leading-relaxed mb-8" style={{ color: "var(--color-muted)" }}>
            Your privacy is important to us. All information provided will be
            kept confidential and used solely for the purpose of addressing your
            inquiry.
          </p>

          {/* LinkedIn */}
          <div className="flex items-center gap-3 mb-6">
            <svg className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
            </svg>
            <a
              href="http://linkedin.com/company/green-cop"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-dark hover:text-accent transition-colors"
            >
              linkedin.com/company/green-cop
            </a>
          </div>

          {/* Locations */}
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <span className="text-xl mt-0.5">🇸🇬</span>
              <div>
                <p className="font-semibold text-dark text-sm">Singapore</p>
                <p className="text-xs" style={{ color: "var(--color-muted)" }}>Headquarters</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-xl mt-0.5">🇲🇾</span>
              <div>
                <p className="font-semibold text-dark text-sm">Malaysia (Johor)</p>
                <p className="text-xs" style={{ color: "var(--color-muted)" }}>Pre-commercial Production Plant</p>
              </div>
            </div>
          </div>

          {/* Response time note */}
          <div className="mt-8 rounded-xl p-4 bg-bg-alt border border-primary/10">
            <p className="text-xs font-medium text-dark/60">
              <span className="text-primary font-semibold">Typical response time:</span>{" "}
              We aim to respond within 2 business days. For urgent inquiries, please mention it in your subject line.
            </p>
          </div>
        </motion.div>

        {/* Contact form */}
        <motion.div
          initial={slideInRight.initial}
          whileInView={slideInRight.animate}
          viewport={{ once: true, margin: "-80px" }}
          transition={slideInRight.transition}
        >
          {submitted ? (
            <div className="rounded-2xl p-10 bg-bg-alt border border-primary/15 text-center">
              <p className="text-4xl mb-3 text-primary" aria-hidden="true">✓</p>
              <h3
                className="font-bold text-dark text-lg mb-2"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Inquiry Sent!
              </h3>
              <p className="text-sm" style={{ color: "var(--color-muted)" }}>
                Thank you for reaching out. Our team will be in touch shortly.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl p-8 bg-white border border-primary/10 shadow-sm space-y-4"
            >
              {(
                [
                  { name: "name", label: "Name", type: "text", required: true },
                  { name: "email", label: "Email", type: "email", required: true },
                  { name: "phone", label: "Phone (with country code)", type: "tel", required: false },
                  { name: "subject", label: "Subject", type: "text", required: true },
                ] as const
              ).map((f) => (
                <div key={f.name}>
                  <label
                    htmlFor={f.name}
                    className="block text-xs font-semibold uppercase tracking-wide mb-1"
                    style={{ color: "rgba(15,23,42,0.6)" }}
                  >
                    {f.label}
                  </label>
                  <input
                    id={f.name}
                    type={f.type}
                    name={f.name}
                    value={form[f.name]}
                    onChange={handleChange}
                    placeholder={f.label}
                    required={f.required}
                    className="w-full px-4 py-3 rounded-lg border border-dark/10 bg-bg text-dark text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all"
                  />
                </div>
              ))}
              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-semibold uppercase tracking-wide mb-1"
                  style={{ color: "rgba(15,23,42,0.6)" }}
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your interest or project..."
                  rows={4}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-dark/10 bg-bg text-dark text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary/30 transition-all resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 rounded-lg bg-primary text-white font-semibold hover:bg-primary/90 transition-colors text-sm animate-cta-pulse"
              >
                Send Inquiry →
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
