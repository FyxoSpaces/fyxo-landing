import type { Metadata } from "next";
import { culture } from "@/content/culture";
import { SiteFrame } from "@/components/layout/site-frame";
import { SparkField } from "@/components/brand/spark-field";
import { CultureHero, Pillars } from "@/components/culture/culture-sections";

export const metadata: Metadata = {
  title: culture.meta.title,
  description: culture.meta.description,
};

export default function CulturePage() {
  return (
    <SiteFrame accent="home" hero={<CultureHero />} ambient={<SparkField />}>
      <main>
        <Pillars />
      </main>
    </SiteFrame>
  );
}
