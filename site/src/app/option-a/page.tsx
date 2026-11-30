import React from "react";
import Link from "next/link";
import { FeaturedStoryHeroA } from "@/components/FeaturedStoryHeroA";
import { MoreWorkSection } from "@/components/MoreWorkSection";
import { ProofStrip } from "@/components/ProofStrip";
import { ResponsibilitySection } from "@/components/ResponsibilitySection";

export const metadata = {
  title: "Jefferson Rodas – Archived Layout Option A (Featured Story)",
  description: "Archived comparison layout (Featured story) for portfolio of Jefferson Rodas",
};

export default function HomeA() {
  return (
    <div className="flex flex-col w-full min-w-0">
      <aside
        aria-label="Archived layout option"
        className="bg-[#EEF4FF] border-b border-[#D5DEEC] text-[#0B1F3A] text-sm py-2.5 px-4"
      >
        <div className="max-w-[1200px] mx-auto flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[12px] tracking-wide uppercase text-[#4A5A70]">
            Archived layout option: Layout B (&quot;Two areas&quot;) was chosen for the main portfolio.
          </span>
          <Link
            href="/"
            className="font-semibold text-accent hover:text-[#0B1F3A] underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            Go to main home page →
          </Link>
        </div>
      </aside>
      <FeaturedStoryHeroA />
      <MoreWorkSection />
      <ProofStrip />
      <ResponsibilitySection />
    </div>
  );
}
