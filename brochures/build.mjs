// Builds the PDFs in public/downloads, and their cover images.
// Run: npm run brochures   (needs Google Chrome and Poppler's pdftoppm, and internet for the font)
import { execFile } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { promisify } from "node:util";
import * as icons from "lucide-react";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { principles, products, technologyPartner } from "../src/content/company.ts";
import { orbitAudiences, orbitBenefits, orbitPromises, partnershipSteps } from "../src/content/orbit.ts";
import { capabilities, customSoftware, industries, workingSteps } from "../src/content/solutions.ts";

const run = promisify(execFile);
const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "public/downloads");
const covers = join(out, "covers");
[out, covers].forEach((d) => mkdirSync(d, { recursive: true }));

const CONTACT = "contact@anvaddya.com", PLACE = "Greater Noida, Uttar Pradesh", WEB = "anvaddya.com";
const flame = `data:image/png;base64,${readFileSync(join(root, "public/logo-flame.png")).toString("base64")}`;
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const icon = (name, size = 24) => {
  if (!icons[name]) throw new Error(`Unknown icon ${name}`);
  return renderToStaticMarkup(createElement(icons[name], { size, strokeWidth: 2 }));
};

/** Photos from public/. The first file that exists is used, so a new studio photo replaces its stand-in on the next build. */
const photos = {
  orbit: ["generated/00-orbit-main.webp"],
  cover: ["generated/12-orbit-expo.webp", "generated/06-one-classroom.webp"],
  solutions: ["generated/14-solutions-team.webp", "domains/electronics-iot.jpg"],
  farms: ["generated/01-farms-hero.webp"],
  one: ["generated/05-one-hero.webp"],
  atithiflow: ["generated/07-atithiflow-hero.webp"],
};
const photo = (name) => {
  const file = photos[name].map((p) => join(root, "public", p)).find((p) => existsSync(p));
  if (!file) throw new Error(`No photo for ${name}`);
  return `<img src="${pathToFileURL(file).href}" alt="">`;
};

/* ---------- building blocks ---------- */
const page = (body, foot, cls = "") => `<section class="page ${cls}"><i class="corner"></i><div class="body">${body}</div>${foot ? `<footer>${foot}</footer>` : ""}</section>`;
const brand = (name, line) => `<header class="brand"><img src="${flame}" alt=""><b>ANVADDYA</b><span><strong>${name}</strong><small>${line}</small></span></header>`;
const hero = ({ name, line, a, b, intro, kicker, art: s }) =>
  `${brand(name, line)}<div class="hero"><div><h1>${a}<em>${b}</em></h1><p class="intro">${esc(intro)}</p><p class="kick">${kicker}</p></div><div class="art">${photo(s)}</div></div>`;
const facts = (list) => `<div class="card facts">${list.map(([i, a, b]) => `<div>${icon(i, 30)}<p>${a}<b>${b}</b></p></div>`).join("")}</div>`;
const bar = (t) => `<h2 class="bar">${t}</h2>`;
const grid = (list, cols, tint) => `<div class="card grid c${cols} ${tint ? "" : "plain"}">${list.map(([i, t, b]) => `<div><span class="dot">${icon(i, 22)}</span><h3>${esc(t)}</h3><p>${esc(b)}</p></div>`).join("")}</div>`;
const steps = (title, list) => `<div class="card plain steps"><h2>${title}</h2><ol>${list.map((s, i) => `<li><b>${String(i + 1).padStart(2, "0")}</b><h3>${esc(s.title)}</h3><p>${esc(s.body)}</p></li>`).join("")}</ol></div>`;
const band = (t) => `<div class="band">${t}</div>`;
const close = (a, b) => `<div class="card close"><p>${a}</p><b>${b}</b></div>`;
const head = (eyebrow, a, b) => `<p class="eyebrow">${eyebrow}</p><h1 class="sub">${a} <em>${b}</em></h1>`;
const contact = (name) => `<b>${name}</b> · ${PLACE}<br>${CONTACT} · ${WEB}`;
const over = (t) => `${t} &nbsp;|&nbsp; More overleaf ${icon("ArrowRight", 13)}`;

/* ---------- Orbit: headlines only, see src/content/orbit.ts ---------- */
const zip = (list, names) => list.map((x, i) => [names[i], x.title, x.body]);
const orbitFront = `${hero({
  name: "Anvaddya Orbit", line: "Classes 1 to 12 · Innovation layer", a: "Where curiosity", b: "becomes capability",
  intro: "An applied STEM and innovation programme inside your school, for two hours a week, alongside CBSE and ICSE academics.",
  kicker: "Students do not need more content.<br>They need more <b>experience.</b><strong>See it. Build it. Question it.</strong>", art: "orbit",
})}${facts([["Users", "Classes", "1 to 12"], ["Clock", "Every week", "2 hours"], ["MapPin", "Delivery", "On campus"], ["ShieldCheck", "Exams", "Unchanged"]])}${bar("What Orbit brings to your school")}${grid(zip(orbitBenefits, ["Hammer", "Cpu", "UsersRound", "Trophy"]), 2)}`;
const orbitBack = `${head("Who it helps", "Good for students,", "good for the whole school")}${grid(zip(orbitAudiences, ["GraduationCap", "School", "Heart"]), 3, true)}${band("Our facilitators run it on your campus, in co-curricular time")}${bar("What stays yours")}${grid(zip(orbitPromises, ["UserCheck", "BookOpen", "BadgeCheck"]), 3)}${steps("How a partnership begins", partnershipSteps)}${close("The best way to understand Orbit is to see your own students in a session.", "Ask us for a live session at your school.")}`;

/* ---------- products and solutions ---------- */
const extra = {
  farms: {
    icons: ["Sprout", "ListChecks", "CloudRain", "IndianRupee", "Landmark", "Tractor"],
    facts: [["Smartphone", "Works on", "Android phones"], ["Languages", "Languages", "Hindi, English"], ["MapPin", "Made for", "Indian farms"], ["WifiOff", "Core screens", "Work offline"]],
    kicker: "One plot. One season. One clear plan.<strong>Plan it. Grow it. Sell it.</strong>",
    close: ["The farmer knows the land. The app keeps track of the rest.", "Ask us for a demo."],
  },
  one: {
    icons: ["BookOpen", "ClipboardCheck", "Gauge", "FileText", "Trophy", "KeyRound"],
    facts: [["MonitorSmartphone", "Works on", "Android, web"], ["UsersRound", "Made for", "Every role"], ["School", "Covers", "Classes 1 to 12"], ["Lock", "Access", "Private by role"]],
    kicker: "Less paperwork for teachers.<br>A clearer picture for schools.<strong>Teach. Record. Share.</strong>",
    close: ["Everyone who supports a student, on the same page.", "Ask us for a demo."],
  },
  atithiflow: {
    icons: ["Contact", "CalendarCheck", "QrCode", "ChefHat", "Package", "ChartColumn"],
    facts: [["Smartphone", "Works on", "Android phones"], ["Languages", "Languages", "Hindi, English"], ["ReceiptIndianRupee", "Quotes", "With GST"], ["QrCode", "Payments", "By UPI"]],
    kicker: "Fewer lost enquiries.<br>No mixed-up dates.<strong>Book it. Plan it. Serve it.</strong>",
    close: ["A good event looks easy to the guest. The work behind it should be just as orderly.", "Ask us for a demo."],
  },
};
const productPage = (p) => {
  const x = extra[p.slug];
  return `${hero({ name: p.name, line: p.kind, a: p.headline, b: p.accent, intro: p.summary, kicker: x.kicker, art: p.slug })}${facts(x.facts)}${bar(`What ${p.name} helps with`)}${grid(p.features.map((f, i) => [x.icons[i], f.title, f.body]), 3)}${close(...x.close)}`;
};
const solutionFront = `${hero({ name: "Anvaddya Solutions", line: "AI · Data · IoT · Cloud", a: "AI and software", b: "for work that matters", intro: "Intelligent systems for six industries, built around how each one actually operates.", kicker: "Start with the problem, not the tool.<strong>Discover. Build. Support.</strong>", art: "solutions" })}
${bar("What we build")}${grid(capabilities.map((c, i) => [["BrainCircuit", "Bot", "Database", "RadioTower", "ChartColumn", "Cloud"][i], c.title, c.body]), 3)}${band(customSoftware)}${steps("How a project runs", workingSteps)}`;
const solutionBack = `${head("Industries we serve", "Every industry works differently,", "so every system should too")}<div class="industries">${industries.map((x, i) => `<div class="card ${i % 3 === 1 ? "" : "plain"}"><span class="dot">${icon(["Sprout", "Store", "GraduationCap", "HeartPulse", "Factory", "Drone"][i], 22)}</span><h3>${x.title}</h3><ul>${x.solutions.map((t) => `<li>${esc(t.title)}</li>`).join("")}</ul></div>`).join("")}</div>${close("A few lines about the problem is enough to begin.", "Tell us what is slowing you down.")}`;

/* ---------- catalogue ---------- */
const n = (i, t) => `<span class="num">${t}</span><span class="num">${String(i).padStart(2, "0")}</span>`;
const product = (slug) => products.find((x) => x.slug === slug);
const catalogue = [
  page(`${brand("The catalogue", "Education · Solutions · Products")}<div class="cover"><h1>AI, technology and education,<em>built to be used</em></h1><p class="intro">What Anvaddya does, for schools, organisations, farmers and hospitality teams.</p><div class="art">${photo("cover")}</div></div>`, contact("Anvaddya"), "first"),
  page(`${head("About Anvaddya", "One company,", "two kinds of work")}<p class="lead">Anvaddya is an AI and technology solutions company based in ${PLACE}. We teach applied technology in schools, and we build software that people use at work.</p>
    ${bar("What we run")}${grid([["Compass", "Anvaddya Orbit", "Applied STEM and innovation inside schools"], ["BookOpen", "Anvaddya One", "The learning platform behind Orbit"], ["Sprout", "Anvaddya Farms", "Planning and care for Indian farmers"], ["CalendarCheck", "AtithiFlow", "CRM for banquets, cafes and hotels"], ["BrainCircuit", "Solutions", "AI, data, IoT and cloud for six industries"], ["Handshake", "Technology partner", technologyPartner.name]], 3)}
    ${bar("What we hold to")}${grid(principles.map((p, i) => [["HandHeart", "BadgeCheck", "MapPin", "Lock"][i], p.title, p.body]), 2, true)}`, n(2, "About")),
  page(orbitFront, n(3, "Education")),
  page(orbitBack, n(4, "Education")),
  ...["one", "farms", "atithiflow"].map((slug, i) => page(productPage(product(slug)), n(5 + i, "Products"))),
  page(solutionFront, n(8, "Solutions")),
  page(solutionBack, contact("Anvaddya")),
];

const docs = {
  "anvaddya-orbit-brochure": [page(orbitFront, over("For principals, directors and parents")), page(orbitBack, contact("Anvaddya Orbit"))],
  "anvaddya-solutions-brochure": [page(solutionFront, over("For businesses and institutions")), page(solutionBack, contact("Anvaddya Solutions"))],
  ...Object.fromEntries(products.map((p) => [p.brochure.split("/").pop().replace(".pdf", ""), [page(productPage(p), contact(p.name))]])),
  "anvaddya-catalogue": catalogue,
};

/* ---------- output ---------- */
const css = readFileSync(join(root, "brochures/style.css"), "utf8");
const tmp = mkdtempSync(join(tmpdir(), "anvaddya-"));
const chrome = process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
try {
  await Promise.all(Object.entries(docs).map(async ([name, pages]) => {
    const html = join(tmp, `${name}.html`), pdf = join(out, `${name}.pdf`);
    writeFileSync(html, `<!doctype html><html lang="en"><meta charset="utf-8"><title>${name.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}</title><style>${css}</style>${pages.join("")}</html>`);
    await run(chrome, ["--headless=new", "--disable-gpu", `--user-data-dir=${join(tmp, name)}`, "--no-pdf-header-footer", "--virtual-time-budget=8000", `--print-to-pdf=${pdf}`, pathToFileURL(html).href], { timeout: 50_000 });
    await run("pdftoppm", ["-jpeg", "-r", "60", "-f", "1", "-l", "1", "-singlefile", pdf, join(covers, name)]);
    const { stdout } = await run("pdfinfo", [pdf]);
    const count = Number(/Pages:\s+(\d+)/.exec(stdout)[1]);
    console.log(`${count === pages.length ? "ok  " : "BAD "} ${name}: ${count} pages (expected ${pages.length})`);
    if (count !== pages.length) process.exitCode = 1;
  }));
} finally {
  try { rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }); } catch { /* Chrome may still hold a file; the OS clears temp. */ }
}
