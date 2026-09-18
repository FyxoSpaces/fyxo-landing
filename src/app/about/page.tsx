import type { Metadata } from "next";
import { about } from "@/content/about";
import { SiteFrame } from "@/components/layout/site-frame";
import { SparkField } from "@/components/brand/spark-field";
import { AboutHero, Manifesto, Narrative, Philosophy } from "@/components/about/about-sections";
import { TeamSection } from "@/components/about/team-section";

export const metadata: Metadata = {
  title: about.meta.title,
  description: about.meta.description,
};

export default function AboutPage() {
  return (
    <SiteFrame accent="home" hero={<AboutHero />} ambient={<SparkField />}>
      <main>
        <Narrative />
        <Philosophy />
        <TeamSection />
        <Manifesto />
      </main>
    </SiteFrame>
  );
}
