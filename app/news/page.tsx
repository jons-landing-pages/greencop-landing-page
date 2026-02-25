"use client";
import PageHero from "@/components/PageHero";
import NewsGrid from "@/components/news/NewsGrid";

export default function NewsPage() {
  return (
    <main>
      <PageHero
        title="News & Media"
        subtitle="Latest updates from Green COP"
      />
      <NewsGrid />
    </main>
  );
}
