import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Pricing from "@/components/Pricing";
import Faq from "@/components/Faq";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = { title: "Pricing" };

export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title="Simple plans that grow with you."
        sub="Start free of complexity — pick a plan today, upgrade whenever you're ready, and cancel anytime."
      />
      <Pricing />
      <Faq />
      <CtaBanner />
    </>
  );
}
