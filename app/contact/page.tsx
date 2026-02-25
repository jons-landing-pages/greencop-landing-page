"use client";
import PageHero from "@/components/PageHero";
import ContactSection from "@/components/contact/ContactSection";
import FAQSection from "@/components/contact/FAQSection";

export default function ContactPage() {
  return (
    <main>
      <PageHero
        title="Contact"
        subtitle="We welcome enquiries and collaborations"
        image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&q=80"
      />
      <ContactSection />
      <FAQSection />
    </main>
  );
}
