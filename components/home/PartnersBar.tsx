"use client";

const partners = [
  { name: "ISCC", category: "Certified" },
  { name: "CNA", category: "Featured" },
  { name: "S&P Global", category: "Featured" },
  { name: "Xinhua Daily", category: "Featured" },
  { name: "NUS", category: "Partner" },
  { name: "University of Malaya", category: "Partner" },
  { name: "IOI Group", category: "Partner" },
  { name: "NUS-Grip", category: "Participated" },
  { name: "PIER71 & MPA", category: "Participated" },
  { name: "Shell StartupEngine", category: "Participated" },
  { name: "NUS Enterprise", category: "Supported" },
];

export default function PartnersBar() {
  return (
    <section className="py-10 bg-bg-alt border-y border-primary/10 overflow-hidden">
      <p
        className="text-center text-xs uppercase tracking-widest mb-6 font-medium"
        style={{ color: "var(--color-muted)" }}
      >
        Certified &amp; Recognised By
      </p>
      <div className="flex animate-marquee whitespace-nowrap" aria-hidden="true">
        {[...partners, ...partners].map((p, i) => (
          <div
            key={i}
            className="inline-flex items-center justify-center mx-8 shrink-0"
          >
            <span className="px-4 py-2 rounded-lg bg-white border border-primary/10 text-sm font-semibold text-dark/60 hover:text-primary hover:border-primary/30 transition-all whitespace-nowrap">
              {p.name}
            </span>
          </div>
        ))}
      </div>
      <ul className="sr-only">
        {partners.map((p) => (
          <li key={p.name}>
            {p.name} ({p.category})
          </li>
        ))}
      </ul>
    </section>
  );
}
