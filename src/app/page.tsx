import { practices } from "@/content/practices";
import { SiteFrame } from "@/components/layout/site-frame";
import { HomeHero } from "@/components/home/home-hero";
import { PracticeCard } from "@/components/home/practice-card";
import { IntroSplash } from "@/components/home/intro-splash";

export default function Home() {
  return (
    <>
      <IntroSplash />
      <SiteFrame accent="home" hero={<HomeHero />}>
        <main className="verticals">
          {practices.map((p) => (
            <PracticeCard key={p.id} practice={p} />
          ))}
        </main>
      </SiteFrame>
    </>
  );
}
