import type { PracticeId } from "./practices";

// Copy for /culture — the core cultural pillars from the Fyxo Spaces Culture Manifesto.

export type Pillar = { title: string; body: string };

export const culture = {
  meta: {
    title: "Culture — Fyxo Spaces",
    description:
      "The core cultural pillars of Fyxo Spaces: innovation, free thinking, purposeful disruption, play, growth, commercial thinking and ownership.",
  },
  kicker: "Culture at Fyxo Spaces",
  title: "Our core cultural pillars.",
  pillars: [
    {
      title: "Innovation Is Our Oxygen",
      body: "We challenge convention and dare to dream. Innovation isn’t a department — it’s in every corner of Fyxo Spaces. Every idea matters, every voice counts. We invent, prototype, and iterate to create what the world hasn’t seen before.",
    },
    {
      title: "Free Thinking, Always",
      body: "Original thought is sacred here. We believe in wild ideas, contrarian thinking, and asking “why not?” more often than “why?”. There’s no right way — just the right-for-us way.",
    },
    {
      title: "Disrupt with Purpose",
      body: "We exist to create change. We question the status quo, tear down inefficiencies, and design experiences that are memorable, impactful, and rooted in meaning.",
    },
    {
      title: "Play Is Work. Work Is Play.",
      body: "When you’re doing what you love, it shouldn’t feel like work. We build a culture of creativity, experimentation, joy, and shared passion. Laughter, learning, and flow are all part of our daily rhythm.",
    },
    {
      title: "We Accommodate, We Grow",
      body: "Our team is made of diverse thinkers, doers, and dreamers. We embrace flexibility, empathy, and individuality. You are free to be your best self — and we grow stronger because of it.",
    },
    {
      title: "Think Commercially",
      body: "We believe creativity should also be strategic. Every bold idea must also create real-world value. We think big but build smart — grounding our vision in scalable, sustainable success.",
    },
    {
      title: "Build with Ownership",
      body: "At Fyxo Spaces, you’re not just contributing — you’re creating history. Own your work. Take initiative. Build fearlessly. We don’t wait for permission — we build the future.",
    },
  ] satisfies Pillar[],
  /** Accent cycle for the pillar nodes, so the list carries all three practice colours. */
  tones: ["design", "build", "connect"] satisfies PracticeId[],
} as const;
