import type { IconName } from "@/components/Icon";

export type PageKey =
  | "orbit"
  | "solutions"
  | "products"
  | "farms"
  | "one"
  | "atithiflow"
  | "resources"
  | "about"
  | "forSchools"
  | "guide"
  | "faq"
  | "contact"
  | "privacy"
  | "terms";

export type PageInfo = { title: string; href: string; summary: string; icon: IconName };

/** Single registry of public pages — drives home cards, related links, the 404 page, and sitemap.xml. */
export const pages: Record<PageKey, PageInfo> = {
  orbit: { title: "Anvaddya Orbit", href: "/orbit", summary: "Our applied STEM and innovation programme for schools.", icon: "compass" },
  solutions: { title: "Solutions", href: "/solutions", summary: "AI, automation, data, IoT and cloud for six industries.", icon: "logic" },
  products: { title: "Products", href: "/products", summary: "Software we build for farms, schools and hospitality.", icon: "cube" },
  farms: { title: "Anvaddya Farms", href: "/products/farms", summary: "Farm planning and daily care for Indian farmers.", icon: "leaf" },
  one: { title: "Anvaddya One", href: "/products/one", summary: "The learning platform behind Orbit.", icon: "board" },
  atithiflow: { title: "AtithiFlow", href: "/products/atithiflow", summary: "CRM for banquets, cafes and hotels.", icon: "calendar" },
  resources: { title: "Brochures", href: "/resources", summary: "Brochures and the full catalogue to download.", icon: "folder" },
  about: { title: "About Anvaddya", href: "/about", summary: "Who we are and how we work.", icon: "people" },
  forSchools: {
    title: "For Schools",
    href: "/orbit/for-schools",
    summary: "How Orbit fits around your school.",
    icon: "cap",
  },
  guide: {
    title: "Choosing a STEM Partner",
    href: "/orbit/choosing-a-stem-partner",
    summary: "What to ask before you pick a STEM, robotics and AI provider.",
    icon: "logic",
  },
  faq: {
    title: "FAQ",
    href: "/orbit/faq",
    summary: "Straight answers to common questions from schools and parents.",
    icon: "bulb",
  },
  contact: {
    title: "Contact",
    href: "/contact",
    summary: "Schools, businesses, demos and mentors: start here.",
    icon: "mail",
  },
  privacy: {
    title: "Privacy Policy",
    href: "/privacy",
    summary: "How enquiry information is collected and used.",
    icon: "shield",
  },
  terms: {
    title: "Terms of Use",
    href: "/terms",
    summary: "Terms for using this website.",
    icon: "scale",
  },
};

/** "Keep exploring" links shown near the end of each page. */
export const related: Partial<Record<PageKey, PageKey[]>> = {
  faq: ["orbit", "forSchools", "guide"],
  guide: ["orbit", "forSchools", "faq"],
};
