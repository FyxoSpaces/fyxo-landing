import type { PracticeId } from "./practices";

// Copy for /about — Fyxo's operating philosophy: Design. Build. Connect.

export type Chapter = {
  id: PracticeId;
  statement: string;
  body?: string;
  focus: string[];
  /** The transformation this practice is responsible for. */
  from: string;
  to: string;
};

export const about = {
  meta: {
    title: "About — Fyxo Spaces",
    description:
      "Fyxo Spaces is a technology company that designs, builds and connects digital products. Design. Build. Connect.",
  },
  kicker: "About Fyxo Spaces",
  body: "Fyxo Spaces partners with ambitious businesses to transform ideas into digital products. From product strategy and design to engineering and launch, we build technology that solves real problems.",
  philosophyLabel: "Our operating philosophy",
  /** The four states an idea moves through; each practice owns one step. */
  flow: ["Idea", "Clarity", "Product", "Impact"],
  chapters: [
    {
      id: "design",
      statement: "We understand problems.",
      body: "We research users, define product strategy, create user experiences and design interfaces.",
      focus: ["User research", "Product strategy", "User experience", "Interface design"],
      from: "Idea",
      to: "Clarity",
    },
    {
      id: "build",
      statement: "We turn ideas into working products.",
      focus: [
        "Web platforms",
        "Mobile applications",
        "Backend systems",
        "AI products",
        "Enterprise technology",
      ],
      from: "Clarity",
      to: "Product",
    },
    {
      id: "connect",
      statement: "We connect products with users, businesses, systems and markets.",
      focus: ["Integrations", "Platforms", "Communities", "Workflows", "Technology ecosystems"],
      from: "Product",
      to: "Impact",
    },
  ] satisfies Chapter[],
  manifesto: [
    { id: "design", verb: "Design", object: "ideas." },
    { id: "build", verb: "Build", object: "technology." },
    { id: "connect", verb: "Connect", object: "possibilities." },
  ] satisfies { id: PracticeId; verb: string; object: string }[],
} as const;
