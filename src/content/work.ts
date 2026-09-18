import type { PracticeId } from "./practices";

// Copy for /products — selected platforms Fyxo has designed and engineered.

export type Filter = { id: string; label: string };

/** Cover photos in src/assets/work (mapped to imports in work-sections.tsx). */
export type WorkImage = /* "wall" | */ "skin" | "restart" | "clara" | "steth" | "hello" | "connect";

export type Product = {
  name: string;
  /** Shown above the name, e.g. "AI · Healthcare". */
  category: string;
  /** Filter ids this product appears under. */
  tags: string[];
  body: string;
  /** Colour of its cover border and hover glow. */
  tone: PracticeId;
  image: { key: WorkImage; alt: string };
  /** Spans the full grid row (only while no filter is applied). */
  featured?: boolean;
  /** "View product" link: a site path, or a full URL (opens in a new tab). */
  href?: string;
  /** Show the "View product" label without a link yet (placeholder until a URL exists). */
  ctaPlaceholder?: boolean;
};

export const work = {
  meta: {
    title: "Our work — Fyxo Spaces",
    description:
      "Products that ship and scale: platforms Fyxo has designed and engineered across AI, immersive tech, healthcare and consumer products.",
  },
  kicker: "Our work",
  title: "Products that ship and scale.",
  body: "A selection of platforms we have designed and engineered across AI, immersive tech, healthcare and consumer products.",
  filters: [
    { id: "all", label: "All" },
    { id: "ai", label: "AI" },
    { id: "web", label: "Web" },
    // Hidden with Fyxo Visualiser; restore both together.
    // { id: "arvr", label: "AR/VR" },
    { id: "healthcare", label: "Healthcare" },
    { id: "saas", label: "SaaS" },
  ] satisfies Filter[],
  products: [
    // Fyxo Visualiser is hidden: the project was never completed.
    // {
    //   name: "Fyxo Visualiser",
    //   category: "AR/VR · Retail",
    //   tags: ["arvr"],
    //   body: "Real-time wall measurement and tile augmentation, combining a React web app with Unity so customers can preview finishes on their own walls.",
    //   tone: "design",
    //   image: {
    //     key: "wall",
    //     alt: "A person holding a tablet up to a living-room wall, previewing a marble finish across it in augmented reality.",
    //   },
    // },
    {
      name: "Fyxo Skin Analysis",
      category: "AI · Skin care",
      tags: ["ai"],
      // Placeholder: no description was supplied for this product yet.
      body: "AI-powered skin analysis for skin care.",
      tone: "connect",
      image: {
        key: "skin",
        alt: "A woman facing a phone camera while an overlay maps her face and shows close-ups of her skin.",
      },
      href: "https://www.fromnegative.com/",
    },
    {
      name: "Restart Matrimony",
      category: "AI · Consumer",
      tags: ["ai"],
      body: "AI-powered matrimony platform designed for divorced individuals seeking meaningful relationships, with intelligent matching.",
      tone: "design",
      image: {
        key: "restart",
        alt: "Three phones showing the app: a match profile, matchmaking in progress and preference settings.",
      },
      ctaPlaceholder: true, // no URL yet
    },
    {
      name: "ClaraHealtonation",
      category: "Web · Healthcare",
      tags: ["web", "healthcare"],
      body: "Student health management system with role-based access control and real-time monitoring for institutions.",
      tone: "build",
      image: {
        key: "clara",
        alt: "A school nurse checking a student’s health record on a tablet in a classroom.",
      },
      href: "https://clarahealtonation.in/",
    },
    {
      name: "StethJobs",
      category: "Web · Healthcare",
      tags: ["web", "healthcare"],
      body: "Smart medical job platform helping doctors discover verified opportunities matched to their specialisation.",
      tone: "build",
      image: {
        key: "steth",
        alt: "A doctor in a hospital corridor browsing job openings on her phone.",
      },
      href: "https://stethjobs.com/",
    },
    {
      name: "Hello Doctor",
      category: "AI · Healthcare",
      tags: ["ai", "healthcare"],
      body: "AI-enhanced second-opinion platform with a three-app ecosystem and specialist consultations.",
      tone: "connect",
      image: {
        key: "hello",
        alt: "A man on a video consultation with a doctor, with his medical reports shown around the call.",
      },
      ctaPlaceholder: true, // no URL yet
    },
    {
      name: "Fyxo Connect",
      category: "Product · SaaS",
      tags: ["saas"],
      body: "Our own marketing OS for WhatsApp and Instagram — shared inbox, automation, broadcasts and an AI agent on Meta’s official APIs.",
      tone: "connect",
      image: {
        key: "connect",
        alt: "A phone showing a shared inbox, linked to customer conversations, channels and an AI hub.",
      },
      href: "/connect/",
    },
  ] satisfies Product[],
} as const;
