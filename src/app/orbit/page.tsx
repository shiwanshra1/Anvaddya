import type { Metadata } from "next";
import { HeroSection } from "@/components/HeroSection";
import { Accent, PillLink, Section } from "@/components/company/ui";
import { SchoolPartnershipCta } from "@/components/cta/SchoolPartnershipCta";
import { TechnologyDomainsSection } from "@/components/domains/TechnologyDomainsSection";
import { SectionHeader } from "@/components/layouts/Motion";
import { MentorNetworkShowcase } from "@/components/mentors/MentorNetworkShowcase";
import { orbitAudiences, orbitBenefits, orbitFacts } from "@/content/orbit";
import { JsonLd } from "@/components/JsonLd";
import { cta, orbitBrochure, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { generatedPhoto } from "@/lib/publicFiles";

export const metadata: Metadata = pageMetadata({
  title: "STEM, Robotics and AI Programme for Schools | Anvaddya Orbit",
  description: "Anvaddya Orbit is a STEM, robotics and AI programme for Classes 1 to 12. Our facilitators run it on your campus, two hours a week, in co-curricular time.",
  path: "/orbit",
});

export default function OrbitPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${site.url}/orbit#service`,
          name: site.programme,
          serviceType: "STEM, robotics and AI programme for schools",
          description: site.programmeDescription,
          url: `${site.url}/orbit`,
          provider: { "@id": `${site.url}/#organization` },
          audience: { "@type": "EducationalAudience", educationalRole: "school", audienceType: "Schools, Classes 1 to 12" },
        }}
      />
      <HeroSection photo={generatedPhoto("00-orbit-main") ?? "/domains/3d-fabrication.jpg"} />

      <Section tone="dark" labelledBy="orbit-benefits-title">
        <h2 id="orbit-benefits-title" className="max-w-3xl text-3xl font-bold leading-[1.08] tracking-tight sm:text-5xl">
          Students do not need more content. They need <Accent>more experience.</Accent>
        </h2>
        <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-8 lg:grid-cols-4">
          {orbitFacts.map((f) => (
            <div key={f.label} className="flex flex-col-reverse border-t border-white/20 pt-4">
              <dt className="mt-1 text-sm text-[#E9D8C0]">{f.label}</dt>
              <dd className="text-2xl font-bold tracking-tight sm:text-3xl">{f.value}</dd>
            </div>
          ))}
        </dl>
        <ul className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {orbitBenefits.map((b) => (
            <li key={b.title} className="border-l-2 border-[#F45A0A] pl-5">
              <h3 className="text-xl font-bold tracking-tight">{b.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-[#E9D8C0]">{b.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <TechnologyDomainsSection />
      <MentorNetworkShowcase />

      <Section tone="white" labelledBy="orbit-audience-title">
        <SectionHeader id="orbit-audience-title" eyebrow="Who it helps" title={<>Good for the <Accent>whole school</Accent></>} className="mb-12" />
        <ul className="grid gap-10 lg:grid-cols-3">
          {orbitAudiences.map((a) => (
            <li key={a.title} className="border-t-2 border-[#F45A0A] pt-5">
              <h3 className="text-2xl font-bold tracking-tight text-[#2B1810]">{a.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-[#6A625C]">{a.body}</p>
            </li>
          ))}
        </ul>
        <div className="mt-12 flex flex-wrap gap-3">
          <PillLink href={cta.schools.href}>{cta.schools.label}</PillLink>
          <PillLink href={orbitBrochure} variant="outline" download>
            Download the brochure (PDF)
          </PillLink>
        </div>
      </Section>

      <SchoolPartnershipCta />
    </>
  );
}
