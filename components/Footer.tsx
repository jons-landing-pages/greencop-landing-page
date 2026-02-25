import Link from "next/link";

const PAGE_LINKS = [
  { label: "Solutions", href: "/solutions" },
  { label: "Team", href: "/team" },
  { label: "News", href: "/news" },
  { label: "Career", href: "/career" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-dark text-white/60">
      <div className="mx-auto max-w-7xl px-6 py-16">
        {/* 3-column grid */}
        <div className="grid gap-12 md:grid-cols-3">
          {/* Col 1 — Brand */}
          <div>
            <span className="font-display text-xl font-bold text-white">
              Green COP
            </span>
            <p className="mt-4 max-w-xs text-sm leading-relaxed">
              Converting plant-based waste into sustainable biofuels for
              maritime and aviation.
            </p>
          </div>

          {/* Col 2 — Page links */}
          <div>
            <h4 className="text-sm font-semibold text-white">Pages</h4>
            <ul className="mt-4 flex flex-col gap-3">
              {PAGE_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors duration-200 hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Contact */}
          <div>
            <h4 className="text-sm font-semibold text-white">Contact</h4>
            <ul className="mt-4 flex flex-col gap-3">
              <li>
                <a
                  href="http://linkedin.com/company/green-cop"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm transition-colors duration-200 hover:text-primary"
                >
                  {/* LinkedIn icon */}
                  <svg
                    className="h-4 w-4"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  LinkedIn
                </a>
              </li>
              <li className="mt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white transition-transform duration-200 hover:scale-105"
                >
                  Get in Touch&nbsp;&rarr;
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Green COP Pte. Ltd. All rights reserved.</p>
          <p className="text-white/40">Biofuels from Biowaste</p>
        </div>
      </div>
    </footer>
  );
}
