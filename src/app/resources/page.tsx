import type { Metadata } from "next";
import { Download as DownloadIcon } from "lucide-react";
import { Accent, ClosingCta, Section } from "@/components/company/ui";
import { SubpageHero } from "@/components/layouts/SubpageHero";
import { downloads } from "@/content/company";
import { cta } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Brochures and Catalogue | Anvaddya",
  description: "Download brochures for Anvaddya Orbit, our products and our solutions, or the full catalogue.",
  path: "/resources",
});

const cover = (file: string) => file.replace("/downloads/", "/downloads/covers/").replace(".pdf", ".jpg");

export default function ResourcesPage() {
  return (
    <div className="bg-[#FCFBF8] text-[#2B1810]">
      <SubpageHero
        crumbs={[{ label: "Brochures", href: "/resources" }]}
        railIndex={4}
        railTotal={5}
        eyebrow="Resources"
        title={<>Brochures to read <Accent>and share</Accent></>}
        intro="Every file is a PDF sized for A4, so you can send it on WhatsApp or print it."
      />
      <Section tone="white">
        <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {downloads.map((d) => (
            <li key={d.file}>
              <a href={d.file} download className="group block">
                <span className="block rounded-2xl bg-[#E9D8C0]/45 p-6 transition-colors group-hover:bg-[#E9D8C0]/80">
                  <img src={cover(d.file)} alt="" width={420} height={594} loading="lazy" className="mx-auto h-auto w-full max-w-[15rem] border border-[#2B1810]/10 bg-white" />
                </span>
                <span className="mt-5 block text-sm text-[#6A625C]">For {d.audience.charAt(0).toLowerCase() + d.audience.slice(1)}</span>
                <span className="mt-1 block text-2xl font-bold tracking-tight group-hover:text-[#D94B06]">{d.title}</span>
                <span className="mt-2 block text-base leading-relaxed text-[#6A625C]">{d.summary}</span>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">
                  <DownloadIcon className="h-4 w-4 text-[#D94B06]" aria-hidden="true" />
                  Download PDF, {d.pages} {d.pages === 1 ? "page" : "pages"}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Section>
      <ClosingCta title={<>Need something <Accent>more specific?</Accent></>} body="Ask us for a proposal written for your school or organisation." href={cta.company.href} label={cta.company.label} />
    </div>
  );
}
