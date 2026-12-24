import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ClosingCta, Accent, PillLink, Section } from "@/components/company/ui";
import { ProductCards } from "@/components/company/ProductCards";
import { SectionHeader } from "@/components/layouts/Motion";
import { MentorNetworkShowcase } from "@/components/mentors/MentorNetworkShowcase";
import { technologyPartner } from "@/content/company";
import { orbitBenefits, orbitFacts } from "@/content/orbit";
import { industries } from "@/content/solutions";
import { cta, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { photoOr } from "@/lib/publicFiles";

export const metadata: Metadata = pageMetadata({
  title: "Anvaddya | STEM Education and AI Technology Company",
  description: site.description,
  path: "/",
});

const orbitImages = ["/domains/3d-fabrication.jpg", "/explore/technology.jpg", photoOr("13-orbit-mentor", "/explore/for-schools.jpg"), photoOr("12-orbit-expo", "/explore/events.jpg")];

export default function HomePage() {
  return (
    <>
      <section className="border-b border-[#2B1810]/10 bg-[#FCFBF8] pb-14 pt-10 sm:pb-20 sm:pt-16">
        <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <h1 className="text-balance text-[2.6rem] font-bold leading-[1.04] tracking-tight text-[#2B1810] sm:text-6xl lg:col-span-8 xl:text-[4.75rem]">
              AI and technology that people <Accent>learn from and work with</Accent>
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[#6A625C] sm:text-lg lg:col-span-4">
              Anvaddya teaches applied technology in schools and builds software for organisations. Both start with a real problem.
            </p>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-12">
            <Link
              href="/orbit"
              className="group relative flex min-h-[24rem] flex-col justify-end overflow-hidden rounded-3xl bg-[#2B1810] p-7 text-white sm:p-10 lg:col-span-7 lg:min-h-[28rem]"
            >
              <Image
                src={photoOr("11-orbit-hero", photoOr("00-orbit-main", "/explore/the-programme.jpg"))}
                alt=""
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-[#1C100B] via-[#1C100B]/75 to-[#1C100B]/10" />
              <span className="relative text-sm font-semibold text-[#FFB48A]">Education</span>
              <span className="relative mt-2 text-3xl font-bold tracking-tight sm:text-5xl">Anvaddya Orbit</span>
              <span className="relative mt-3 max-w-lg text-base leading-relaxed text-[#F3E8DA]">
                An applied STEM and innovation programme inside your school, from Class 1 to Class 12.
              </span>
              <span className="relative mt-6 inline-flex items-center gap-2 font-semibold">
                Explore Orbit <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
            <Link
              href="/solutions"
              className="group flex flex-col overflow-hidden rounded-3xl border border-[#2B1810]/12 bg-[#E9D8C0]/45 transition-colors hover:border-[#F45A0A] lg:col-span-5"
            >
              <span className="relative block min-h-52 flex-1">
                <Image src={photoOr("14-solutions-team", "/domains/electronics-iot.jpg")} alt="" fill priority sizes="(max-width: 1024px) 100vw, 40vw" className="object-cover" />
              </span>
              <span className="block p-7 sm:p-8">
                <span className="text-sm font-semibold text-[#B93F04]">Solutions</span>
                <span className="mt-2 block text-3xl font-bold tracking-tight text-[#2B1810]">AI and software for organisations</span>
                <span className="mt-3 block text-base leading-relaxed text-[#5B524C]">AI, automation, data, IoT and cloud systems for six industries.</span>
                <span className="mt-6 inline-flex items-center gap-2 font-semibold text-[#2B1810] group-hover:text-[#B93F04]">
                  See solutions <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      <Section tone="dark" labelledBy="orbit-title">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 id="orbit-title" className="text-3xl font-bold leading-[1.08] tracking-tight sm:text-5xl">
              Students learn it by <Accent>building it</Accent>
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#E9D8C0] sm:text-lg">
              Orbit runs inside your school, beside the academics you already teach.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <PillLink href={cta.programme.href}>{cta.programme.label}</PillLink>
              <PillLink href={cta.primary.href} variant="light">
                {cta.primary.label}
              </PillLink>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-x-8 gap-y-8 lg:col-span-5">
            {orbitFacts.map((f) => (
              <div key={f.label} className="flex flex-col-reverse border-t border-white/20 pt-4">
                <dt className="mt-1 text-sm text-[#E9D8C0]">{f.label}</dt>
                <dd className="text-2xl font-bold sm:text-3xl tracking-tight">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {orbitBenefits.map((b, i) => (
            <li key={b.title}>
              <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl">
                <Image src={orbitImages[i]} alt="" fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover" />
              </span>
              <h3 className="mt-4 text-lg font-bold">{b.title}</h3>
              <p className="mt-1 text-sm text-[#E9D8C0]">{b.body}</p>
            </li>
          ))}
        </ul>
      </Section>

      <MentorNetworkShowcase />

      <Section tone="white" labelledBy="products-title">
        <SectionHeader
          id="products-title"
          eyebrow="Products"
          title={
            <>
              Software we build <Accent>and run</Accent>
            </>
          }
          className="mb-12"
        />
        <ProductCards />
      </Section>

      <Section tone="cream" labelledBy="solutions-title">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader
              id="solutions-title"
              eyebrow="Solutions"
              title={
                <>
                  Have a problem of <Accent>your own?</Accent>
                </>
              }
              intro="We build AI, data and IoT systems for six industries, starting from how each one actually operates."
            />
            <div className="mt-8">
              <PillLink href="/solutions" variant="outline">
                See how we work
              </PillLink>
            </div>
            <p className="mt-10 border-t border-[#2B1810]/12 pt-6 text-sm text-[#6A625C]">
              Technology partner
              <span className="mt-1 block text-2xl font-bold tracking-tight text-[#2B1810]">{technologyPartner.name}</span>
            </p>
          </div>
          <ul className="divide-y divide-[#2B1810]/12 border-y border-[#2B1810]/12 lg:col-span-7">
            {industries.map((s) => (
              <li key={s.id}>
                <Link href={`/solutions#${s.id}`} className="group flex items-center justify-between gap-6 py-5">
                  <span>
                    <span className="block text-2xl font-bold tracking-tight text-[#2B1810] group-hover:text-[#D94B06]">{s.title}</span>
                    <span className="mt-2 block text-base text-[#6A625C]">{s.summary}</span>
                  </span>
                  <ArrowRight className="h-5 w-5 shrink-0 text-[#D94B06] transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <ClosingCta
        title={
          <>
            Bring us a school, a team <Accent>or a problem</Accent>
          </>
        }
        body="Tell us what you want to do. We will reply by email and arrange a conversation."
        href={cta.company.href}
        label={cta.company.label}
      />
    </>
  );
}
