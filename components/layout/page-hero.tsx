"use client";

import { TextReveal } from "@/components/motion/text-reveal";
import { OutlineWord } from "@/components/motion/parallax";
import { useIntroReady } from "@/components/motion/use-intro-ready";
import { FadeUp } from "@/components/motion/text-reveal";

export function PageHero({
  eyebrow,
  title,
  intro,
  word,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  word?: string;
  children?: React.ReactNode;
}) {
  const ready = useIntroReady();
  return (
    <section className="relative overflow-hidden pb-16 pt-32 sm:pt-40">
      {word && <OutlineWord word={word} className="top-16" size="clamp(6rem,24vw,24rem)" />}
      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <p className="label text-muted">{eyebrow}</p>
        <TextReveal as="h1" trigger={ready} text={title} className="font-display mt-4 max-w-6xl text-[clamp(3rem,8vw,8rem)]" />
        {intro && (
          <FadeUp delay={0.3}>
            <p className="mt-8 max-w-2xl text-lg text-fg/75 sm:text-xl">{intro}</p>
          </FadeUp>
        )}
        {children}
      </div>
    </section>
  );
}

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 ${className}`}>{children}</div>;
}
