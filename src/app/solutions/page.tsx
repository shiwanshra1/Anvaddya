import type { Metadata } from "next";
import { Accent, ClosingCta, PillLink, Section, StepRow } from "@/components/company/ui";
import { SectionHeader } from "@/components/layouts/Motion";
import { SubpageHero } from "@/components/layouts/SubpageHero";
import { technologyPartner } from "@/content/company";
import { cta } from "@/content/site";
import { capabilities, customSoftware, industries, workingSteps } from "@/content/solutions";
import { pageMetadata } from "@/lib/metadata";
import { generatedPhoto } from "@/lib/publicFiles";

export const metadata: Metadata = pageMetadata({
  title: "AI, Automation and Software Solutions for Business | Anvaddya",
  description: "AI, automation, data, IoT and cloud systems for agriculture, retail, education, healthcare, food and beverages, and drone technology.",
  path: "/solutions",
});

export default function SolutionsPage() {
  const team = generatedPhoto("14-solutions-team");
  // Realistic photos from the image studio; an industry keeps its own picture until its photo exists.
  const photoIds: Record<string, string> = {
    agriculture: "20-industry-agriculture",
    retail: "21-industry-retail",
    education: "00-orbit-solutions",
    healthcare: "22-industry-healthcare",
    "food-beverages": "23-industry-food-beverages",
    "iot-drones": "24-industry-iot-drones",
  };
  const industryPhoto = (id: string) => generatedPhoto(photoIds[id]) ?? (id === "education" ? "/domains/research-innovation.jpg" : null);
  return (
    <div className="bg-[#FCFBF8] text-[#2B1810]">
      <SubpageHero
        crumbs={[{ label: "Solutions", href: "/solutions" }]}
        railIndex={2}
        railTotal={5}
        eyebrow="Solutions"
        title={
          <>
            AI and software for <Accent>work that matters</Accent>
          </>
        }
        intro="We build intelligent systems for six industries, from field sensors to hospital workflows, around how each one actually operates."
        actions={
          <>
            <PillLink href={cta.business.href}>{cta.business.label}</PillLink>
            <PillLink href="/downloads/anvaddya-solutions-brochure.pdf" variant="outline" download>
              Download the brochure (PDF)
            </PillLink>
          </>
        }
      />

      <Section tone="dark" id="capabilities" labelledBy="capabilities-title">
        <h2 id="capabilities-title" className="max-w-3xl text-3xl font-bold leading-[1.08] tracking-tight sm:text-5xl">
          What we <Accent>build</Accent>
        </h2>
        <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((c) => (
            <li key={c.id} id={c.id} className="scroll-mt-28 border-t border-white/20 pt-5">
              <h3 className="text-xl font-bold tracking-tight sm:text-2xl">{c.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-[#E9D8C0]">{c.body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-12 max-w-3xl text-lg font-medium leading-relaxed">{customSoftware}</p>
      </Section>

      <Section tone="white" id="industries" labelledBy="industries-title">
        <SectionHeader id="industries-title" eyebrow="Industries" title={<>Industries <Accent>we serve</Accent></>} />
        <ul className="mt-8 flex flex-wrap gap-2.5">
          {industries.map((x) => (
            <li key={x.id}>
              <a href={`#${x.id}`} className="inline-flex min-h-11 items-center rounded-full border border-[#2B1810]/20 px-5 text-sm font-semibold transition-colors hover:border-[#F45A0A] hover:text-[#D94B06]">
                {x.title}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-6 divide-y divide-[#2B1810]/12">
          {industries.map((x, i) => {
            const photo = industryPhoto(x.id);
            return (
            <article key={x.id} id={x.id} className="grid scroll-mt-20 items-center gap-8 py-12 last:pb-0 lg:grid-cols-12 lg:gap-14 lg:py-16">
              <div className={`flex aspect-[4/3] items-center justify-center overflow-hidden rounded-3xl lg:col-span-5 ${i % 2 ? "lg:order-last" : ""} ${photo ? "" : "bg-[#E9D8C0]/45 p-6 sm:p-10"}`}>
                {photo ? (
                  <img src={photo} alt="" width={1152} height={864} loading="lazy" className="h-full w-full object-cover" />
                ) : (
                  <img src={x.image} alt="" width={x.width} height={x.height} loading="lazy" className="h-full w-full object-contain" />
                )}
              </div>
              <div className="lg:col-span-7">
                <h3 className="text-3xl font-bold tracking-tight sm:text-4xl">{x.title}</h3>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#6A625C] sm:text-lg">{x.summary}</p>
                <ul className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
                  {x.solutions.map((s) => (
                    <li key={s.title} className="border-l-2 border-[#F45A0A] pl-4">
                      <h4 className="text-lg font-bold leading-snug tracking-tight">{s.title}</h4>
                      <p className="mt-1 text-base leading-relaxed text-[#6A625C]">{s.body}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
            );
          })}
        </div>
      </Section>

      <Section tone="cream" id="process" labelledBy="work-title">
        <SectionHeader id="work-title" eyebrow="Our process" title={<>Five steps, <Accent>nothing hidden</Accent></>} className="mb-12" />
        {team && <img src={team} alt="" width={1344} height={756} loading="lazy" className="mb-12 aspect-[21/9] w-full rounded-3xl object-cover" />}
        <StepRow steps={workingSteps} />
        <p className="mt-10 text-base text-[#6A625C]">
          Technology partner: <strong className="text-[#2B1810]">{technologyPartner.name}</strong>
        </p>
      </Section>
      <ClosingCta title={<>Tell us what is <Accent>slowing you down</Accent></>} body="A few lines about the problem is enough to begin." href={cta.business.href} label={cta.business.label} />
    </div>
  );
}
