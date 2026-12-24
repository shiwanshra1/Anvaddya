import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, ArrowRight, HelpCircle } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquiryForm } from "@/components/EnquiryForm";
import { SectionHeader } from "@/components/layouts/Motion";
import { ColorInvertStepGrid, type StepProcessItem } from "@/components/layouts/CardLayouts";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

const contactSteps = [
  { title: "Tell us the need", body: "Send the form with a few lines about your school, organisation or idea." },
  { title: "Talk it through", body: "We reply by email and arrange a conversation about fit, timing and scope." },
  { title: "Agree a plan", body: "You get a written plan with what we will do, when, and what it needs from you." },
];

export const metadata: Metadata = pageMetadata({
  title: "Contact Anvaddya | School Partnerships and Projects",
  description:
    "Talk to Anvaddya about a school partnership, a business solution, a product demo or becoming a mentor.",
  path: "/contact",
});

export default function ContactPage() {
  const nextSteps: StepProcessItem[] = contactSteps.map((s) => ({
    title: s.title,
    body: s.body,
    tag: "Next",
  }));

  return (
    <div className="bg-[#FCFBF8] text-[#2B1810]">
      {/* HERO & ENQUIRY WORKSPACE */}
      <section className="relative overflow-hidden bg-[#FCFBF8] pt-8 pb-16 sm:pt-12 sm:pb-24 border-b border-[#2B1810/12]">
        {/* Coordinate Blueprint Grid */}
        <div className="pointer-events-none absolute inset-0 z-0 select-none overflow-hidden opacity-35" aria-hidden="true">
          <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="contact-grid" width="60" height="60" patternUnits="userSpaceOnUse">
                <circle cx="30" cy="30" r="0.75" fill="#2B1810" fillOpacity="0.22" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#contact-grid)" />
          </svg>
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
          <div className="flex items-stretch gap-6 lg:gap-10">
            {/* Far-Left Vertical Rail */}
            <div className="hidden lg:flex w-12 shrink-0 flex-col justify-between py-2 border-r border-[#2B1810/12]/70 pr-4 select-none">
              <div className="flex flex-col items-center gap-2.5 font-mono text-xs">
                {Array.from({ length: 10 }, (_, idx) => idx + 1).map((n) => (
                  <span
                    key={n}
                    className={n === 10 ? "font-bold text-[#F45A0A]" : "text-[#6A625C]"}
                  >
                    {String(n).padStart(2, "0")}
                  </span>
                ))}
                <span className="h-5 w-[2px] bg-[#F45A0A]" aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-1 text-[0.62rem] font-mono tracking-widest text-[#6A625C]">
                <span>IDEAS</span>
                <span>PEOPLE</span>
                <span>TECH</span>
                <span>IMPACT</span>
              </div>
            </div>

            {/* Main Content Area: 2-Column Split */}
            <div className="flex-1">
              <div className="mb-6 sm:mb-8">
                <Breadcrumbs trail={[{ label: "Contact", href: "/contact" }]} />
              </div>

              <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 items-start">
                {/* Left Column: Context & Direct Contacts */}
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-2.5 mb-5 sm:mb-6">
                    <span className="h-1.5 w-1.5 bg-[#F45A0A]" aria-hidden="true" />
                    <span className="text-xs font-mono font-medium uppercase tracking-[0.16em] text-[#F45A0A]">
                      Contact
                    </span>
                    <span className="hidden sm:inline-block h-px w-10 bg-[#F45A0A]/30" aria-hidden="true" />
                  </div>

                  <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.06] tracking-[-0.03em] text-[#2B1810]">
                    Tell us what you want to{" "}
                    <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
                      build
                    </span>
                  </h1>

                  <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#6A625C]">
                    Schools, businesses, future mentors and anyone who wants to see a product: choose what this is about and we will reply by email.
                  </p>

                  {/* Direct Contact Channels */}
                  <div className="mt-10 space-y-3.5 border-t border-[#2B1810/12] pt-8">
                    <a
                      href={`mailto:${site.contact.email}`}
                      className="group flex items-center gap-3 rounded-xl border border-[#2B1810/12] bg-white p-4 transition-all hover:border-[#F45A0A] hover:shadow-[0_4px_16px_rgba(0,0,0,0.04)]"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FCFBF8] border border-[#2B1810/12] text-[#F45A0A] group-hover:border-[#F45A0A] transition-colors">
                        <Mail className="h-5 w-5" />
                      </span>
                      <div>
                        <span className="block text-[0.68rem] font-mono font-bold uppercase tracking-wider text-[#6A625C]">
                          Direct Email
                        </span>
                        <span className="text-sm font-semibold text-[#2B1810] group-hover:text-[#F45A0A] transition-colors">
                          {site.contact.email}
                        </span>
                      </div>
                    </a>

                    <div className="flex items-center gap-3 rounded-xl border border-[#2B1810/12] bg-white p-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FCFBF8] border border-[#2B1810/12] text-[#F45A0A]">
                        <MapPin className="h-5 w-5" />
                      </span>
                      <div>
                        <span className="block text-[0.68rem] font-mono font-bold uppercase tracking-wider text-[#6A625C]">
                          Headquarters
                        </span>
                        <span className="text-sm font-semibold text-[#2B1810]">
                          {site.contact.headquarters}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* FAQ Link */}
                  <div className="mt-6 flex items-center gap-2 text-xs sm:text-sm text-[#6A625C]">
                    <HelpCircle className="h-4 w-4 text-[#F45A0A]" />
                    <span>Have a question first?</span>
                    <Link
                      href="/orbit/faq"
                      className="font-semibold text-[#F45A0A] hover:text-[#D94B06] underline underline-offset-4 flex items-center gap-1"
                    >
                      <span>Read the FAQ</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>

                {/* Right Column: Interactive Form */}
                <div className="lg:col-span-7">
                  <EnquiryForm />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: WHAT HAPPENS NEXT — LAYOUT E: COLOR-INVERTING STEP CARDS */}
      <section className="py-16 sm:py-24 bg-white" aria-labelledby="next-steps-title">
        <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
          <SectionHeader
            id="next-steps-title"
            eyebrow="What Happens Next"
            title={
              <>
                From enquiry to{" "}
                <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
                  first step
                </span>
              </>
            }
            intro="The same three steps, whether you run a school or a business."
            className="mb-12"
          />

          <ColorInvertStepGrid items={nextSteps} columns={3} />
        </div>
      </section>
    </div>
  );
}
