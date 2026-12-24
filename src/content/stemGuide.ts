/** Guide for principals. General advice and official sources only: nothing here should describe how Orbit sessions work. */
export const guideDates = { published: "2026-12-24", updated: "2026-12-24" };

export const shortAnswer =
  "Choose the partner who can show you real student work, run a live session with your own students, and put the hours, staffing and yearly cost in writing. Equipment matters less than who teaches with it every week.";

export const options = [
  { type: "Lab setup", get: "Equipment, furniture and usually some teacher training", suits: "Schools with a teacher who has time to run it", check: "Who teaches in the lab after the first month, and who pays for repairs" },
  { type: "Year-round programme", get: "Regular sessions on campus, with people to run them", suits: "Schools that want steady progress without adding to teachers' load", check: "How often the same facilitator comes, and what students have to show at the end" },
  { type: "Workshop or camp", get: "A few days of activity", suits: "Trying an idea or building interest", check: "What happens after the last day" },
  { type: "Online course", get: "Videos and tasks on a screen", suits: "Motivated older students", check: "How many students finish, and how much is hands-on" },
];

export const questions = [
  { q: "Can we watch a session with our own students?", a: "A demo with your students tells you more than a slide deck. Watch whether every child is working, not only the confident few." },
  { q: "Who will be in the classroom each week?", a: "Ask about training, background checks and what happens when someone is absent." },
  { q: "What will a student be able to show after a year?", a: "Look for things students made and can explain. A certificate alone tells parents very little." },
  { q: "What does it ask of our teachers and timetable?", a: "Get the weekly hours in writing. A good programme should not take time from board classes." },
  { q: "What is the full cost for the year?", a: "Include kits, repairs, replacements, software and training, not only the first invoice." },
  { q: "How is student data handled?", a: "Ask what is collected, who can see it and how a parent can have it removed." },
  { q: "How does it change from Class 3 to Class 9?", a: "The same robot kit for every age is a warning sign. Work should grow with the child." },
];

export const warnings = [
  "Promises of higher marks, admissions or jobs",
  "A long contract before you have seen a session",
  "Photos of equipment, but none of student work",
  "No clear answer on who teaches after the setup team leaves",
];

export const cbse = {
  points: [
    "CBSE introduced a Computational Thinking and Artificial Intelligence curriculum for Classes 3 to 8 from the 2026-27 session.",
    "The suggested time is 50 hours a year for Classes 3 to 5, and 100 hours a year for Classes 6 to 8.",
    "In Classes 3 to 5, mathematics and other subject teachers deliver it. From Class 6, the focus moves towards projects.",
  ],
  note: "An outside programme does not replace this. Ask any provider to explain, in writing, which parts of the curriculum their work supports.",
  sources: [
    { label: "CBSE circular Acad-15/2026", href: "https://cbseacademic.nic.in/web_material/Circulars/2026/15_Circular_2026.pdf" },
    { label: "CBSE curriculum, Classes 3 to 8 (PDF)", href: "https://cbseacademic.nic.in/web_material/CurriculumMain27/CTAI_Pri_2026-27.pdf" },
    { label: "Ministry of Education press release", href: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2247963" },
  ],
};
