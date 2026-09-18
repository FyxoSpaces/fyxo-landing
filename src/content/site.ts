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
  phone: { label: "+91-9652128153", href: "tel:+919652128153" },
  address:
    "Third Floor, Corporate Park, Capital Pk Rd, Cyber Hills Colony, VIP Hills, Silicon Valley, Madhapur, Hyderabad, Telangana 500081",
  studio: "Hyderabad, Telangana, India",
  product: { label: "connect.fyxo.ai", href: "https://connect.fyxo.ai" },
} as const;

export const contactHref = `mailto:${site.email}`;
