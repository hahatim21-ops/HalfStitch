import { Hero } from "@/components/home/hero";
import { ClientsMarquee } from "@/components/home/clients-marquee";
import { SpeedTiers } from "@/components/home/speed-tiers";
import { StartingPrices } from "@/components/home/starting-prices";
import { ShowroomSection } from "@/components/showroom/showroom";
import { ServiceGrid } from "@/components/home/service-grid";
import { MethodsScene } from "@/components/home/methods-scene";
import { CaseStudies } from "@/components/home/case-studies";
import { InsideStudio } from "@/components/home/inside-studio";
import { WhyHalfstitch } from "@/components/home/why-halfstitch";
import { HowItWorks } from "@/components/home/how-it-works";
import { Testimonials } from "@/components/home/testimonials";
import { WorldMap } from "@/components/home/world-map";
import { Faq } from "@/components/home/faq";
import { GuidesStrip } from "@/components/home/guides-strip";
import { QuoteForm } from "@/components/quote/quote-form";

export default function Home() {
  return (
    <>
      <Hero />
      <ClientsMarquee />
      <SpeedTiers />
      <StartingPrices />
      <ShowroomSection />
      <ServiceGrid />
      <MethodsScene />
      <CaseStudies />
      <InsideStudio />
      <WhyHalfstitch />
      <HowItWorks />
      <Testimonials />
      <WorldMap />
      <Faq />
      <GuidesStrip />
      <QuoteForm />
    </>
  );
}
