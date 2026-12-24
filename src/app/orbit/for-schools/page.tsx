import type { Metadata } from "next";
import { Accent, PillLink, Section, StepRow } from "@/components/company/ui";
import { SchoolPartnershipCta } from "@/components/cta/SchoolPartnershipCta";
import { SectionHeader } from "@/components/layouts/Motion";
import { SubpageHero } from "@/components/layouts/SubpageHero";
import { orbitPromises, partnershipSteps } from "@/content/orbit";
import { cta, orbitBrochure } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Bring STEM, Robotics and AI to Your School | Anvaddya Orbit",
  description: "Add STEM, robotics and AI without changing your timetable, teachers or exams. See a live session with your own students before you decide.",
  path: "/orbit/for-schools",
});

export default function ForSchoolsPage() {
  return (
    <div className="bg-[#FCFBF8] text-[#2B1810]">
      <SubpageHero
        crumbs={[{ label: "For Schools", href: "/orbit/for-schools" }]}
        railIndex={2}
        railTotal={4}
        eyebrow="For schools"
        title={<>Orbit fits around <Accent>your school</Accent></>}
        intro="Our facilitators run Orbit on your campus for two hours a week. Your teachers, timetable, syllabus and exams stay as they are."
        actions={
          <>
            <PillLink href={cta.primary.href}>{cta.primary.label}</PillLink>
            <PillLink href={orbitBrochure} variant="outline" download>
              Download the brochure (PDF)
            </PillLink>
          </>
        }
      />
      <Section tone="white" labelledBy="promises-title">
        <SectionHeader id="promises-title" eyebrow="Our promise" title={<>What stays <Accent>yours</Accent></>} className="mb-12" />
        <ul className="grid gap-10 lg:grid-cols-3">
          {orbitPromises.map((p) => (
            <li key={p.title} className="border-t-2 border-[#F45A0A] pt-5">
              <h3 className="text-2xl font-bold tracking-tight">{p.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-[#6A625C]">{p.body}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="cream" labelledBy="begin-title">
        <SectionHeader id="begin-title" eyebrow="Getting started" title={<>How a partnership <Accent>begins</Accent></>} className="mb-12" />
        <StepRow steps={partnershipSteps} />
      </Section>
      <SchoolPartnershipCta />
    </div>
  );
}
