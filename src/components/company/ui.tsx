import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

/** Shared pieces for the company pages, matching the Orbit pages' type, colours and spacing. */

export const Accent = ({ children }: { children: ReactNode }) => (
  <span className="font-[family-name:var(--font-serif)] font-normal italic text-[#F45A0A]">{children}</span>
);

export function Section({ children, tone = "cream", id, labelledBy }: { children: ReactNode; tone?: "cream" | "white" | "dark" | "froth"; id?: string; labelledBy?: string }) {
  const bg = { cream: "bg-[#FCFBF8]", white: "bg-white", dark: "bg-[#2B1810] text-[#FCFBF8]", froth: "bg-[#E9D8C0]/40" }[tone];
  return (
    <section id={id} aria-labelledby={labelledBy} className={`relative overflow-hidden border-b border-[#2B1810]/10 py-16 sm:py-24 ${bg}`}>
      <div className="relative z-10 mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">{children}</div>
    </section>
  );
}

export function PillLink({ href, children, variant = "solid", download }: { href: string; children: ReactNode; variant?: "solid" | "outline" | "light"; download?: boolean }) {
  const look = {
    solid: "border-[#D94B06] bg-[#D94B06] text-white hover:bg-[#B93F04]",
    outline: "border-[#2B1810]/25 bg-white text-[#2B1810] hover:border-[#F45A0A] hover:text-[#D94B06]",
    light: "border-white/40 bg-transparent text-white hover:bg-white/10",
  }[variant];
  const className = `group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-semibold transition-colors ${look}`;
  if (download) {
    return (
      <a href={href} download className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
    </Link>
  );
}

export function StepRow({ steps }: { steps: readonly { title: string; body: string }[] }) {
  return (
    <ol className={`grid gap-px overflow-hidden rounded-2xl border border-[#2B1810]/12 bg-[#2B1810]/12 ${{ 3: "lg:grid-cols-3", 5: "lg:grid-cols-5" }[steps.length] ?? "sm:grid-cols-2 lg:grid-cols-4"}`}>
      {steps.map((s, i) => (
        <li key={s.title} className="bg-white p-6 sm:p-7">
          <span className="font-mono text-sm font-bold text-[#D94B06]">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="mt-4 text-xl font-bold tracking-tight text-[#2B1810]">{s.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#6A625C]">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}

export function ClosingCta({ title, body, href, label }: { title: ReactNode; body: string; href: string; label: string }) {
  return (
    <section className="bg-[#2B1810] py-16 text-[#FCFBF8] sm:py-24">
      <div className="mx-auto flex w-full max-w-[1720px] flex-col gap-8 px-4 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-12">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold leading-[1.08] tracking-tight sm:text-5xl">{title}</h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#E9D8C0] sm:text-lg">{body}</p>
        </div>
        <PillLink href={href}>{label}</PillLink>
      </div>
    </section>
  );
}
