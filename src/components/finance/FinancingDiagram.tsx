import { ArrowDown, ArrowRight, Banknote, Building2, HardHat, KeyRound, Landmark, Repeat, Users, Wallet } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { StatusBadge } from "@/components/ui/primitives";
import type { InfoStatus } from "@/content/status";
import { cn } from "@/lib/cn";
import type { Locale, Localized } from "@/i18n/config";

type Node = { icon: LucideIcon; title: string; text: string; status?: InfoStatus; highlight?: boolean };

const flow: Localized<Node[]> = {
  fr: [
    { icon: Landmark, title: "Partenaire financier", text: "Vitala Group — financement du programme", status: "annonce" },
    { icon: Building2, title: "CCLC S.A.", text: "Porteur et coordonnateur du programme", highlight: true },
    { icon: HardHat, title: "Aménagement et construction", text: "Foncier sécurisé, viabilisation, logements" },
    { icon: KeyRound, title: "Logements livrés", text: "Remis clés en main aux acquéreurs", status: "objectif" },
  ],
  en: [
    { icon: Landmark, title: "Financial partner", text: "Vitala Group — programme financing", status: "annonce" },
    { icon: Building2, title: "CCLC S.A.", text: "Programme leader and coordinator", highlight: true },
    { icon: HardHat, title: "Development and construction", text: "Secure land, servicing, homes" },
    { icon: KeyRound, title: "Homes delivered", text: "Handed over turnkey to buyers", status: "objectif" },
  ],
};

const acquisition: Localized<Node[]> = {
  fr: [
    { icon: Banknote, title: "Crédit immobilier", text: "Prêts accordés dans le cadre de conventions bancaires envisagées.", status: "envisage" },
    {
      icon: Landmark,
      title: "Crédit Foncier du Cameroun (CFC)",
      text: "Rôle potentiel dans le financement de l’accession à la propriété.",
      status: "envisage",
    },
    { icon: Repeat, title: "Location-vente", text: "Accès progressif à la propriété par des loyers valant paiement.", status: "envisage" },
    { icon: Wallet, title: "Remboursements adaptés", text: "Échéances calibrées selon les revenus des ménages.", status: "envisage" },
  ],
  en: [
    { icon: Banknote, title: "Mortgage loans", text: "Loans granted under banking agreements currently under consideration.", status: "envisage" },
    {
      icon: Landmark,
      title: "Crédit Foncier du Cameroun (CFC)",
      text: "Potential role in financing home ownership.",
      status: "envisage",
    },
    { icon: Repeat, title: "Rent-to-own", text: "Gradual access to ownership through rent counted as payment.", status: "envisage" },
    { icon: Wallet, title: "Income-based repayments", text: "Instalments calibrated to household income.", status: "envisage" },
  ],
};

function FlowCard({ node, locale }: { node: Node; locale: Locale }) {
  const Icon = node.icon;
  return (
    <div
      className={cn(
        "relative flex h-full flex-col rounded-sm border p-6",
        node.highlight ? "border-forest-700 bg-forest-900 text-white" : "border-line bg-white",
      )}
    >
      <Icon aria-hidden className={cn("size-6", node.highlight ? "text-gold-400" : "text-forest-600")} strokeWidth={1.5} />
      <p className={cn("mt-4 font-display text-base font-bold", node.highlight ? "text-white" : "text-ink")}>{node.title}</p>
      <p className={cn("mt-1.5 text-sm leading-snug", node.highlight ? "text-white/65" : "text-muted")}>{node.text}</p>
      {node.status && <StatusBadge status={node.status} locale={locale} dark={node.highlight} className="mt-4 self-start" />}
    </div>
  );
}

/** Schéma 1 : circulation du financement jusqu'à la livraison. */
export function FinancingFlow({ locale }: { locale: Locale }) {
  const nodes = flow[locale];
  return (
    <figure>
      <ol className="grid items-stretch gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
        {nodes.map((n, i) => (
          <li key={n.title} className="contents">
            <div>
              <FlowCard node={n} locale={locale} />
            </div>
            {i < nodes.length - 1 && (
              <div aria-hidden className="flex items-center justify-center py-1 text-forest-600/60 lg:px-1 lg:py-0">
                <ArrowDown className="size-5 lg:hidden" />
                <ArrowRight className="hidden size-5 lg:block" />
              </div>
            )}
          </li>
        ))}
      </ol>
      <figcaption className="mt-4 text-xs text-muted">
        {locale === "en"
          ? "Outline diagram. It describes the intended organisation of the programme and does not constitute a contractual commitment."
          : "Schéma de principe. Il décrit l’organisation envisagée du programme et ne vaut pas engagement contractuel."}
      </figcaption>
    </figure>
  );
}

/** Schéma 2 : mécanismes d'acquisition envisagés pour les ménages. */
export function AcquisitionMechanisms({ locale }: { locale: Locale }) {
  return (
    <figure>
      <div className="flex flex-col items-center">
        <div className="flex items-center gap-3 rounded-sm border border-forest-700 bg-forest-900 px-6 py-4 text-white">
          <Users aria-hidden className="size-5 text-gold-400" strokeWidth={1.5} />
          <span className="font-display text-sm font-bold">{locale === "en" ? "Buyer households" : "Ménages acquéreurs"}</span>
        </div>
        <span aria-hidden className="h-8 w-px bg-forest-600/40" />
        <span aria-hidden className="hidden h-px w-3/4 bg-forest-600/40 lg:block" />
      </div>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {acquisition[locale].map((n) => (
          <li key={n.title} className="relative lg:pt-8">
            <span aria-hidden className="absolute top-0 left-1/2 hidden h-8 w-px bg-forest-600/40 lg:block" />
            <FlowCard node={n} locale={locale} />
          </li>
        ))}
      </ul>
      <figcaption className="mt-4 text-xs text-muted">
        {locale === "en"
          ? "Mechanisms under consideration. Their implementation depends on agreements being concluded with the institutions concerned."
          : "Mécanismes envisagés. Leur mise en œuvre dépend de la conclusion de conventions avec les établissements concernés."}
      </figcaption>
    </figure>
  );
}
