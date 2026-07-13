import Hero from "@/components/Hero";
import Partners from "@/components/Partners";
import FeatureCards from "@/components/FeatureCards";
import Productivity from "@/components/Productivity";
import Stats from "@/components/Stats";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import Faq from "@/components/Faq";
import CtaBanner from "@/components/CtaBanner";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Partners />
      <FeatureCards />
      <Productivity />
      <Stats />
      <Pricing />
      <Testimonials />
      <Faq />
      <CtaBanner />
    </>
  );
}
