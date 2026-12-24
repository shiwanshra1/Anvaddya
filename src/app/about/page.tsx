import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Accent, ClosingCta, PillLink, Section, StepRow } from "@/components/company/ui";
import { SectionHeader } from "@/components/layouts/Motion";
import { SubpageHero } from "@/components/layouts/SubpageHero";
import { principles, technologyPartner } from "@/content/company";
import { workingSteps } from "@/content/solutions";
import { cta, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "About Anvaddya | AI and STEM Education, Greater Noida",
  description: "Anvaddya is an AI and technology solutions company in Greater Noida, with an applied STEM programme for schools.",
  path: "/about",
});

const family = [
  { name: "Anvaddya Orbit", body: "Applied STEM and innovation inside schools.", href: "/orbit" },
  { name: "Anvaddya One", body: "The learning platform behind Orbit.", href: "/products/one" },
  { name: "Anvaddya Farms", body: "Planning and daily care for Indian farmers.", href: "/products/farms" },
  { name: "AtithiFlow", body: "CRM for banquets, cafes and hotels.", href: "/products/atithiflow" },
  { name: "Solutions", body: "AI and software projects for organisations.", href: "/solutions" },
];

export default function AboutPage() {
  return (
    <div className="bg-[#FCFBF8] text-[#2B1810]">
      <SubpageHero
        crumbs={[{ label: "About", href: "/about" }]}
        railIndex={5}
        railTotal={5}
        eyebrow="About"
        title={<>One company, <Accent>two kinds of work</Accent></>}
        intro={`${site.company} is an AI and technology solutions company based in ${site.contact.headquarters}. We teach applied technology in schools, and we build software that people use at work.`}
      />
      <Section tone="white" labelledBy="family-title">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader id="family-title" eyebrow="What we run" title={<>The Anvaddya <Accent>family</Accent></>} intro="Each part serves different people. They share the same standards and technology." />
          </div>
          <ul className="divide-y divide-[#2B1810]/12 border-y border-[#2B1810]/12 lg:col-span-7">
            {family.map((f) => (
              <li key={f.href}>
                <Link href={f.href} className="group flex items-center justify-between gap-6 py-6">
                  <span>
                    <span className="block text-xl font-bold tracking-tight group-hover:text-[#D94B06]">{f.name}</span>
                    <span className="mt-1 block text-base text-[#6A625C]">{f.body}</span>
                  </span>
                  <ArrowRight className="h-5 w-5 shrink-0 text-[#D94B06] transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>
      <Section tone="froth" labelledBy="principles-title">
        <SectionHeader id="principles-title" eyebrow="What we hold to" title={<>Four <Accent>promises</Accent></>} className="mb-12" />
        <dl className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {principles.map((p) => (
            <div key={p.title}>
              <dt className="text-2xl font-bold tracking-tight">{p.title}</dt>
              <dd className="mt-2 max-w-xl text-base leading-relaxed text-[#5B524C]">{p.body}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section tone="cream" labelledBy="how-title">
        <SectionHeader id="how-title" eyebrow="How we work" title={<>Start small, <Accent>prove it</Accent>, grow</>} className="mb-12" />
        <StepRow steps={workingSteps} />
        <div className="mt-12 flex flex-col gap-6 border-t border-[#2B1810]/12 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[#6A625C]">
            Technology partner
            <span className="mt-1 block text-2xl font-bold tracking-tight text-[#2B1810]">{technologyPartner.name}</span>
          </p>
          <PillLink href={cta.mentor.href} variant="outline">
            {cta.mentor.label}
          </PillLink>
        </div>
      </Section>
      <ClosingCta title={<>Work <Accent>with us</Accent></>} body="Schools, organisations, mentors and partners are all welcome." href={cta.company.href} label={cta.company.label} />
    </div>
  );
}
