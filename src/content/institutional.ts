import type { StaticImageData } from "next/image";
import type { Localized } from "@/i18n/config";

/* Partenaires (logos fournis par CCLC S.A. — dossier « partenaires ») */
import logoSic from "../../public/images/partenaires/sic.png";
import logoDangote from "../../public/images/partenaires/dangote.png";
import logoMintp from "../../public/images/partenaires/mintp.png";
import logoKinza from "../../public/images/partenaires/kinza-yapi.png";
import logoTurcam from "../../public/images/partenaires/turcam.png";
import logoOco from "../../public/images/partenaires/oco-group.png";
import logoErdem from "../../public/images/partenaires/erdem.png";
import logoYenigun from "../../public/images/partenaires/yenigun.png";
import logoAfriland from "../../public/images/partenaires/afriland-first-bank.png";
import logoCiti from "../../public/images/partenaires/citibank.png";
import logoBgfi from "../../public/images/partenaires/bgfi-group.png";
import logoVitala from "../../public/images/partenaires/vitala-group.png";

/* Réalisations (dossier « realisation » — visuels du press-book de CCLC S.A.) */
import realMaison from "../../public/images/realisations/maison-familiale-demi-etage.jpg";
import realInt1 from "../../public/images/realisations/interieur-salon-bois-01.jpg";
import realInt2 from "../../public/images/realisations/interieur-salon-bois-02.jpg";
import realSej1 from "../../public/images/realisations/interieur-sejour-01.jpg";
import realSej2 from "../../public/images/realisations/interieur-sejour-02.jpg";
import realSej3 from "../../public/images/realisations/interieur-sejour-03.jpg";
import realJardin1 from "../../public/images/realisations/amenagement-exterieur-jardin-01.jpg";
import realJardin2 from "../../public/images/realisations/amenagement-exterieur-jardin-02.jpg";
import realPiscine1 from "../../public/images/realisations/amenagement-exterieur-piscine-01.jpg";
import realPiscine2 from "../../public/images/realisations/amenagement-exterieur-piscine-02.jpg";

/* Architecture, vision, documents */
import archiReferentiel from "../../public/images/architecture/referentiel-architectural-typologies.png";
import posterSupermarche from "../../public/images/vision/cite-des-anges-supermarche-restaurant.jpg";
import posterHotel from "../../public/images/vision/cite-des-anges-complexe-hotelier.jpg";
import posterVillas from "../../public/images/vision/cite-des-anges-villas-super-luxe.jpg";
import planDeMasse from "../../public/images/vision/plan-de-masse-projet.jpg";
import meet1 from "../../public/images/financement/rencontre-bailleurs-de-fonds-01.jpg";
import meet2 from "../../public/images/financement/rencontre-bailleurs-de-fonds-02.jpg";
import meet3 from "../../public/images/financement/rencontre-bailleurs-de-fonds-03.jpg";
import meet4 from "../../public/images/financement/rencontre-bailleurs-de-fonds-04.jpg";
import meet5 from "../../public/images/financement/rencontre-bailleurs-de-fonds-05.jpg";
import docFiscal from "../../public/images/documents/attestation-conformite-fiscale.jpg";
import docImport from "../../public/images/documents/attestation-fichier-importateurs.jpg";
import docNiu from "../../public/images/documents/attestation-immatriculation-niu.jpg";
import docRccm1 from "../../public/images/documents/rccm-declaration-immatriculation-p1.jpg";
import docRccm2 from "../../public/images/documents/rccm-declaration-immatriculation-p2.jpg";

/**
 * CONTENUS INSTITUTIONNELS
 * ---------------------------------------------------------------------------
 * Toutes les ressources proviennent des dossiers fournis par CCLC S.A.
 * (press-book officiel, logos, réalisations, plans, vidéo). Aucun document,
 * logo ou visuel n'est créé ou modifié : les textes descriptifs reprennent
 * ceux du press-book ou des fichiers eux-mêmes.
 */

export type ViewerImage = { src: StaticImageData; alt: string; caption?: string };

/* ------------------------------------------------------------------------- */
/* Partenaires                                                               */
/* ------------------------------------------------------------------------- */

export type PartnerGroup = "institutional" | "industrial" | "financial";

export type Partner = {
  id: string;
  name: string;
  group: PartnerGroup;
  /** Logo officiel. `null` : aucun logo fourni — le nom est affiché en texte (aucun logo n'est recréé). */
  logo: StaticImageData | null;
};

export const partners: Partner[] = [
  { id: "mintp", name: "MINTP — Ministère des Travaux Publics", group: "institutional", logo: logoMintp },
  { id: "sic", name: "SIC — Société Immobilière du Cameroun", group: "institutional", logo: logoSic },
  { id: "dangote", name: "Dangote", group: "industrial", logo: logoDangote },
  { id: "kinza", name: "Kinza Yapı", group: "industrial", logo: logoKinza },
  { id: "turcam", name: "Turcam", group: "industrial", logo: logoTurcam },
  { id: "oco", name: "OCO Group", group: "industrial", logo: logoOco },
  { id: "erdem", name: "Erdem", group: "industrial", logo: logoErdem },
  { id: "yenigun", name: "Yenigün", group: "industrial", logo: logoYenigun },
  { id: "vitala", name: "The Vitala Group", group: "financial", logo: logoVitala },
  { id: "afriland", name: "Afriland First Bank", group: "financial", logo: logoAfriland },
  { id: "citibank", name: "Citibank", group: "financial", logo: logoCiti },
  { id: "bgfi", name: "BGFI Group", group: "financial", logo: logoBgfi },
];

export const partnerGroups: Localized<Record<PartnerGroup, { title: string; text: string }>> = {
  fr: {
    institutional: {
      title: "Partenaires institutionnels",
      text: "Administrations et organismes publics du secteur de la construction et de l’habitat.",
    },
    industrial: {
      title: "Partenaires industriels et techniques",
      text: "Entreprises de construction, d’ingénierie et de fourniture de matériaux.",
    },
    financial: {
      title: "Partenaires financiers",
      text: "Groupes financiers et établissements bancaires.",
    },
  },
  en: {
    institutional: {
      title: "Institutional partners",
      text: "Public administrations and bodies in the construction and housing sector.",
    },
    industrial: {
      title: "Industrial and technical partners",
      text: "Construction, engineering and building materials companies.",
    },
    financial: {
      title: "Financial partners",
      text: "Financial groups and banks.",
    },
  },
};

/* ------------------------------------------------------------------------- */
/* Réalisations                                                              */
/* ------------------------------------------------------------------------- */

export type RealisationCategory = "maisons" | "interieur" | "exterieur";

export type Realisation = {
  id: string;
  category: RealisationCategory;
  image: StaticImageData;
  /** Légende : uniquement lorsqu'elle figure dans le press-book. */
  caption: Localized<string> | null;
  alt: Localized<string>;
};

export const realisationCategories: Localized<Record<RealisationCategory, { title: string; text: string }>> = {
  fr: {
    maisons: { title: "Maisons construites", text: "Maisons individuelles modernes et autonomes." },
    interieur: { title: "Design d’intérieur", text: "Aménagement et décoration des espaces de vie." },
    exterieur: { title: "Aménagement extérieur", text: "Jardins, allées, éclairage et piscines." },
  },
  en: {
    maisons: { title: "Houses built", text: "Modern, self-sufficient detached houses." },
    interieur: { title: "Interior design", text: "Layout and decoration of living spaces." },
    exterieur: { title: "Landscaping", text: "Gardens, paths, lighting and swimming pools." },
  },
};

export const realisations: Realisation[] = [
  {
    id: "maison-familiale-demi-etage",
    category: "maisons",
    image: realMaison,
    caption: {
      fr: "Maison familiale demi-étage aux tons naturels, moderne et autonome.",
      en: "Split-level family house in natural tones, modern and self-sufficient.",
    },
    alt: {
      fr: "Façade d’une maison familiale demi-étage moderne réalisée par CCLC S.A.",
      en: "Front of a modern split-level family house built by CCLC S.A.",
    },
  },
  {
    id: "interieur-sejour-01",
    category: "interieur",
    image: realSej1,
    caption: null,
    alt: {
      fr: "Séjour lumineux avec mobilier en bois et grandes baies vitrées à persiennes",
      en: "Bright living room with wooden furniture and large louvred windows",
    },
  },
  {
    id: "interieur-salon-bois-01",
    category: "interieur",
    image: realInt1,
    caption: null,
    alt: {
      fr: "Espace de détente avec plafond en bois, niches éclairées et mur végétal",
      en: "Lounge area with wooden ceiling, lit niches and green wall",
    },
  },
  {
    id: "interieur-sejour-02",
    category: "interieur",
    image: realSej2,
    caption: null,
    alt: { fr: "Salon avec canapés gris et table basse en bois", en: "Living room with grey sofas and wooden coffee table" },
  },
  {
    id: "interieur-salon-bois-02",
    category: "interieur",
    image: realInt2,
    caption: null,
    alt: {
      fr: "Espace de détente avec bancs en bois et grande baie vitrée",
      en: "Lounge area with wooden benches and large window",
    },
  },
  {
    id: "interieur-sejour-03",
    category: "interieur",
    image: realSej3,
    caption: null,
    alt: { fr: "Séjour aménagé ouvert sur le jardin", en: "Furnished living room opening onto the garden" },
  },
  {
    id: "amenagement-exterieur-piscine-01",
    category: "exterieur",
    image: realPiscine1,
    caption: null,
    alt: { fr: "Piscine éclairée bordée de palmiers", en: "Lit swimming pool lined with palm trees" },
  },
  {
    id: "amenagement-exterieur-jardin-01",
    category: "exterieur",
    image: realJardin1,
    caption: null,
    alt: { fr: "Jardin paysager avec allées et éclairage", en: "Landscaped garden with paths and lighting" },
  },
  {
    id: "amenagement-exterieur-piscine-02",
    category: "exterieur",
    image: realPiscine2,
    caption: null,
    alt: { fr: "Terrasse en bois et piscine", en: "Wooden deck and swimming pool" },
  },
  {
    id: "amenagement-exterieur-jardin-02",
    category: "exterieur",
    image: realJardin2,
    caption: null,
    alt: { fr: "Allée dallée et pelouse d’un jardin aménagé", en: "Paved path and lawn in a landscaped garden" },
  },
];

/** Maisons présentées dans le press-book (page « Nos réalisations — maisons construites »). */
export const housesBuilt: Localized<string[]> = {
  fr: [
    "Maison autonome construite sur 70 m²",
    "Maison moderne autonome construite sur 142 m²",
    "Maison familiale demi-étage aux tons naturels, moderne et autonome",
    "Maison familiale de plain-pied sur 180 m²",
  ],
  en: [
    "Self-sufficient house built on 70 m²",
    "Modern self-sufficient house built on 142 m²",
    "Modern, self-sufficient split-level family house in natural tones",
    "Single-storey family house on 180 m²",
  ],
};

/** Domaines de construction (press-book : « Nos constructions » et « Constructions publiques »). */
export const constructionFields: Localized<{ private: string[]; public: string[] }> = {
  fr: {
    private: ["Immeubles sièges", "Bureaux et usines", "Bases logistiques", "Entrepôts et magasins", "Centres commerciaux"],
    public: ["Bureaux et édifices publics", "Écoles et universités", "Hôpitaux", "Autres bâtiments publics"],
  },
  en: {
    private: ["Headquarters buildings", "Offices and factories", "Logistics bases", "Warehouses and stores", "Shopping centres"],
    public: ["Public offices and buildings", "Schools and universities", "Hospitals", "Other public buildings"],
  },
};

/* ------------------------------------------------------------------------- */
/* Vision et projet Ossoungou Lagoon (dossiers « objectif » et « archict »)   */
/* ------------------------------------------------------------------------- */

export const lagoonProjectName = "Ossoungou Lagoon Residences & Resort";

export const projectVideo = {
  src: "/videos/cclc-presentation-projet.mp4",
  durationSeconds: 65,
  poster: planDeMasse,
};

/**
 * Films « La Cité des Anges » (dossier « objectif »). Titres repris des incrustations des vidéos.
 * `endAt` : la vidéo du supermarché contient environ 3 minutes d'écran noir après 1 min 56 ;
 * la lecture est arrêtée à la fin du contenu.
 */
export type ProjectFilm = {
  id: string;
  src: string;
  poster: StaticImageData;
  title: Localized<string>;
  durationSeconds: number;
  endAt?: number;
};

export const citeDesAngesFilms: ProjectFilm[] = [
  {
    id: "complexe-hotelier",
    src: "/videos/cite-des-anges-complexe-hotelier.mp4",
    poster: posterHotel,
    title: { fr: "La Cité des Anges — Complexe hôtelier", en: "La Cité des Anges — Hotel complex" },
    durationSeconds: 145,
  },
  {
    id: "villas-super-luxe",
    src: "/videos/cite-des-anges-villas-super-luxe.mp4",
    poster: posterVillas,
    title: { fr: "La Cité des Anges — Villas super luxe", en: "La Cité des Anges — Super-luxury villas" },
    durationSeconds: 144,
  },
  {
    id: "supermarche-restaurant",
    src: "/videos/cite-des-anges-supermarche-restaurant.mp4",
    poster: posterSupermarche,
    title: { fr: "La Cité des Anges — Supermarché et restaurant", en: "La Cité des Anges — Supermarket and restaurant" },
    durationSeconds: 116,
    endAt: 116,
  },
];

export const masterPlan: Localized<ViewerImage> = {
  fr: {
    src: planDeMasse,
    alt: "Vue aérienne d’illustration du plan de masse d’Ossoungou Lagoon Residences & Resort : lagon central, villas, équipements sportifs et voiries",
    caption: "Plan de masse du projet — vue aérienne d’illustration",
  },
  en: {
    src: planDeMasse,
    alt: "Illustrative aerial view of the Ossoungou Lagoon Residences & Resort master plan: central lagoon, villas, sports facilities and roads",
    caption: "Project master plan — illustrative aerial view",
  },
};

export const architecturePlan: Localized<ViewerImage> = {
  fr: {
    src: archiReferentiel,
    alt: "Référentiel architectural : villas de plain-pied, duplex et triplex avec piscine, villas simples, vue d’ensemble du lagon et équipements",
    caption:
      "Référentiel architectural des 4 typologies et équipements : villas simples (100 u.), plain-pied piscine (80 u.), duplex piscine (55 u.), triplex piscine (25 u.), lagon central de 8,3 ha, club-house et infrastructures sportives.",
  },
  en: {
    src: archiReferentiel,
    alt: "Architectural reference: single-storey, duplex and triplex villas with pool, simple villas, lagoon overview and facilities",
    caption:
      "Architectural reference for the 4 house types and facilities: simple villas (100 units), single-storey with pool (80), duplex with pool (55), triplex with pool (25), 8.3 ha central lagoon, club house and sports facilities.",
  },
};

/** Typologies — chiffres repris de la légende du référentiel architectural. */
export const housingTypologies: Localized<{ name: string; units: number }[]> = {
  fr: [
    { name: "Villas simples", units: 100 },
    { name: "Villas de plain-pied avec piscine", units: 80 },
    { name: "Villas duplex avec piscine", units: 55 },
    { name: "Villas triplex avec piscine", units: 25 },
  ],
  en: [
    { name: "Simple villas", units: 100 },
    { name: "Single-storey villas with pool", units: 80 },
    { name: "Duplex villas with pool", units: 55 },
    { name: "Triplex villas with pool", units: 25 },
  ],
};

/** Équipements — libellés figurant sur le référentiel architectural. */
export const lagoonFacilities: Localized<string[]> = {
  fr: [
    "Lagon central et fontaine lumineuse",
    "Plage aménagée avec paillotes",
    "Club-house, restaurants et loisirs",
    "Restaurant et bar",
    "Espace événementiel",
    "Espace sportif",
    "Aire de jeux pour enfants",
    "Espace loisirs et détente",
    "Détente et bien-être",
    "Espaces verts et jardins",
    "Parking et accès",
    "Sécurité et contrôle d’accès",
  ],
  en: [
    "Central lagoon and illuminated fountain",
    "Landscaped beach with straw huts",
    "Club house, restaurants and leisure",
    "Restaurant and bar",
    "Events venue",
    "Sports area",
    "Children’s playground",
    "Leisure and relaxation area",
    "Relaxation and wellness",
    "Green spaces and gardens",
    "Parking and access",
    "Security and access control",
  ],
};

/* ------------------------------------------------------------------------- */
/* Documents légaux (pages extraites sans modification du press-book)         */
/* ------------------------------------------------------------------------- */

export type LegalDocument = {
  id: string;
  file: string;
  sizeKb: number;
  pages: StaticImageData[];
  /** Pages du press-book d'origine. */
  sourcePages: number[];
  title: Localized<string>;
  authority: Localized<string>;
  reference: string;
  date: string;
  note: Localized<string> | null;
};

export const legalDocuments: LegalDocument[] = [
  {
    id: "rccm",
    file: "/documents/legaux/cclc-rccm-declaration-immatriculation.pdf",
    sizeKb: 140,
    pages: [docRccm1, docRccm2],
    sourcePages: [15, 16],
    title: {
      fr: "Immatriculation au Registre du Commerce et du Crédit Mobilier",
      en: "Registration with the Trade and Personal Property Credit Register (RCCM)",
    },
    authority: {
      fr: "Tribunal de Première Instance de Yaoundé — Centre administratif, greffe du RCCM",
      en: "Court of First Instance of Yaoundé — Administrative Centre, RCCM registry",
    },
    reference: "RC/YAO/2025/B/792",
    date: "2025-04-02",
    note: {
      fr: "Déclaration aux fins d’immatriculation (constitution de personne morale) et inscription certifiée par le greffe.",
      en: "Registration statement (incorporation of a legal entity) and registration certified by the registry.",
    },
  },
  {
    id: "niu",
    file: "/documents/legaux/cclc-attestation-immatriculation-niu.pdf",
    sizeKb: 60,
    pages: [docNiu],
    sourcePages: [18],
    title: { fr: "Attestation d’immatriculation fiscale (NIU)", en: "Taxpayer registration certificate (NIU)" },
    authority: {
      fr: "Ministère des Finances — Direction Générale des Impôts",
      en: "Ministry of Finance — Directorate General of Taxation",
    },
    reference: "NIU M032517683599U",
    date: "2025-04-11",
    note: {
      fr: "Centre des impôts de rattachement : CDI Yaoundé 3. Régime : impôt général synthétique.",
      en: "Tax centre: CDI Yaoundé 3. Tax system: general synthetic tax.",
    },
  },
  {
    id: "fiscal",
    file: "/documents/legaux/cclc-attestation-conformite-fiscale.pdf",
    sizeKb: 70,
    pages: [docFiscal],
    sourcePages: [13],
    title: { fr: "Attestation de conformité fiscale", en: "Tax compliance certificate" },
    authority: {
      fr: "Direction Générale des Impôts — Centre divisionnaire des impôts de Yaoundé 3",
      en: "Directorate General of Taxation — Yaoundé 3 divisional tax centre",
    },
    reference: "ACF 1158109",
    date: "2025-05-02",
    note: {
      fr: "Attestation délivrée le 2 mai 2025, valable trois mois à compter de cette date.",
      en: "Certificate issued on 2 May 2025, valid for three months from that date.",
    },
  },
  {
    id: "importateurs",
    file: "/documents/legaux/cclc-attestation-fichier-importateurs.pdf",
    sizeKb: 60,
    pages: [docImport],
    sourcePages: [14],
    title: { fr: "Attestation d’inscription au fichier des importateurs", en: "Importer’s file registration certificate" },
    authority: {
      fr: "Ministère du Commerce — Délégation régionale du Centre",
      en: "Ministry of Trade — Centre Regional Delegation",
    },
    reference: "IF066673",
    date: "2025-05-06",
    note: {
      fr: "Informations vérifiables auprès du ministère du Commerce (www.mincommerce.gov.cm).",
      en: "Information can be verified with the Ministry of Trade (www.mincommerce.gov.cm).",
    },
  },
];

export const legalDossier = { file: "/documents/legaux/cclc-dossier-legal-complet.pdf", sizeKb: 320 };

/* ------------------------------------------------------------------------- */
/* Rencontre avec les bailleurs de fonds (press-book : « Meeting bailleurs de  */
/* fonds — The Vitala Group — CCLC S.A. ») — dossier « Bailleurs de Fonds ».  */
/* ------------------------------------------------------------------------- */

export const fundersMeeting: { src: StaticImageData; alt: Localized<string> }[] = [
  {
    src: meet5,
    alt: {
      fr: "Poignée de main lors de la rencontre entre CCLC S.A. et The Vitala Group",
      en: "Handshake during the meeting between CCLC S.A. and The Vitala Group",
    },
  },
  {
    src: meet3,
    alt: { fr: "Séance de travail entre CCLC S.A. et les bailleurs de fonds", en: "Working session between CCLC S.A. and the funders" },
  },
  {
    src: meet2,
    alt: { fr: "Réunion élargie avec les bailleurs de fonds de The Vitala Group", en: "Extended meeting with The Vitala Group funders" },
  },
  {
    src: meet1,
    alt: { fr: "Séance de travail lors de la rencontre avec les bailleurs de fonds", en: "Working session during the meeting with the funders" },
  },
  {
    src: meet4,
    alt: { fr: "Rencontre entre CCLC S.A. et une délégation de The Vitala Group", en: "Meeting between CCLC S.A. and a delegation from The Vitala Group" },
  },
];
