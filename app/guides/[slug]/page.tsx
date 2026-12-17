import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getGuide, guides } from "@/content/guides";
import { PageHero, Container } from "@/components/layout/page-hero";
import { QuoteCta } from "@/components/layout/quote-cta";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = getGuide(slug);
  return g ? { title: g.title, description: g.dek } : {};
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = getGuide(slug);
  if (!g) notFound();
  const others = guides.filter((x) => x.slug !== g.slug);
  return (
    <>
      <PageHero eyebrow={`//guide · ${g.readTime} read`} title={g.title} intro={g.dek} />
      <Container className="grid gap-12 pb-24 lg:grid-cols-[1fr_2.2fr]">
        <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
          <p className="label text-muted">//on this page</p>
          <ol className="mt-3 space-y-2 text-sm">
            {g.sections.map((s, i) => (
              <li key={s.heading}>
                <a href={`#s-${i}`} className="text-fg/70 hover:text-accent">
                  {s.heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <article className="max-w-3xl">
          {g.sections.map((s, i) => (
            <section key={s.heading} id={`s-${i}`} className="scroll-mt-28 border-t border-line py-10 first:border-t-0 first:pt-0">
              <h2 className="font-display text-4xl sm:text-5xl">{s.heading}</h2>
              {s.body.map((p, j) => (
                <p key={j} className="mt-4 text-lg leading-relaxed text-fg/80">
                  {p}
                </p>
              ))}
              {s.table && (
                <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
                  <table className="w-full min-w-[420px] text-left text-sm">
                    <thead className="bg-surface font-mono text-xs text-muted">
                      <tr>
                        {s.table.head.map((h, k) => (
                          <th key={k} className="p-3 font-normal">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {s.table.rows.map((r, k) => (
                        <tr key={k} className="border-t border-line">
                          {r.map((c, l) => (
                            <td key={l} className={l === 0 ? "p-3 font-medium" : "p-3 text-fg/75"}>
                              {c}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          ))}
        </article>
      </Container>
      <Container className="pb-10">
        <p className="label text-muted">//more guides</p>
        <ul className="mt-4 grid gap-4 sm:grid-cols-3">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/guides/${o.slug}`} className="block rounded-2xl border border-line p-5 transition-colors hover:border-accent hover:text-accent">
                <span className="font-display text-2xl">{o.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
      <QuoteCta />
    </>
  );
}
