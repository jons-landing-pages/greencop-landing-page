import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Green COP's patented pretreatment and aerobic fermentation technology for sustainable biofuel production from plant-based waste.",
};

export default function SolutionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
