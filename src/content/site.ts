export const site = {
  programme: "Anvaddya Orbit",
  company: "Anvaddya",
  tagline: "AI, technology and education, built to be used.",
  description:
    "Anvaddya is an AI and technology solutions company. We run Anvaddya Orbit, a STEM, robotics and AI programme for schools, and build software for farms and hospitality.",
  programmeDescription:
    "Anvaddya Orbit helps schools bring applied STEM, robotics, IoT, AI, research, and real-world problem-solving into a connected student learning journey.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.anvaddya.com").replace(/\/$/, ""),
  contact: {
    email: "contact@anvaddya.com",
    headquarters: "Greater Noida, Uttar Pradesh",
  },
} as const;

const orbitOneLogin = "https://orbit-one.anvaddya-api.workers.dev/sign-in";

export const cta = {
  /** School enquiries: used across the Orbit pages. */
  primary: { label: "Discuss a School Partnership", href: "/contact?type=school" },
  /** Company-wide: used in the navigation bar and on company pages. */
  company: { label: "Talk to Us", href: "/contact" },
  business: { label: "Discuss a Project", href: "/contact?type=business" },
  mentor: { label: "Become a Mentor", href: "/contact?type=mentor" },
  programme: { label: "Explore Orbit", href: "/orbit" },
  schools: { label: "Orbit for Schools", href: "/orbit/for-schools" },
  /** The Orbit One web app. Change this if the app moves to its own domain, e.g. one.anvaddya.com. */
  login: { label: "Log in to Orbit One", href: orbitOneLogin },
} as const;

export const orbitBrochure = "/downloads/anvaddya-orbit-brochure.pdf";

export type NavLink = { label: string; href: string; description?: string };
export type NavItem = NavLink & { children?: NavLink[] };

/** The one list behind the navigation bar, both menus and search. */
export const navigation: NavItem[] = [
  {
    label: "Education",
    href: "/orbit",
    children: [
      { label: "Anvaddya Orbit", href: "/orbit", description: "Our applied STEM programme for schools" },
      { label: "For Schools", href: "/orbit/for-schools", description: "How Orbit fits around your school" },
      { label: "Choosing a STEM Partner", href: "/orbit/choosing-a-stem-partner", description: "A guide for principals and school directors" },
      { label: "FAQ", href: "/orbit/faq", description: "Common questions from schools and parents" },
      { label: "Log in to Orbit One", href: orbitOneLogin, description: "For schools, parents and students already with us" },
    ],
  },
  { label: "Solutions", href: "/solutions", description: "AI, automation, data, IoT and cloud for six industries" },
  {
    label: "Products",
    href: "/products",
    children: [
      { label: "All Products", href: "/products", description: "Everything we build, in one place" },
      { label: "Anvaddya Farms", href: "/products/farms", description: "Farm planning and daily care for Indian farmers" },
      { label: "Anvaddya One", href: "/products/one", description: "The learning platform behind Orbit" },
      { label: "AtithiFlow", href: "/products/atithiflow", description: "CRM for banquets, cafes and hotels" },
    ],
  },
  { label: "Resources", href: "/resources", description: "Brochures and the full catalogue to download" },
  { label: "About", href: "/about", description: "Who we are and how we work" },
];

export const footerColumns: { title: string; links: NavLink[] }[] = [
  {
    title: "Education",
    links: [
      { label: "Anvaddya Orbit", href: "/orbit" },
      { label: "For Schools", href: "/orbit/for-schools" },
      { label: "Choosing a STEM Partner", href: "/orbit/choosing-a-stem-partner" },
      { label: "FAQ", href: "/orbit/faq" },
    ],
  },
  {
    title: "Technology",
    links: [
      { label: "Solutions", href: "/solutions" },
      { label: "Anvaddya Farms", href: "/products/farms" },
      { label: "Anvaddya One", href: "/products/one" },
      { label: "AtithiFlow", href: "/products/atithiflow" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Brochures", href: "/resources" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Cookie Policy", href: "/privacy#cookies" },
      { label: "Terms of Use", href: "/terms" },
    ],
  },
];
