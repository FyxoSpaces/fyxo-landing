// Company-wide details shared by every page.

export const site = {
  name: "Fyxo",
  legalName: "Fyxo Spaces Private Limited",
  title: "Fyxo — Design, Build, Connect",
  description:
    "Fyxo Spaces Private Limited, Hyderabad. Three practices: Fyxo Design, Fyxo Build and Fyxo Connect.",
  lede: "We design it, build it, and keep it talking to your customers.",
  intro:
    "A technology and design studio in Hyderabad, India, working across three practices.",
  email: "ceo@fyxo.ai",
  studio: "Hyderabad, Telangana, India",
  product: { label: "connect.fyxo.ai", href: "https://connect.fyxo.ai" },
} as const;

export const contactHref = `mailto:${site.email}`;
