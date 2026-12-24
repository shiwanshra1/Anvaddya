/** Company, product and solutions copy. The brochures in /brochures read the same facts: keep both in step. */

export type ProductSlug = "farms" | "one" | "atithiflow";

export type Product = {
  slug: ProductSlug;
  name: string;
  kind: string;
  /** Title shown in search results. */
  searchTitle: string;
  platform: string;
  headline: string;
  accent: string;
  summary: string;
  audience: string;
  photo: string;
  brochure: string;
  features: { title: string; body: string }[];
};

export const products: Product[] = [
  {
    slug: "farms",
    name: "Anvaddya Farms",
    kind: "Agriculture",
    searchTitle: "Farming App for Indian Farmers in Hindi | Anvaddya Farms",
    platform: "Android app · Hindi and English",
    headline: "From choosing a crop to",
    accent: "selling it",
    summary:
      "A farming app for Indian farmers. Plan the season, care for the crop and be ready for the weather.",
    audience: "Farmers, farmer groups and field teams",
    photo: "/generated/01-farms-hero.webp",
    brochure: "/downloads/anvaddya-farms-brochure.pdf",
    features: [
      { title: "Season planning", body: "Choose what to grow with more information." },
      { title: "Daily care", body: "Know what the crop needs today." },
      { title: "Weather alerts", body: "Prepare before bad weather arrives." },
      { title: "Mandi prices", body: "Check nearby prices before you sell." },
      { title: "Government schemes", body: "Find support that may apply to you." },
      { title: "Services", body: "Ask for labour, machines or expert help." },
    ],
  },
  {
    slug: "one",
    name: "Anvaddya One",
    kind: "Learning platform",
    searchTitle: "Learning Platform for School STEM Programmes | Anvaddya One",
    platform: "Android app and website",
    headline: "One place for the",
    accent: "whole programme",
    summary:
      "The learning platform behind Anvaddya Orbit. It keeps facilitators, schools and parents on the same page.",
    audience: "Schools, facilitators, mentors, students and parents",
    photo: "/generated/06-one-classroom.webp",
    brochure: "/downloads/anvaddya-one-brochure.pdf",
    features: [
      { title: "Classes", body: "Everything a facilitator needs for the session." },
      { title: "Attendance", body: "Taken in class and visible to the school." },
      { title: "Progress", body: "See how each student is growing." },
      { title: "Reports", body: "Clear updates for schools and parents." },
      { title: "Activities", body: "Clubs, visits and events in one place." },
      { title: "Private by role", body: "Each person sees only what they need." },
    ],
  },
  {
    slug: "atithiflow",
    name: "AtithiFlow",
    kind: "Hospitality CRM",
    searchTitle: "Banquet Hall and Marriage Hall CRM | AtithiFlow by Anvaddya",
    platform: "Android app · Hindi and English",
    headline: "Every enquiry, event and",
    accent: "plate in order",
    summary:
      "A CRM for banquet halls, marriage halls, cafes and hotels. It keeps enquiries, bookings, the kitchen and staff in one app.",
    audience: "Banquet halls, marriage halls, cafes and hotels",
    photo: "/generated/07-atithiflow-hero.webp",
    brochure: "/downloads/atithiflow-brochure.pdf",
    features: [
      { title: "Enquiries", body: "Every lead in one list." },
      { title: "Bookings", body: "One calendar for all your halls." },
      { title: "Quotes and payments", body: "GST quotes and UPI payments." },
      { title: "Kitchen", body: "Guest numbers and menus, ready on time." },
      { title: "Stock", body: "Know what to buy for the events ahead." },
      { title: "Staff and reports", body: "Shifts, tasks and results for the owner." },
    ],
  },
];

export const principles = [
  { title: "No fake promises", body: "We say what something does today and what is still being built." },
  { title: "Evidence over claims", body: "Student portfolios, working software and records you can check." },
  { title: "Built for India", body: "Local languages, everyday phones, weak networks and Indian tax and payment habits." },
  { title: "Privacy by design", body: "We collect what a task needs and ask before using it for anything else." },
];

export const technologyPartner = { name: "AIRDIT" } as const;

export type Download = { title: string; audience: string; summary: string; file: string; pages: number; featured?: boolean };

export const downloads: Download[] = [
  { title: "The Anvaddya Catalogue", audience: "Everyone", summary: "Orbit, our three products and our solutions in one document.", file: "/downloads/anvaddya-catalogue.pdf", pages: 9, featured: true },
  { title: "Anvaddya Orbit", audience: "Principals and school directors", summary: "What Orbit is, who it helps and how to begin.", file: "/downloads/anvaddya-orbit-brochure.pdf", pages: 2 },
  { title: "Anvaddya Solutions", audience: "Businesses and institutions", summary: "What we build, the six industries we serve and how a project runs.", file: "/downloads/anvaddya-solutions-brochure.pdf", pages: 2 },
  { title: "Anvaddya Farms", audience: "Farmers, groups and field teams", summary: "Plan the season, care for the crop and prepare for weather.", file: "/downloads/anvaddya-farms-brochure.pdf", pages: 1 },
  { title: "Anvaddya One", audience: "Schools and facilitators", summary: "Classes, attendance and reports in one platform.", file: "/downloads/anvaddya-one-brochure.pdf", pages: 1 },
  { title: "AtithiFlow", audience: "Banquets, cafes and hotels", summary: "Enquiries, bookings, kitchen and staff in one app.", file: "/downloads/atithiflow-brochure.pdf", pages: 1 },
];
