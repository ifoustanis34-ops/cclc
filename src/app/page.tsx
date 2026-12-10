import type { Metadata } from "next";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/primitives";
import { site } from "@/content/site";
import { Hero } from "@/components/home/Hero";
import { KeyFigures } from "@/components/home/KeyFigures";
import { ProjectIntro } from "@/components/home/ProjectIntro";
import { HousingCategories } from "@/components/home/HousingCategories";
import { Vision } from "@/components/home/Vision";
import { FinancialPartner } from "@/components/home/FinancialPartner";
import { GovernancePreview } from "@/components/home/GovernancePreview";
import { CtaBand } from "@/components/home/CtaBand";

export const metadata: Metadata = pageMetadata("home");

export default function HomePage() {
  return (
    <>
      <JsonLd data={webPageJsonLd("home", { primaryImageOfPage: { "@id": `${site.url}/#logo` } })} />
      <Hero />
      <KeyFigures />
      <ProjectIntro />
      <HousingCategories />
      <Vision />
      <FinancialPartner />
      <GovernancePreview />
      <CtaBand />
    </>
  );
}
