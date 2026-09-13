import { contactHref, site } from "./site";

export type PracticeId = "design" | "build" | "connect";

type Item = { title: string; body: string };

export type Practice = {
  id: PracticeId;
  name: string;
  navLabel: string;
  href: string;
  /** One-liner used on the home page cards and the cross-links. */
  summary: string;
  meta: { title: string; description: string };
  hero: { title: string; body: string };
  /** First section; its label and item titles also feed the home page card. */
  offer: { label: string; title: string; intro: string; items: Item[] };
  /** Numbered second section. */
  process: { label: string; title: string; items: Item[] };
  cta: {
    title: string;
    body: string;
    action: { label: string; href: string };
  };
};

export const design: Practice = {
  id: "design",
  name: "Fyxo Design",
  navLabel: "Design",
  href: "/design",
  summary: "Brand, interface, and the film and audio that carry them to market.",
  meta: {
    title: "Fyxo Design — Brand, interface, and content",
    description:
      "Fyxo Design: brand and identity systems, UI and UX design, video and podcast production, content and media.",
  },
  hero: {
    title: "Work that looks considered, and behaves that way too.",
    body: "We build the brand, design the interface people actually use, and produce the film, audio and content that carry both to market. One team, so the identity holds together from the logo to the last frame.",
  },
  offer: {
    label: "What we do",
    title: "Four practices that ship as one.",
    intro:
      "Most studios hand brand to one team and product to another, then leave you to reconcile them. We do not.",
    items: [
      {
        title: "Brand and identity systems",
        body: "Naming, mark, palette, typography, and the guidelines that keep it coherent as the team and the surface area grow.",
      },
      {
        title: "UI and UX design",
        body: "Research, flows, wireframes and production-ready interface design for web and mobile, handed over as components engineers can build from.",
      },
      {
        title: "Video and podcast production",
        body: "Scripting, shooting, editing and post for launch films, product explainers and ongoing series, produced in-house.",
      },
      {
        title: "Content and media",
        body: "Photography, motion graphics and the social cutdowns that come out of a single shoot rather than four separate ones.",
      },
    ],
  },
  process: {
    label: "How it runs",
    title: "Four stages, no surprises at the end.",
    items: [
      {
        title: "Understand",
        body: "We learn the business, the customer and the constraints before anyone opens a design tool.",
      },
      {
        title: "Explore",
        body: "Several distinct directions, shown early and honestly, so you are choosing rather than approving.",
      },
      {
        title: "Refine",
        body: "One direction taken to production quality, pressure-tested against real content and real edge cases.",
      },
      {
        title: "Hand off",
        body: "Files, components and guidelines your team can actually use, plus the session to walk through them.",
      },
    ],
  },
  cta: {
    title: "Have something that needs designing?",
    body: "Tell us what you are working on and we will tell you honestly whether we are the right studio for it.",
    action: { label: "Start a conversation", href: contactHref },
  },
};

export const build: Practice = {
  id: "build",
  name: "Fyxo Build",
  navLabel: "Build",
  href: "/build",
  summary:
    "Products engineered from first prototype through to production at scale.",
  meta: {
    title: "Fyxo Build — Product engineering, AI, mobile and web",
    description:
      "Fyxo Build: AI integration and agents, mobile applications, web platforms, AR and VR, cloud and DevOps.",
  },
  hero: {
    title: "Prototypes that survive contact with production.",
    body: "We engineer software end to end, from the first working prototype to the infrastructure it runs on at scale. AI, mobile, web, immersive, and the cloud underneath all of it.",
  },
  offer: {
    label: "What we do",
    title: "Five capabilities, one engineering team.",
    intro:
      "Handing a project between specialist vendors is where most of the cost and most of the bugs come from.",
    items: [
      {
        title: "AI integration and agents",
        body: "Retrieval, agents and model integration built into your existing product, with evaluation and guardrails rather than a demo that impresses once.",
      },
      {
        title: "Mobile applications",
        body: "Native and cross-platform apps for iOS and Android, built for the store review process and the update cycle that follows it.",
      },
      {
        title: "Web platforms",
        body: "Dashboards, portals and customer-facing platforms, engineered for the traffic you expect and the traffic you are hoping for.",
      },
      {
        title: "AR and VR",
        body: "Immersive product, training and retail experiences for headset and handheld, built where the medium genuinely earns its place.",
      },
      {
        title: "Cloud and DevOps",
        body: "Infrastructure, pipelines and observability, so shipping on a Friday stops being a decision anyone has to weigh up.",
      },
    ],
  },
  process: {
    label: "How it runs",
    title: "Ship early, then keep shipping.",
    items: [
      {
        title: "Scope",
        body: "We size the problem, agree what the first release genuinely needs, and name what it does not.",
      },
      {
        title: "Prototype",
        body: "A working build in front of real users early, while changing direction is still cheap.",
      },
      {
        title: "Build",
        body: "Production engineering in short cycles, with the test and deployment pipeline in place from the start.",
      },
      {
        title: "Ship and support",
        body: "Launch, monitor, and iterate. We stay on after release, because that is when the real requirements arrive.",
      },
    ],
  },
  cta: {
    title: "Got a product to build?",
    body: "Bring us a spec, a prototype, or a problem you have not solved yet. We are comfortable with all three.",
    action: { label: "Start a conversation", href: contactHref },
  },
};

export const connect: Practice = {
  id: "connect",
  name: "Fyxo Connect",
  navLabel: "Connect",
  href: "/connect",
  summary: "Our own platform for businesses selling on WhatsApp and Instagram.",
  meta: {
    title: "Fyxo Connect — Sell on WhatsApp and Instagram",
    description:
      "Fyxo Connect: shared team inbox, automation flows, broadcast campaigns, AI agent and in-chat catalog for WhatsApp and Instagram.",
  },
  hero: {
    title: "Your customers are already in the chat. Sell there.",
    body: "Fyxo Connect is our own platform for businesses that do their trade over WhatsApp and Instagram. One shared inbox, automation that handles the repetitive half, and a catalog customers can order from without leaving the thread.",
  },
  offer: {
    label: "Inside the platform",
    title: "Everything the conversation needs.",
    intro:
      "Built for teams handling more messages than one person can reasonably read.",
    items: [
      {
        title: "Shared team inbox",
        body: "Every WhatsApp and Instagram conversation in one place, assigned to real people, with the history attached so nobody asks twice.",
      },
      {
        title: "Automation and keyword flows",
        body: "Route, tag and answer the repetitive messages automatically, and hand the rest to a human the moment it stops being routine.",
      },
      {
        title: "Broadcast campaigns",
        body: "Segmented sends to opted-in customers, with delivery and reply tracking, rather than a spreadsheet and a lot of copy and paste.",
      },
      {
        title: "AI agent in the customer’s language",
        body: "An agent that answers in the language the customer opened with, and escalates cleanly when it is out of its depth.",
      },
      {
        title: "Catalog and orders in chat",
        body: "Products, prices and checkout inside the conversation, so the sale closes where the interest started.",
      },
    ],
  },
  process: {
    label: "Who it is for",
    title: "Businesses where the sale happens in a conversation.",
    items: [
      {
        title: "Retail and D2C",
        body: "Catalog, order and re-order flows for brands selling direct.",
      },
      {
        title: "Clinics and services",
        body: "Appointments, reminders and follow-ups without a phone tree.",
      },
      {
        title: "Education",
        body: "Admissions enquiries and cohort communication at intake volume.",
      },
      {
        title: "Field sales",
        body: "A shared inbox for teams whose customers only ever message.",
      },
    ],
  },
  cta: {
    title: "See Connect on your own numbers.",
    body: "The platform is live. Start with your existing WhatsApp Business number and keep your history.",
    action: { label: `Open ${site.product.label}`, href: site.product.href },
  },
};

export const practices = [design, build, connect];
