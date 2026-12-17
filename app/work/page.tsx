import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { QuoteCta } from "@/components/layout/quote-cta";
import { WorkGrid } from "./work-grid";

export const metadata: Metadata = {
  title: "Our work",
  description: "Jerseys, uniforms, race tees and batch hoodies made in Lower Parel. (Placeholder projects.)",
};

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="//our work"
        title={"Proof, in\nboxes shipped."}
        intro="A few projects from the floor. Placeholder case studies for now: real stories, photos and client names go here before launch."
        word="WORK"
      />
      <WorkGrid />
      <QuoteCta title="Your project, next." />
    </>
  );
}
