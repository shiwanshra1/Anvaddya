export interface TechnologyDomain {
  id: string;
  num: string;
  title: string;
  desc: string;
  iconName: string;
  image: string;
}

export const TECHNOLOGY_DOMAINS: TechnologyDomain[] = [
  {
    id: "drones-aerospace",
    num: "01",
    title: "Drones & Aerospace",
    desc: "Flight, navigation, and aerial innovation.",
    iconName: "drone",
    image: "/domains/drones-aerospace.jpg"
  },
  {
    id: "3d-fabrication",
    num: "02",
    title: "3D Fabrication",
    desc: "Digital design, modelling, and fabrication.",
    iconName: "cube",
    image: "/domains/3d-fabrication.jpg"
  },
  {
    id: "agri-tech-food",
    num: "03",
    title: "Agri-Tech & Food",
    desc: "Smart agriculture and food systems.",
    iconName: "plant",
    image: "/domains/agri-tech-food.jpg"
  },
  {
    id: "health-tech-life",
    num: "04",
    title: "Health-Tech & Life",
    desc: "Medical technology and biological discovery.",
    iconName: "heart",
    image: "/domains/health-tech-life.jpg"
  },
  {
    id: "climate-energy-water",
    num: "05",
    title: "Climate, Energy & Water",
    desc: "Sustainability and resource innovation.",
    iconName: "flame",
    image: "/domains/climate-energy-water.jpg"
  },
  {
    id: "smart-systems-robotics",
    num: "06",
    title: "Smart Systems",
    desc: "Automation, sensors, and intelligent machines.",
    iconName: "robot",
    image: "/domains/smart-systems-robotics.jpg"
  },
  {
    id: "ai-computing",
    num: "07",
    title: "AI & Computing",
    desc: "Artificial intelligence, software, and computational thinking.",
    iconName: "brain",
    image: "/domains/ai-computing.jpg"
  },
  {
    id: "electronics-iot",
    num: "08",
    title: "Electronics & IoT",
    desc: "Connected devices, circuits, and embedded systems.",
    iconName: "chip",
    image: "/domains/electronics-iot.jpg"
  },
  {
    id: "space-science",
    num: "09",
    title: "Space Science",
    desc: "Astronomy, orbital systems, and space discovery.",
    iconName: "satellite",
    image: "/domains/space-science.jpg"
  },
  {
    id: "research-innovation",
    num: "10",
    title: "Research & Innovation",
    desc: "Experimentation, scientific thinking, and original solutions.",
    iconName: "flask",
    image: "/domains/research-innovation.jpg"
  }
];
