import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "News & Media",
  description: "Latest updates, press coverage, and milestones from Green COP.",
};

export default function NewsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
