// Company-wide details shared by every page.

export const site = {
  name: "Fyxo",
  legalName: "Fyxo Spaces Private Limited",
  title: "Fyxo — Design, Build, Connect",
  description:
    "Fyxo Spaces Private Limited, Hyderabad. Three practices: Fyxo Design, Fyxo Build and Fyxo Connect.",
  lede: "Fyxo is a technology company that designs, builds and connects digital products.",
  intro:
    "Fyxo partners with ambitious businesses to transform ideas into digital products. From product strategy and design to engineering and launch, we build technology that solves real problems.",
  email: "ceo@fyxo.ai",
  studio: "Hyderabad, Telangana, India",
  product: { label: "connect.fyxo.ai", href: "https://connect.fyxo.ai" },
} as const;

export const contactHref = `mailto:${site.email}`;
