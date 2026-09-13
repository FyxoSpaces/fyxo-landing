import Image from "next/image";
import { site } from "@/content/site";
import { Lockup } from "@/components/brand/lockup";
import { SparkField } from "@/components/brand/spark-field";
import phone from "@/assets/phone.webp";

export function HomeHero() {
  return (
    <header className="hero">
      <SparkField />
      <div className="hero-copy">
        <h1>
          <Lockup className="hero-lockup" />
        </h1>
        <p className="lede">{site.lede}</p>
        <p className="stamp">
          {site.legalName}
          <br />
          {site.intro}
        </p>
      </div>
      <Image
        className="hero-art"
        src={phone}
        alt="A phone showing a WhatsApp conversation, rendered in glass."
        sizes="(min-width: 660px) 330px, 220px"
        loading="eager"
        fetchPriority="high"
      />
    </header>
  );
}
