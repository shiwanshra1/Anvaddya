import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { notFound } from "next/navigation";
import { Check, Download, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ClosingCta, Accent, PillLink } from "@/components/company/ui";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/content/site";
import { products } from "@/content/company";
import { productPages } from "@/content/productPages";
import { appDownload, generatedPhoto } from "@/lib/publicFiles";
import { pageMetadata } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };
type Screen = { src: string; alt: string; width: number; height: number };

export const dynamicParams = false;
export const generateStaticParams = () => products.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) return {};
  return pageMetadata({ title: p.searchTitle, description: p.summary, path: `/products/${p.slug}` });
}

const Wrap = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div className={`mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12 ${className}`}>{children}</div>
);

const Phone = ({ screen, className = "", eager }: { screen: Screen; className?: string; eager?: boolean }) => (
  <div className={`overflow-hidden rounded-[2rem] border-[6px] border-[#17131f] bg-[#17131f] ${className}`}>
    <img src={screen.src} alt={screen.alt} width={screen.width} height={screen.height} loading={eager ? "eager" : "lazy"} className="aspect-[9/17] w-full rounded-[1.55rem] object-cover object-top" />
  </div>
);

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) notFound();
  const c = productPages[p.slug];
  const demo = `/contact?type=demo&product=${encodeURIComponent(p.name)}`;
  const apk = c.app ? appDownload(c.app.file) : null;
  const heroPhoto = generatedPhoto(c.heroPhoto.id);
  const photos = c.photos.flatMap((x) => { const src = generatedPhoto(x.id); return src ? [{ ...x, src }] : []; });
  // A hero photo stands alone, so its phone screens move to the gallery.
  const gallery = heroPhoto ? [...c.heroScreens, ...c.gallery] : c.gallery;
  const theme = { "--deep": c.theme.deep, "--accent": c.theme.accent, "--soft": c.theme.soft, "--glow": c.theme.glow } as CSSProperties;
  const themed = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-85";

  return (
    <div style={theme} className="bg-[#FCFBF8] text-[#2B1810]">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: p.name,
          description: p.summary,
          applicationCategory: p.slug === "one" ? "EducationalApplication" : "BusinessApplication",
          operatingSystem: "Android",
          url: `${site.url}/products/${p.slug}`,
          image: `${site.url}/apps/${p.slug}/icon.webp`,
          featureList: p.features.map((f) => f.title),
          publisher: { "@id": `${site.url}/#organization` },
        }}
      />
      <Wrap className="py-5">
        <Breadcrumbs trail={[{ label: "Products", href: "/products" }, { label: p.name, href: `/products/${p.slug}` }]} />
      </Wrap>

      <section className="relative overflow-hidden bg-[var(--deep)] text-white">
        {heroPhoto && (
          <>
            <img src={heroPhoto} alt={c.heroPhoto.alt} width={1344} height={756} className="aspect-video w-full object-cover object-right lg:absolute lg:inset-0 lg:aspect-auto lg:h-full" />
            <span aria-hidden="true" className="absolute inset-0 hidden bg-[linear-gradient(90deg,var(--deep)_28%,color-mix(in_srgb,var(--deep)_84%,transparent)_48%,transparent_72%)] lg:block" />
          </>
        )}
        <Wrap className={`relative grid items-center gap-12 py-14 lg:grid-cols-12 ${heroPhoto ? "lg:min-h-[38rem] lg:py-24" : "lg:py-20"}`}>
          <div className={heroPhoto ? "lg:col-span-6" : "lg:col-span-7"}>
            <p className="flex items-center gap-3 text-lg font-bold">
              <img src={`/apps/${p.slug}/icon.webp`} alt="" width={48} height={48} className="h-12 w-12 rounded-xl" />
              {p.name}
            </p>
            <h1 className="mt-6 text-4xl font-bold leading-[1.06] tracking-tight sm:text-6xl">
              {p.headline} <span className="font-[family-name:var(--font-serif)] font-normal italic text-[var(--glow)]">{p.accent}</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">{p.summary}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {apk && (
                <a href="#download" className={`${themed} bg-[var(--glow)] text-[#17131f]`}>
                  <Download className="h-4 w-4" aria-hidden="true" /> Get the Android app
                </a>
              )}
              <PillLink href={demo} variant={apk ? "light" : "solid"}>Request a Demo</PillLink>
              <PillLink href={p.brochure} variant="light" download>Brochure (PDF)</PillLink>
            </div>
          </div>
          {!heroPhoto && (
            <div className="lg:col-span-5">
              {c.heroScreens.length ? (
                <div className="mx-auto flex max-w-md items-start justify-center gap-4 sm:gap-6">
                  {c.heroScreens.map((s, i) => <Phone key={s.src} screen={s} eager className={`w-1/2 max-w-[15rem] ${i ? "mt-12" : ""}`} />)}
                </div>
              ) : (
                <img src={p.photo} alt="" width={1152} height={864} className="aspect-[4/3] w-full rounded-3xl object-cover" />
              )}
            </div>
          )}
        </Wrap>
      </section>

      <section className="bg-[var(--soft)] py-10">
        <Wrap>
          <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {c.facts.map((f) => (
              <div key={f.value} className="flex flex-col-reverse justify-end border-l-2 border-[var(--accent)] pl-4">
                <dt className="mt-1 text-sm text-[#4E4A46]">{f.label}</dt>
                <dd className="text-lg font-bold tracking-tight">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Wrap>
      </section>

      <section aria-labelledby="features-title" className="py-16 sm:py-24">
        <Wrap>
          <h2 id="features-title" className="max-w-3xl text-3xl font-bold leading-[1.08] tracking-tight sm:text-5xl">
            Everything in {p.name}
          </h2>
          <div className={`mt-12 grid gap-6 ${c.heroScreens.length ? "lg:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
            {c.groups.map((g) => (
              <article key={g.title} className={`rounded-3xl bg-[var(--soft)] ${g.screen ? "grid overflow-hidden sm:grid-cols-[1fr_minmax(0,15rem)]" : ""}`}>
                <div className="p-7 sm:p-9">
                  <h3 className="text-2xl font-bold tracking-tight">{g.title}</h3>
                  <p className="mt-3 text-base leading-relaxed text-[#4E4A46]">{g.body}</p>
                  <ul className="mt-6 space-y-3">
                    {g.items.map((x) => (
                      <li key={x} className="flex gap-3 text-base font-medium">
                        <Check className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
                {g.screen && (
                  <div className="relative h-80 px-7 sm:h-auto sm:min-h-[25rem] sm:px-0">
                    <Phone screen={g.screen} className="mx-auto w-52 sm:absolute sm:left-0 sm:top-9" />
                  </div>
                )}
              </article>
            ))}
          </div>
          {photos.length > 0 && (
            <ul className={`mt-6 grid gap-6 ${{ 1: "", 2: "sm:grid-cols-2", 3: "sm:grid-cols-3" }[photos.length] ?? ""}`}>
              {photos.map((x) => (
                <li key={x.id}>
                  <img src={x.src} alt={x.alt} loading="lazy" className={`w-full rounded-3xl object-cover ${photos.length === 1 ? "aspect-[21/9]" : "aspect-[4/3]"}`} />
                </li>
              ))}
            </ul>
          )}
          {gallery.length > 0 && (
            <>
              <h2 className="mt-20 text-2xl font-bold tracking-tight sm:text-3xl">More screens</h2>
              <ul className={`mt-8 grid grid-cols-2 gap-5 sm:gap-8 ${gallery.length > 4 ? "lg:grid-cols-3 xl:grid-cols-6" : "lg:grid-cols-4"}`}>
                {gallery.map((s) => (
                  <li key={s.src}>
                    <Phone screen={s} className="mx-auto max-w-[15rem]" />
                    <p className="mt-3 text-center text-sm text-[#5B524C]">{s.alt}</p>
                  </li>
                ))}
              </ul>
            </>
          )}
          {c.note && <p className="mt-10 max-w-3xl text-sm leading-relaxed text-[#6A625C]">{c.note}</p>}
        </Wrap>
      </section>

      {c.app && apk && (
        <section id="download" aria-labelledby="download-title" className="scroll-mt-20 bg-[var(--deep)] py-16 text-white sm:py-24">
          <Wrap className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 id="download-title" className="text-3xl font-bold leading-[1.08] tracking-tight sm:text-5xl">
                Download {p.name} for Android
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">{c.app.login}</p>
              <a href={apk} download className={`${themed} mt-8 bg-[var(--glow)] text-base text-[#17131f]`}>
                <Download className="h-5 w-5" aria-hidden="true" /> Download the APK ({c.app.size})
              </a>
              <dl className="mt-8 grid max-w-xl gap-5 border-t border-white/20 pt-6 text-sm sm:grid-cols-2">
                <div><dt className="text-white/70">Version</dt><dd className="mt-1 font-semibold">{c.app.version}</dd></div>
                <div><dt className="text-white/70">Works on</dt><dd className="mt-1 font-semibold">{c.app.android}</dd></div>
              </dl>
            </div>
            <div>
              <h3 className="text-xl font-bold">How to install</h3>
              <ol className="mt-5 space-y-4 text-base leading-relaxed text-white/90">
                {["Download the file on your phone.", "Open it. If Android asks, allow your browser to install this app.", "Tap Install, then open the app."].map((s, i) => (
                  <li key={s} className="flex gap-4"><span className="font-bold text-[var(--glow)]">{i + 1}</span>{s}</li>
                ))}
              </ol>
              <div className="mt-8 flex gap-4 border-t border-white/20 pt-6">
                <ShieldCheck className="h-6 w-6 shrink-0 text-[var(--glow)]" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-white/85">{c.app.permissions} Install it only from this website.</p>
              </div>
              <details className="mt-5 text-sm text-white/85">
                <summary className="min-h-8 cursor-pointer font-semibold">Check the file (SHA-256)</summary>
                <code className="mt-2 block break-all">{c.app.sha256}</code>
              </details>
            </div>
          </Wrap>
        </section>
      )}

      <ClosingCta title={<>See {p.name} <Accent>working</Accent></>} body="Tell us about your team and we will arrange a demo." href={demo} label="Request a Demo" />
    </div>
  );
}
