import { SiteFrame } from "@/components/layout/site-frame";
import { HomeHero } from "@/components/home/home-hero";
import { PracticeOrbit } from "@/components/home/practice-orbit";
import { IntroSplash } from "@/components/home/intro-splash";
import { SparkField } from "@/components/brand/spark-field";

export default function Home() {
  return (
    <>
      <IntroSplash />
      <SiteFrame accent="home" hero={<HomeHero />} ambient={<SparkField />}>
        <main>
          <PracticeOrbit />
        </main>
      </SiteFrame>
    </>
  );
}
