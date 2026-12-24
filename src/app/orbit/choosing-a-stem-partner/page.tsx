import type { Metadata } from "next";
import { Accent, PillLink, Section } from "@/components/company/ui";
import { JsonLd } from "@/components/JsonLd";
import { RelatedPages } from "@/components/RelatedPages";
import { SchoolPartnershipCta } from "@/components/cta/SchoolPartnershipCta";
import { SectionHeader } from "@/components/layouts/Motion";
import { SubpageHero } from "@/components/layouts/SubpageHero";
import { cta, site } from "@/content/site";
import { cbse, guideDates, options, questions, shortAnswer, warnings } from "@/content/stemGuide";
import { pageMetadata } from "@/lib/metadata";

const path = "/orbit/choosing-a-stem-partner";
const title = "How to Choose a STEM, Robotics and AI Company for Your School";
const description =
  "A guide for Indian schools: lab or programme, seven questions to ask any provider, warning signs, and what the CBSE AI curriculum for Classes 3 to 8 asks for.";

export const metadata: Metadata = pageMetadata({ title, description, path });

const link = "font-semibold text-[#B93F04] underline underline-offset-4 hover:text-[#2B1810]";

export default function StemPartnerGuidePage() {
  return (
    <div className="bg-[#FCFBF8] text-[#2B1810]">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: title,
          description,
          url: `${site.url}${path}`,
          mainEntityOfPage: `${site.url}${path}`,
          image: `${site.url}/opengraph-image`,
          inLanguage: "en-IN",
          datePublished: guideDates.published,
          dateModified: guideDates.updated,
          author: { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.company, url: site.url },
          publisher: { "@id": `${site.url}/#organization` },
        }}
      />
      <SubpageHero
        crumbs={[{ label: "Choosing a STEM Partner", href: path }]}
        railIndex={3}
        railTotal={4}
        eyebrow="Guide for principals and school directors"
        title={<>How to choose a STEM, robotics and AI company <Accent>for your school</Accent></>}
        intro={shortAnswer}
      />

      <Section tone="white" labelledBy="options-title">
        <SectionHeader id="options-title" eyebrow="Start here" title={<>Four kinds of provider, <Accent>four different results</Accent></>} intro="Many schools compare prices before deciding what they are buying. Settle this first." className="mb-12" />
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-labelledby="options-title">
          <table className="w-full min-w-[46rem] border-collapse text-left text-base">
            <thead>
              <tr className="border-b-2 border-[#F45A0A]">
                {["Option", "What you get", "Suits", "Check before you sign"].map((h) => <th key={h} scope="col" className="py-4 pr-6 font-bold">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {options.map((o) => (
                <tr key={o.type} className="border-b border-[#2B1810]/12 align-top">
                  <th scope="row" className="py-5 pr-6 text-lg font-bold tracking-tight">{o.type}</th>
                  <td className="py-5 pr-6 text-[#5B524C]">{o.get}</td>
                  <td className="py-5 pr-6 text-[#5B524C]">{o.suits}</td>
                  <td className="py-5 text-[#5B524C]">{o.check}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section tone="cream" labelledBy="questions-title">
        <SectionHeader id="questions-title" eyebrow="Before you decide" title={<>Seven questions to ask <Accent>any provider</Accent></>} intro="Including us." className="mb-12" />
        <ol className="grid gap-x-12 gap-y-10 lg:grid-cols-2">
          {questions.map((x, i) => (
            <li key={x.q} className="border-t border-[#2B1810]/15 pt-5">
              <h3 className="text-xl font-bold tracking-tight sm:text-2xl">{i + 1}. {x.q}</h3>
              <p className="mt-2 max-w-xl text-base leading-relaxed text-[#5B524C]">{x.a}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="froth" labelledBy="cbse-title">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 id="cbse-title" className="text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl">What the CBSE AI curriculum asks for</h2>
            <ul className="mt-6 list-disc space-y-4 pl-5 text-base leading-relaxed text-[#4E4A46]">
              {cbse.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <p className="mt-6 text-base leading-relaxed text-[#4E4A46]">{cbse.note}</p>
            <p className="mt-6 text-sm text-[#4E4A46]">Official sources:</p>
            <ul className="mt-2 space-y-2 text-sm">
              {cbse.sources.map((s) => <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" className={link}>{s.label}</a></li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-3xl font-bold leading-[1.08] tracking-tight sm:text-4xl">Warning signs</h2>
            <ul className="mt-6 divide-y divide-[#2B1810]/15 border-y border-[#2B1810]/15 text-lg font-semibold">
              {warnings.map((w) => <li key={w} className="py-4">{w}</li>)}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="white" labelledBy="orbit-fit-title">
        <div className="max-w-3xl">
          <h2 id="orbit-fit-title" className="text-3xl font-bold leading-[1.08] tracking-tight sm:text-5xl">Where Anvaddya Orbit <Accent>fits</Accent></h2>
          <p className="mt-6 text-base leading-relaxed text-[#5B524C] sm:text-lg">
            We wrote this guide, and we run one of these options. Anvaddya Orbit is a year-round STEM, robotics and AI programme for Classes 1 to 12. Our facilitators run it on your campus for two hours a week, in co-curricular time.
          </p>
          <p className="mt-4 text-base leading-relaxed text-[#5B524C] sm:text-lg">
            It suits a school that wants regular hands-on work without adding to its teachers&apos; load. If you only need equipment for a lab your own teachers will run, a lab supplier is a better choice.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <PillLink href={cta.primary.href}>{cta.primary.label}</PillLink>
            <PillLink href={cta.programme.href} variant="outline">{cta.programme.label}</PillLink>
          </div>
          <p className="mt-8 text-sm text-[#6A625C]">Written by Anvaddya, Greater Noida. Last updated 24 December 2026.</p>
        </div>
      </Section>

      <RelatedPages from="guide" />
      <SchoolPartnershipCta />
    </div>
  );
}
