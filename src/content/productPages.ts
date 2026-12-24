import type { ProductSlug } from "./company";

/** Full product pages. Say what each app does for people, never how it works inside. */

type Screen = { src: string; alt: string; width: number; height: number };
export type ProductPageContent = {
  /** Colours taken from the app itself. `deep` carries white text; `accent` is used on light backgrounds. */
  theme: { deep: string; accent: string; soft: string; glow: string };
  facts: { value: string; label: string }[];
  heroScreens: Screen[];
  /** Photo ids from the image studio (C:\dev\anvaddya-images). A photo appears once its file is in public/generated. */
  heroPhoto: { id: string; alt: string };
  photos: { id: string; alt: string }[];
  groups: { title: string; body: string; items: string[]; screen?: Screen }[];
  gallery: Screen[];
  note?: string;
  app?: { file: string; version: string; size: string; android: string; sha256: string; login: string; permissions: string };
};

const farm = (name: string, alt: string, height = 1128): Screen => ({ src: `/apps/farms/${name}.webp`, alt, width: 540, height });
const one = (name: string, alt: string): Screen => ({ src: `/apps/one/${name}.webp`, alt, width: 360, height: 800 });

export const productPages: Record<ProductSlug, ProductPageContent> = {
  farms: {
    theme: { deep: "#123F2A", accent: "#1A6B43", soft: "#E6F3EA", glow: "#FFE08A" },
    facts: [
      { value: "English, Hindi, Marathi", label: "Six more Indian languages are being checked" },
      { value: "Speaker on every page", label: "The app reads the page aloud" },
      { value: "Weak signal", label: "Pages already opened still show" },
      { value: "Light and dark", label: "With a larger text option" },
    ],
    heroScreens: [farm("home", "Home screen with the farm, a wheat field and today's work", 918), farm("prices", "Mandi prices for wheat and other crops")],
    heroPhoto: { id: "01-farms-hero", alt: "A farmer looking at a phone beside a green wheat field at sunrise" },
    photos: [
      { id: "02-farms-weather", alt: "Monsoon clouds over a green paddy field" },
      { id: "03-farms-mandi", alt: "Sacks of grain at an Indian mandi in the morning" },
      { id: "04-farms-care", alt: "A farmer checking the leaves of a young tomato plant" },
    ],
    groups: [
      { title: "Plan the season", body: "See your fields on a map and choose what to grow with the likely cost and return in front of you.", items: ["Fields and crop areas on a map", "Crops suited to the field", "Likely cost, income and profit", "Past and next seasons"], screen: farm("planner", "Season planner showing onion as a recommended crop") },
      { title: "Care for the crop", body: "Open a crop to see its stage, what is due next and how the season is going.", items: ["Daily tasks and reminders", "Crop stages and care plans", "Seed information", "Problem and harvest records"], screen: farm("crop", "Wheat page with days to harvest and next tasks") },
      { title: "Prepare for the weather", body: "Get a 10-day forecast for your own field, and clear steps when a risk is coming.", items: ["Forecast for your field", "Warnings for the crop you grow", "What to do, step by step", "Guides for rain, heat, frost and hail"], screen: farm("weather", "Heavy rain warning with the steps to take") },
      { title: "Get help on the farm", body: "Ask for workers, machines, drones or an expert, now or on a day you choose.", items: ["Tractors and other machines", "Farm workers", "Drone spraying", "Expert visits"], screen: farm("services", "Booking a tractor or machine") },
      { title: "Sell and buy nearby", body: "Check the mandi price, list your produce and buy fresh food from farms close to you.", items: ["Prices from nearby mandis", "Sell crops and farm-made food", "Choose who sees your listing", "Pick-up or home delivery"], screen: farm("buy", "Buying fresh produce from nearby farms", 978) },
      { title: "Schemes, insurance and records", body: "Find support that may apply to you and keep the papers and last dates in one place.", items: ["Farmer and worker schemes", "Crop insurance dates", "Farm records", "Complaints and government helplines"], screen: farm("schemes", "Government schemes and insurance", 1098) },
    ],
    gallery: [farm("language", "Choosing a language"), farm("price-chart", "Potato price over the last year"), farm("insurance", "Crop insurance and its last dates"), farm("foods-dark", "Farm-made foods in dark mode", 1014)],
    note: "Screens show sample data. Crop, price and profit figures in the app are estimates to help you decide. Service partners are being added area by area.",
    app: {
      file: "anvaddya-farms-0.4.2.apk",
      version: "0.4.2, early release",
      size: "82 MB",
      android: "Android 7.0 or newer",
      sha256: "852b9539e251b71e4c235ecc5efff00d6ebcff21f794c0433d689a101b990e22",
      login: "Sign in with your Google account.",
      permissions: "It may ask for location to find your field and local weather, the microphone for speaking to the app, and notifications for warnings and tasks. You can say no to any of them.",
    },
  },
  one: {
    theme: { deep: "#2B3A67", accent: "#C2460A", soft: "#EDF1FA", glow: "#FFC9A3" },
    facts: [
      { value: "Android and web", label: "The same account on both" },
      { value: "Classes 1 to 12", label: "Student logins from Class 9" },
      { value: "Private by role", label: "Each person sees only what they need" },
      { value: "Hindi for parents", label: "Switch language in one tap" },
    ],
    heroScreens: [one("home", "Principal's home screen with attendance and progress"), one("attendance", "Daily attendance by class")],
    heroPhoto: { id: "05-one-hero", alt: "A facilitator preparing a school activity room" },
    photos: [{ id: "06-one-classroom", alt: "Students' hands building a small bridge on a classroom table" }],
    groups: [
      { title: "Run the school day", body: "The timetable, attendance and leave notes are in one place, so nobody has to chase a register.", items: ["Class timetable", "Daily attendance", "Leave notes from parents", "Kits and materials"], screen: one("attendance", "Attendance taken and still to take") },
      { title: "See progress clearly", body: "Principals get a monthly picture of every class without asking for a report.", items: ["Monthly school report", "Class by class view", "Student portfolios", "Badges and certificates"], screen: one("report", "Monthly report with attendance and progress") },
      { title: "Keep parents close", body: "Parents see their own child's work, reports and events, and nothing about other children.", items: ["Term reports", "Certificates and portfolio", "Notices", "Clubs and events"], screen: one("progress", "A child's progress as a parent sees it") },
      { title: "Clubs and events", body: "Clubs, visits and hackathons sit in one calendar that everyone can follow.", items: ["Club sign-up", "Event calendar", "Hackathon teams", "Mentor visits"], screen: one("clubs", "Upcoming events and school clubs") },
      { title: "Consent and safety", body: "Parents read what is kept and why before saying yes, and can change their mind.", items: ["Plain-language consent", "A way to report a concern", "No adverts, no selling of data", "Children are never ranked"], screen: one("consent", "Consent page explaining what is kept and why") },
    ],
    gallery: [],
    note: "Screens show a sample school with made-up names.",
    app: {
      file: "anvaddya-one-1.0.0.apk",
      version: "1.0.0, tester release",
      size: "110 MB",
      android: "Android 7.0 or newer",
      sha256: "c8cf63f8435c483a27bc8d52755213b9e822536d8c835e443a7b68c2f99d049b",
      login: "You need an invitation from your school. The app installs as “Orbit One”.",
      permissions: "It may ask to send notifications for classes and notices. You can say no.",
    },
  },
  atithiflow: {
    theme: { deep: "#0F2F57", accent: "#1565C0", soft: "#E8F1FC", glow: "#FFE08A" },
    facts: [
      { value: "Banquets, cafes, hotels", label: "One app for the whole property" },
      { value: "Hindi and English", label: "For every member of the team" },
      { value: "GST quotes", label: "Ready to share with the guest" },
      { value: "Role logins", label: "With the owner's approval" },
    ],
    heroScreens: [],
    heroPhoto: { id: "07-atithiflow-hero", alt: "An Indian banquet hall ready for a wedding reception" },
    photos: [
      { id: "08-atithiflow-kitchen", alt: "Chefs plating food in a banquet kitchen" },
      { id: "09-atithiflow-desk", alt: "A hall manager planning a wedding with a couple" },
    ],
    groups: [
      { title: "Enquiries and bookings", body: "Keep every enquiry in one list and every date in one calendar.", items: ["Lead list and follow-ups", "Hall calendar", "Holds and confirmed bookings", "Guest history"] },
      { title: "Quotes and payments", body: "Send a clear quote, then see what is paid and what is due.", items: ["Quotes with GST", "UPI payments", "Guest bills and invoices", "Payment milestones"] },
      { title: "Kitchen and stock", body: "The kitchen knows how many guests are coming and what to buy.", items: ["Kitchen sheets", "Menus", "Stock and purchase orders", "Wastage and expiry"] },
      { title: "Guests and events", body: "From the guest list to the door, the event team works from the same page.", items: ["Guest lists", "Check-in at the door", "Event tasks", "Guest feedback"] },
      { title: "Cafe and hotel", body: "Run tables and rooms from the app you already use for the hall.", items: ["Cafe tables and orders", "Kitchen order screen", "Room reservations", "Housekeeping and repairs"] },
      { title: "Staff and reports", body: "Owners see the day at a glance and approve what matters.", items: ["Shifts and attendance", "Approvals", "Daily and GST reports", "Budget and forecast"] },
    ],
    gallery: [],
  },
};
