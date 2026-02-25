import type { Metadata } from "next";
import "@/app/globals.css";
import ClientNav from "@/components/ClientNav";
import Footer from "@/components/Footer";
import AmbientBg from "@/components/AmbientBg";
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
  openGraph: {
    title: "Green COP — Biofuels from Biowaste",
    description:
      "Converting plant-based waste into sustainable biofuels for maritime and aviation. ISCC certified, patented process.",
    siteName: "Green COP",
    locale: "en_SG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Green COP — Biofuels from Biowaste",
    description:
      "Converting plant-based waste into sustainable biofuels for maritime and aviation.",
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
        <AmbientBg />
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
