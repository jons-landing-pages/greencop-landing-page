import type { Metadata } from "next";
import "@/app/globals.css";
import ClientNav from "@/components/ClientNav";
import Footer from "@/components/Footer";
import AmbientBg from "@/components/AmbientBg";
import GradientCursor from "@/components/ui/GradientCursor";
import ScrollProgress from "@/components/ScrollProgress";
import PreFooterCTA from "@/components/PreFooterCTA";
import BackToTop from "@/components/BackToTop";

export const metadata: Metadata = {
  title: {
    template: "%s | Green COP",
    default: "Green COP — Biofuels from Biowaste",
  },
  description:
    "Green COP converts plant-based waste into sustainable biofuels for maritime and aviation. ISCC certified, patented process, 30% less NOx emissions.",
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Green COP — Biofuels from Biowaste",
    description:
      "Converting plant-based waste into sustainable biofuels for maritime and aviation. ISCC certified, patented process.",
    siteName: "Green COP",
    locale: "en_SG",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Green COP — Biofuels from Biowaste",
    description:
      "Converting plant-based waste into sustainable biofuels for maritime and aviation.",
    images: ["/og-image.png"],
  },
  metadataBase: new URL("https://greencop.sg"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          // Safe: hardcoded JSON-LD structured data, no user input
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Green COP Pte. Ltd.",
              url: "https://greencop.sg",
              description:
                "Green COP converts plant-based waste into sustainable biofuels for maritime and aviation using patented technology.",
              foundingDate: "2021",
              address: [
                {
                  "@type": "PostalAddress",
                  addressLocality: "Singapore",
                  addressCountry: "SG",
                },
                {
                  "@type": "PostalAddress",
                  addressLocality: "Johor",
                  addressRegion: "Johor",
                  addressCountry: "MY",
                },
              ],
              sameAs: ["https://linkedin.com/company/green-cop"],
              knowsAbout: [
                "Biofuels",
                "Biowaste conversion",
                "Maritime fuel",
                "Aviation fuel",
                "Circular economy",
                "ISCC certification",
              ],
            }),
          }}
        />
        <AmbientBg />
        <GradientCursor />
        <ScrollProgress />
        <div className="relative z-10">
          <ClientNav />
          {children}
          <PreFooterCTA />
          <Footer />
          <BackToTop />
        </div>
      </body>
    </html>
  );
}
