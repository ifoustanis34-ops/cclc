import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Inter, Manrope } from "next/font/google";
import "../globals.css";
import { site } from "@/content/site";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { pageSeo } from "@/content/seo";
import { htmlLang, isLocale, locales, ogLocale, type Locale } from "@/i18n/config";
import { Analytics } from "@/components/analytics/Analytics";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloat } from "@/components/layout/WhatsAppFloat";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { JsonLd } from "@/components/ui/primitives";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

/** Seules les langues déclarées existent (/de/… → 404). */
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

type Props = { children: React.ReactNode; params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Omit<Props, "children">): Promise<Metadata> {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : "fr";
  const home = locale === "en" ? pageSeo.home.en : pageSeo.home;
  return {
    metadataBase: new URL(site.url),
    title: { default: home.title, template: `%s | ${site.name}` },
    description: home.description,
    applicationName: site.name,
    authors: [{ name: site.legalName, url: site.url }],
    creator: site.legalName,
    publisher: site.legalName,
    category: locale === "en" ? "Real estate and construction" : "Immobilier et construction",
    formatDetection: { telephone: false, email: false, address: false },
    openGraph: {
      type: "website",
      locale: ogLocale[locale],
      siteName: site.name,
      title: home.title,
      description: home.description,
      url: locale === "en" ? "/en" : "/",
    },
    twitter: { card: "summary_large_image", title: home.title, description: home.description },
    robots: site.indexable
      ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } }
      : { index: false, follow: true },
    verification: {
      ...(site.verification.google ? { google: site.verification.google } : {}),
      ...(site.verification.bing ? { other: { "msvalidate.01": site.verification.bing } } : {}),
    },
  };
}

export const viewport: Viewport = {
  themeColor: "#072614",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children, params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const locale = lang;

  return (
    <html lang={htmlLang[locale]} className={`${inter.variable} ${manrope.variable}`}>
      <body className="min-h-dvh">
        <JsonLd data={[organizationJsonLd(locale), websiteJsonLd(locale)]} />
        <a
          href="#contenu"
          className="sr-only z-[60] rounded-sm bg-white px-4 py-3 text-sm font-semibold text-forest-900 focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          {locale === "en" ? "Skip to main content" : "Aller au contenu principal"}
        </a>
        <MotionProvider>
          <Header locale={locale} />
          <main id="contenu" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer locale={locale} />
          <WhatsAppFloat locale={locale} />
          <Analytics locale={locale} />
        </MotionProvider>
      </body>
    </html>
  );
}
