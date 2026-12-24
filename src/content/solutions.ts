/** Everything on /solutions. The Solutions brochure and catalogue are built from this file too. */

export const capabilities = [
  { id: "ai", title: "AI systems", body: "Machine learning, vision and intelligent decision systems." },
  { id: "automation", title: "AI automation and agents", body: "Intelligent automation that thinks, learns and acts." },
  { id: "data", title: "Data infrastructure", body: "Scalable data systems built for real-time intelligence." },
  { id: "iot", title: "IoT and edge systems", body: "Connected devices, sensors and intelligence at the edge." },
  { id: "analytics", title: "Analytics and intelligence", body: "Turn operational data into intelligence you can act on." },
  { id: "cloud", title: "Cloud and system infrastructure", body: "Resilient infrastructure built to scale anywhere." },
] as const;

export const customSoftware = "We also build custom Android apps, websites and dashboards, designed around how your team works.";

export type Industry = { id: string; title: string; summary: string; image: string; width: number; height: number; solutions: { title: string; body: string }[] };

export const industries: Industry[] = [
  {
    id: "agriculture",
    title: "Agriculture",
    summary: "Precision farming enabled by sensors, AI and real-time data.",
    image: "/industries/agriculture.webp",
    width: 1000,
    height: 775,
    solutions: [
      { title: "IoT soil and climate monitoring", body: "Real-time monitoring of soil and environmental conditions using connected sensors." },
      { title: "Drone-based crop analytics", body: "Drones and aerial imagery that analyse crop conditions across large areas." },
      { title: "Yield prediction models", body: "AI and ML models that estimate expected crop yield from field data." },
      { title: "Automated irrigation systems", body: "Intelligent irrigation driven by real-time field conditions and sensor data." },
    ],
  },
  {
    id: "retail",
    title: "Retail",
    summary: "We help retailers streamline operations, understand customer behaviour and make data-driven decisions in real time, across every store and channel.",
    image: "/industries/retail.webp",
    width: 1000,
    height: 623,
    solutions: [
      { title: "Demand forecasting and inventory AI", body: "AI-driven demand forecasting and inventory intelligence for retail." },
      { title: "Customer behaviour analytics", body: "Analytics that reveal how customers browse, shop and decide." },
      { title: "Automated replenishment", body: "Automated inventory workflows that respond to real-time demand." },
      { title: "Omnichannel integration", body: "Unified data and operations across every retail channel." },
    ],
  },
  {
    id: "education",
    title: "Education",
    summary: "Adaptive learning systems and institutional intelligence.",
    image: "/domains/research-innovation.jpg",
    width: 480,
    height: 400,
    solutions: [
      { title: "Personalised learning pathways", body: "Adaptive learning experiences personalised to each student." },
      { title: "Student performance analytics", body: "Data-driven visibility into student progress and performance." },
      { title: "Automated assessment systems", body: "Automated evaluation systems with instant, actionable feedback." },
      { title: "Campus operations AI", body: "AI-driven automation across institutional operations." },
    ],
  },
  {
    id: "healthcare",
    title: "Healthcare",
    summary: "Secure, connected systems that support healthcare providers and streamline their operations.",
    image: "/industries/healthcare.webp",
    width: 1000,
    height: 747,
    solutions: [
      { title: "Patient data integration and analytics", body: "Connected patient data and analytics across care systems." },
      { title: "Diagnostic support AI", body: "AI-assisted intelligence that supports clinical decision-making." },
      { title: "Hospital workflow automation", body: "Automated workflows that streamline hospital operations." },
      { title: "Regulatory compliance systems", body: "Systems that improve compliance visibility and operational control." },
    ],
  },
  {
    id: "food-beverages",
    title: "Food and beverages",
    summary: "Supply chain intelligence and quality assurance systems that help optimise production and reduce waste.",
    image: "/industries/food-beverages.webp",
    width: 995,
    height: 778,
    solutions: [
      { title: "Real-time supply chain tracking", body: "Real-time tracking across production, inventory and logistics." },
      { title: "Quality control via computer vision", body: "Computer vision systems that automate visual quality inspection." },
      { title: "Demand-aware production scheduling", body: "Production schedules that adapt to real-time demand signals." },
      { title: "Cold chain IoT monitoring", body: "Connected sensors monitoring temperature-sensitive storage and transport." },
    ],
  },
  {
    id: "iot-drones",
    title: "IoT and drone tech",
    summary: "IoT and drone solutions that collect real-time data and help businesses operate more safely and efficiently.",
    image: "/industries/iot-drones.webp",
    width: 1000,
    height: 687,
    solutions: [
      { title: "Fleet management and telemetry", body: "Real-time telemetry and monitoring across connected device fleets." },
      { title: "Edge AI on embedded devices", body: "Intelligent models deployed directly on embedded and edge devices." },
      { title: "Autonomous drone mission planning", body: "Automated flight paths and coordination for drone operations." },
      { title: "Real-time sensor data pipelines", body: "Real-time data infrastructure connecting sensors and intelligent systems." },
    ],
  },
];

export const workingSteps = [
  { title: "Discover", body: "Business goals, a process and system audit, and requirements." },
  { title: "Design", body: "Solution architecture, technology selection and a roadmap." },
  { title: "Develop", body: "Agile development, quality assurance and continuous integration." },
  { title: "Deploy", body: "Deployment and setup, data migration and user training." },
  { title: "Optimise", body: "Performance monitoring, ongoing support and continuous improvement." },
];
