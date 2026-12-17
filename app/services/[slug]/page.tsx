import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getService, services } from "@/content/services";
import { getMethod } from "@/content/methods";
import { getFaqs } from "@/content/faq";
import { getProduct } from "@/content/products";
import { PageHero, Container } from "@/components/layout/page-hero";
import { QuoteCta } from "@/components/layout/quote-cta";
import { FaqList } from "@/components/home/faq";
import { ServiceRail, ServiceGallery } from "./service-client";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  return s ? { title: s.name, description: s.short } : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();
  const products = s.products.map(getProduct).filter(Boolean) as NonNullable<ReturnType<typeof getProduct>>[];
  const methods = s.methods.map(getMethod).filter(Boolean) as NonNullable<ReturnType<typeof getMethod>>[];
  const idx = services.findIndex((x) => x.slug === s.slug);
  const next = services[(idx + 1) % services.length];

  return (
    <>
      <PageHero eyebrow={`//services · ${String(idx + 1).padStart(2, "0")}`} title={s.name} intro={s.intro} word={s.name.split(" ").pop()} />

      <section aria-label={`${s.name} on the rail`} className="relative">
        <ServiceRail products={products} />
      </section>

      <Container className="grid gap-16 py-24 lg:grid-cols-2">
        <div>
          <p className="label text-muted">//fabric & gsm</p>
          <h2 className="font-display mt-3 text-5xl">What it&apos;s made of.</h2>
          <div className="mt-8 overflow-x-auto rounded-2xl border border-line">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead className="bg-surface font-mono text-xs text-muted">
                <tr>
                  <th className="p-4 font-normal">Fabric</th>
                  <th className="p-4 font-normal">GSM</th>
                  <th className="p-4 font-normal">Colours</th>
                  <th className="p-4 font-normal">Best for</th>
                </tr>
              </thead>
              <tbody>
                {s.fabrics.map((f) => (
                  <tr key={f.fabric + f.gsm} className="border-t border-line">
                    <td className="p-4 font-medium">{f.fabric}</td>
                    <td className="p-4 font-mono">{f.gsm}</td>
                    <td className="p-4">{f.colours}</td>
                    <td className="p-4 text-fg/70">{f.bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div>
          <p className="label text-muted">//pricing tiers</p>
          <h2 className="font-display mt-3 text-5xl">Per piece, roughly.</h2>
          <ul className="mt-8 divide-y divide-line rounded-2xl border border-line">
            {s.pricing.map((p) => (
              <li key={p.qty} className="flex items-center justify-between p-4">
                <span className="font-mono text-sm">{p.qty} pcs</span>
                <span className="font-display text-3xl text-accent">{p.price}</span>
              </li>
            ))}
          </ul>
          <p className="label mt-3 text-muted">placeholder prices · one-colour logo · GST extra · mockups free</p>
        </div>
      </Container>

      <Container className="pb-24">
        <p className="label text-muted">//recommended methods</p>
        <h2 className="font-display mt-3 text-5xl">How we&apos;d decorate it.</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {methods.map((m, i) => (
            <li key={m.id}>
              <Link href={`/methods#${m.id}`} className="group block h-full rounded-2xl border border-line p-6 transition-colors hover:border-accent">
                <span className="font-mono text-xs text-muted">0{i + 1}</span>
                <h3 className="font-display mt-3 text-3xl group-hover:text-accent">{m.name}</h3>
                <p className="mt-2 text-sm text-fg/70">{m.short}</p>
              </Link>
            </li>
          ))}
        </ul>
      </Container>

      <Container className="pb-24">
        <p className="label text-muted">//gallery</p>
        <h2 className="font-display mt-3 text-5xl">Recent {s.name.toLowerCase()}.</h2>
        <ServiceGallery kind={s.kind} color={s.color} accent={s.accent} backColor={s.backColor} />
      </Container>

      <Container className="grid gap-10 pb-12 lg:grid-cols-[1fr_2fr]">
        <div>
          <p className="label text-muted">//related questions</p>
          <h2 className="font-display mt-3 text-5xl">Good to know.</h2>
        </div>
        <FaqList items={getFaqs(s.faqs)} />
      </Container>

      <QuoteCta title={`Let's make your ${s.name.toLowerCase().replace("custom ", "")}.`} />

      <Container className="pb-20">
        <Link href={`/services/${next.slug}`} className="group flex items-center justify-between border-t border-line pt-8">
          <span className="label text-muted">//next service</span>
          <span className="font-display text-4xl transition-colors group-hover:text-accent sm:text-6xl">{next.name} →</span>
        </Link>
      </Container>
    </>
  );
}
