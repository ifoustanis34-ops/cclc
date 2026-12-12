import type { Metadata } from "next";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/primitives";
import { site } from "@/content/site";
import { resolveLocale, type LangParams } from "@/i18n/page";
import { Hero } from "@/components/home/Hero";
import { KeyFigures } from "@/components/home/KeyFigures";
import { ProjectIntro } from "@/components/home/ProjectIntro";
import { HousingCategories } from "@/components/home/HousingCategories";
import { Vision } from "@/components/home/Vision";
import { FinancialPartner } from "@/components/home/FinancialPartner";
import { GovernancePreview } from "@/components/home/GovernancePreview";
import { CtaBand } from "@/components/home/CtaBand";
import { Explore } from "@/components/home/Explore";
import { PartnersBand } from "@/components/home/PartnersBand";

export async function generateMetadata({ params }: LangParams): Promise<Metadata> {
  return pageMetadata("home", await resolveLocale(params));
}

export default async function HomePage({ params }: LangParams) {
  const locale = await resolveLocale(params);
  return (
    <>
      <JsonLd data={webPageJsonLd("home", locale, { primaryImageOfPage: { "@id": `${site.url}/#logo` } })} />
      <Hero locale={locale} />
      <KeyFigures locale={locale} />
      <ProjectIntro locale={locale} />
      <HousingCategories locale={locale} />
      <Vision locale={locale} />
      <Explore locale={locale} />
      <FinancialPartner locale={locale} />
      <GovernancePreview locale={locale} />
      <PartnersBand locale={locale} />
      <CtaBand locale={locale} />
    </>
  );
}
