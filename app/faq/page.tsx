import type { Metadata } from "next";
import { PageHero, Container } from "@/components/layout/page-hero";
import { QuoteCta } from "@/components/layout/quote-cta";
import { FaqList } from "@/components/home/faq";
import { faqs } from "@/content/faq";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Minimums, prices, lead times, payment terms, artwork formats, samples and shipping.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero eyebrow="//faq" title={"Questions,\nanswered."} intro="The things everyone asks before their first order. Can't find yours? WhatsApp us." word="FAQ" />
      <Container className="pb-24">
        <FaqList items={faqs} defaultOpen={null} />
      </Container>
      <QuoteCta />
    </>
  );
}
