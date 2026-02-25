"use client";
import PageHero from "@/components/PageHero";
import NewsGrid from "@/components/news/NewsGrid";

export default function NewsPage() {
  return (
    <main>
      <PageHero
        title="News & Media"
        subtitle="Latest updates from Green COP"
        image="https://images.unsplash.com/photo-1504711434969-e33886168d5c?w=1600&q=80"
      />
      <NewsGrid />
    </main>
  );
}
