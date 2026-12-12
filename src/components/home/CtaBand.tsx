import { ButtonLink, Container } from "@/components/ui/primitives";
import { WhatsAppButton } from "@/components/ui/whatsapp";
import { Reveal } from "@/components/ui/motion";
import { RingsMotif } from "@/components/ui/RingsMotif";
import { localePath, type Locale } from "@/i18n/config";

export function CtaBand({
  locale,
  title = locale === "en" ? "Would you like to know more about the programme?" : "Vous souhaitez en savoir plus sur le programme ?",
  text = locale === "en"
    ? "Individuals, civil servants, members of the diaspora, institutions or investors: our team is here to help."
    : "Particuliers, fonctionnaires, membres de la diaspora, institutions ou investisseurs : nos équipes sont à votre écoute.",
  whatsappMessage,
}: {
  locale: Locale;
  title?: string;
  text?: string;
  whatsappMessage?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-forest-800 py-20 text-white sm:py-24">
      <div aria-hidden className="blueprint-grid absolute inset-0 -z-10" />
      <RingsMotif className="absolute top-1/2 -right-48 -z-10 w-[560px] -translate-y-1/2 opacity-[0.12]" />
      <Container>
        <Reveal className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span aria-hidden className="tricolor-rule mb-6 block w-12" />
            <h2 className="text-3xl leading-tight font-bold sm:text-4xl">{title}</h2>
            <p className="mt-4 text-base leading-relaxed text-white/70">{text}</p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <ButtonLink href={localePath(locale, "/contact")} variant="light" arrow>
              {locale === "en" ? "Contact us" : "Nous contacter"}
            </ButtonLink>
            <WhatsAppButton locale={locale} variant="ghost-light" label="WhatsApp" message={whatsappMessage} />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
