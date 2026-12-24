import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { products } from "@/content/company";

export function ProductCards() {
  return (
    <ul className="grid gap-6 lg:grid-cols-3">
      {products.map((p) => (
        <li key={p.slug}>
          <Link
            href={`/products/${p.slug}`}
            className="group flex h-full flex-col overflow-hidden rounded-3xl border border-[#2B1810]/12 bg-white transition-colors hover:border-[#F45A0A]"
          >
            <img src={p.photo} alt="" width={1152} height={864} loading="lazy" className="aspect-[4/3] w-full object-cover object-right" />
            <div className="flex flex-1 flex-col p-7">
              <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#D94B06]">{p.kind}</span>
              <h3 className="mt-2 text-2xl font-bold tracking-tight text-[#2B1810]">{p.name}</h3>
              <p className="mt-3 flex-1 text-base leading-relaxed text-[#6A625C]">{p.summary}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#2B1810] group-hover:text-[#D94B06]">
                See {p.name}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
