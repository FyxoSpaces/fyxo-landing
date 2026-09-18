import type { Metadata } from "next";
import { work } from "@/content/work";
import { SiteFrame } from "@/components/layout/site-frame";
import { SparkField } from "@/components/brand/spark-field";
import { WorkGrid, WorkHero } from "@/components/work/work-sections";

export const metadata: Metadata = {
  title: work.meta.title,
  description: work.meta.description,
};

export default function ProductsPage() {
  return (
    <SiteFrame accent="home" hero={<WorkHero />} ambient={<SparkField />}>
      <main>
        <WorkGrid />
      </main>
    </SiteFrame>
  );
}
