import Link from "next/link";
import { ArrowUpRight, ArrowRight, LogIn } from "lucide-react";
import { cta } from "@/content/site";

export function HeroActions({ className = "" }: { className?: string }) {
  return (
    <div className={`hero-actions flex flex-wrap items-center gap-3.5 sm:gap-4 ${className}`}>
      {/* Primary CTA: Anvaddya Orange Pill */}
      <Link
        href={cta.primary.href}
        className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#F45A0A] bg-[#F45A0A] px-6 sm:px-7 py-3 sm:py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#D94B06] hover:border-[#D94B06] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#F45A0A] focus:ring-offset-2"
      >
        <span>Discuss a School Partnership</span>
        <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>

      {/* Secondary CTA: Espresso Outline Pill */}
      <Link
        href={cta.schools.href}
        className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#2B1810] bg-transparent px-6 sm:px-7 py-3 sm:py-3.5 text-sm font-semibold text-[#2B1810] transition-all duration-150 hover:bg-[#2B1810] hover:text-[#FCFBF8] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#2B1810] focus:ring-offset-2"
      >
        <span>See Orbit for Schools</span>
        <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1" />
      </Link>

      {/* Existing schools, staff, parents and students: the Orbit One web app */}
      <a
        href={cta.login.href}
        className="inline-flex min-h-12 items-center gap-2 px-2 text-sm font-semibold text-[#2B1810] underline decoration-[#F45A0A] decoration-2 underline-offset-4 hover:text-[#D94B06]"
      >
        <LogIn className="h-4 w-4" aria-hidden="true" />
        {cta.login.label}
      </a>
    </div>
  );
}
