import type { Metadata } from "next";
import { Accent, ClosingCta, Section } from "@/components/company/ui";
import { ProductCards } from "@/components/company/ProductCards";
import { SubpageHero } from "@/components/layouts/SubpageHero";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Farming App, School Platform and Banquet CRM | Anvaddya",
  description: "Anvaddya Farms for farmers, Anvaddya One for schools and AtithiFlow for banquets, cafes and hotels.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <div className="bg-[#FCFBF8] text-[#2B1810]">
      <SubpageHero
        crumbs={[{ label: "Products", href: "/products" }]}
        railIndex={3}
        railTotal={5}
        eyebrow="Products"
        title={<>Three products, each for <Accent>one kind of work</Accent></>}
        intro="We build software for people who are rarely at a desk: farmers, teachers and event teams."
      />
      <Section tone="white">
        <ProductCards />
      </Section>
      <ClosingCta title={<>See one <Accent>working</Accent></>} body="Choose a product and we will arrange a demo." href="/contact?type=demo" label="Request a Demo" />
    </div>
  );
}
