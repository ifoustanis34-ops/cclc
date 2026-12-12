# Site institutionnel CCLC S.A.

Site web officiel de **Cameroun Construction Logistique Consulting S.A. (CCLC S.A.)**, porteur du projet présidentiel de construction de 100 000 logements sociaux au Cameroun — « Un Camerounais, un logement ».

- Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Framer Motion · Lucide React · Zod
- Toutes les pages sont pré-générées (statiques) ; seule la route `/api/contact` s'exécute côté serveur.

---

## 1. Installation

Prérequis : **Node.js 20.9 ou plus récent** et npm.

```bash
npm install
cp .env.example .env.local   # puis compléter les valeurs
```

## 2. Lancement

```bash
npm run dev        # développement : http://localhost:3000
npm run build      # build de production
npm run start      # serveur de production (port 3000, ou -p <port>)
npm run typecheck  # vérification TypeScript
```

En développement, sans configuration d'envoi, les messages du formulaire de contact s'affichent dans la console du serveur.

## 3. Variables d'environnement

| Variable | Obligatoire | Rôle |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | **Oui, en production** | URL publique (ex. `https://www.domaine.cm`). Utilisée pour les balises canonical, Open Graph, le sitemap, robots.txt et les données structurées. |
| `NEXT_PUBLIC_ALLOW_INDEXING` | Non | `false` = site en `noindex` (préproduction). Par défaut : indexable dès que `NEXT_PUBLIC_SITE_URL` est défini. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Non | Jeton de vérification Google Search Console (méthode « balise HTML »). |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | Non | Jeton Bing Webmaster Tools (`msvalidate.01`). |
| `NEXT_PUBLIC_GA_ID` | Non | Identifiant Google Analytics 4 (`G-…`). Active la bannière de consentement ; GA n'est chargé qu'après acceptation. |
| `CONTACT_FORWARD_URL` | Option A | Point d'API du futur backend (Spring Boot) qui recevra les demandes en JSON. |
| `CONTACT_FORWARD_TOKEN` | Avec l'option A | Jeton envoyé en `Authorization: Bearer …`. |
| `RESEND_API_KEY` | Option B | Envoi des demandes par e-mail via l'API [Resend](https://resend.com). |
| `CONTACT_TO_EMAIL` / `CONTACT_FROM_EMAIL` | Avec l'option B | Destinataire et expéditeur (domaine vérifié chez Resend). |

> ⚠️ **`NEXT_PUBLIC_SITE_URL` doit être défini AVANT `npm run build`.** Les variables `NEXT_PUBLIC_*` sont intégrées au moment du build : la définir uniquement au démarrage du serveur ne suffit pas.

> ⚠️ **Sans option A ni B, le formulaire renvoie volontairement une erreur en production** (« contactez-nous sur WhatsApp ») : aucun message n'est perdu en silence. Configurez l'une des deux options avant la mise en ligne.

## 4. Déploiement en production

### Option 1 — Vercel (le plus simple)
1. Importer le dépôt sur Vercel.
2. Renseigner les variables d'environnement (section 3).
3. Déployer. Associer ensuite le nom de domaine officiel.

### Option 2 — Serveur Node.js (VPS)
```bash
export NEXT_PUBLIC_SITE_URL=https://www.domaine.cm
npm ci
npm run build
npm run start -- -p 3000      # à placer derrière Nginx/Caddy (HTTPS) et un gestionnaire de processus (pm2, systemd)
```
Le proxy doit transmettre les en-têtes `Host`, `X-Forwarded-For` et `X-Forwarded-Host` (utilisés par la protection anti-abus du formulaire).

### Option 3 — Docker
Ajouter `output: "standalone"` dans `next.config.ts`, puis utiliser l'image officielle Node 20 en copiant `.next/standalone`, `.next/static` et `public`.

## 5. Mettre à jour le contenu

Tout le contenu éditorial est centralisé dans **`src/content/`** — aucune modification de composant n'est nécessaire.

| Fichier | Contenu |
|---|---|
| `site.ts` | Nom, WhatsApp, e-mail, adresse, horaires, réseaux sociaux, informations légales (RCCM, NIU…) |
| `programme.ts` | Chiffres clés, piliers, ambitions, données foncières, partenaire financier |
| `housing.ts` | Les 4 catégories de logements |
| `leaders.ts` | Gouvernance (fonctions, biographies, responsabilités) |
| `history.ts` | Chronologie de l'entreprise et engagements |
| `news.ts` | Actualités (modèle d'article documenté dans le fichier) |
| `media.ts` | **Registre des photographies** |
| `status.ts` | Libellés de statut (Objectif, Annonce, Envisagé, Réalisé…) |

Les champs à `null` (e-mail, adresse, horaires, RCCM…) affichent « Communiqué prochainement » ou « À compléter » : **ne jamais les remplacer par des valeurs non validées**.

### Ajouter une photographie
1. Déposer le fichier dans `public/images/<rubrique>/`.
2. Dans `src/content/media.ts`, remplacer `null` par `{ src: "/images/<rubrique>/<fichier>.jpg", alt: "Description précise" }`.
3. L'emplacement vide est automatiquement remplacé par la photo optimisée (AVIF/WebP, chargement progressif).

Emplacements disponibles : photo panoramique du hero, visuel du programme, photo institutionnelle, carte officielle des sites, 4 catégories de logements, logo et portrait du partenaire Vitala Group, portraits de MM. BAHANA, OWONA et BOUTIBA.

### Publier une actualité
Ajouter un objet dans le tableau `news` de `src/content/news.ts`, puis reconstruire le site. La page `/actualites/<slug>`, la page de rubrique `/actualites/categorie/<rubrique>`, le sitemap et les données structurées `Article`/`NewsArticle` sont générés automatiquement. Modèles et liste de contrôle : [docs/seo/MODELES-ARTICLES.md](docs/seo/MODELES-ARTICLES.md).

## 5 bis. Version bilingue (français / anglais)

- Français à la racine (`/contact`), anglais sous `/en` (`/en/contact`) ; les slugs restent en français.
- Toutes les pages sont sous `src/app/[lang]/`. Le proxy (`src/proxy.ts`) réécrit `/x` vers `/fr/x` et redirige `/fr/x` (301) vers `/x`.
- Les textes sont des objets `{ fr, en }` (type `Localized`) dans `src/content/*` ou en tête de chaque page.
- Les liens internes sont écrits en chemin français et localisés avec `localePath(locale, chemin)`.
- Balises hreflang et sitemap bilingue générés automatiquement (`src/lib/seo.ts`, `src/app/sitemap.ts`).
- Toute modification de texte doit être faite dans les deux langues.

## 5 ter. Rubriques institutionnelles (documents, partenaires, réalisations, architecture, vision)

- Données : `src/content/institutional.ts` (partenaires, réalisations, plans, vidéo, documents légaux).
- Fichiers : `public/images/{partenaires,realisations,architecture,vision,documents}/`, `public/videos/`, `public/documents/legaux/`.
- Documents légaux : pages 13, 14, 15-16 et 18 du press-book, extraites sans modification (la page 17, qui contient
  les dates et lieux de naissance des actionnaires, n'est volontairement pas publiée).
- Pour ajouter un logo partenaire : déposer le fichier dans `public/images/partenaires/`, l'importer et l'ajouter à `partners`.
- Composants : visionneuse avec zoom (`components/media/Lightbox.tsx`), galerie, lecteur vidéo, bandeau de logos (CSS).

## 6. Identité visuelle

- **Logo** : `public/brand/cclc-logo.jpg` (original) et `cclc-logo.png` (même logo, seul le fond blanc extérieur au disque est rendu transparent). Favicons dans `src/app/`.
- **Palette extraite du logo** : vert `#05951C`, rouge `#ED0006`, jaune `#FEFA13`, noir. Déclinée en verts profonds institutionnels ; rouge et jaune réservés aux accents (filet tricolore). Jetons dans `src/app/globals.css`.
- **Typographies** : Manrope (titres), Inter (texte) — auto-hébergées par `next/font`.
- **Photo du promoteur** : `public/images/gouvernance/` — original + recadrage portrait (aucune retouche du visage).

## 7. Crédibilité institutionnelle — règles intégrées

- Chaque chiffre sensible porte un **badge de statut** (Objectif, Estimation prévisionnelle, Annonce, Envisagé, Donnée évoquée, Horizon visé, Réalisé).
- Les montants (870 M USD, 10 Mds USD) sont présentés comme **annoncés / prévisionnels**, jamais comme décaissés.
- Les organisations de l'historique (MAGZI, Arab Contractors, Shelter Afrique…) sont présentées comme **expériences passées**, pas comme partenaires actuels.
- Aucun logement n'est présenté comme construit ; aucun prix ni superficie n'est affiché.
- Aucune photo générique, aucun portrait généré : les emplacements restent vides tant qu'une photo officielle n'est pas fournie.
- La carte de Yaoundé est **illustrative et non géographique** ; aucune localisation de terrain n'est indiquée.

**Avant la mise en ligne, faire valider par CCLC S.A.** : les biographies (notamment celle du PDG, rédigée à partir de l'historique fourni), la chronologie, les descriptions qualitatives des catégories de logements, les mentions légales et la politique de confidentialité.

## 8. Sécurité

- Validation **Zod** partagée client/serveur ; nettoyage des caractères de contrôle ; échappement HTML dans les e-mails.
- Anti-robots : champ pot de miel + délai minimal de remplissage (3 s).
- Limitation de débit : 5 envois / 10 min / IP (en mémoire — remplacer par Redis en déploiement multi-instances).
- Vérification de l'origine des requêtes (CSRF), taille de requête bornée, `Content-Type` imposé.
- En-têtes : CSP stricte (aucune ressource tierce, sauf Google Analytics si `NEXT_PUBLIC_GA_ID` est défini), HSTS, `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`.
- Secrets uniquement côté serveur (`.env.local`, jamais commité).

## 9. SEO

Rapport complet : [docs/seo/RAPPORT-SEO.md](docs/seo/RAPPORT-SEO.md).

- **Contenus SEO centralisés** dans `src/content/seo.ts` (title, description, intention de recherche, mots-clés, priorité du sitemap) — une intention par page.
- Metadata API Next.js : title unique, description ≤ 160 caractères, canonical, Open Graph, Twitter, robots (`noindex` automatique hors production).
- `sitemap.xml` dynamique (pages, articles, rubriques, images), `robots.txt`, redirections 301 d'URL alternatives (`/about`, `/blog`…) et de la variante www/non-www (`src/proxy.ts`).
- Données structurées : `Organization`, `WebSite`, `WebPage`/`AboutPage`/`ContactPage`/`CollectionPage`, `BreadcrumbList`, `FAQPage`, `ItemList` de `Person` (direction), `Article`/`NewsArticle`. Seules des informations confirmées y figurent (pas d'adresse, de GPS, d'avis ni de réseaux sociaux inventés).
- Maillage interne : blocs « Pour aller plus loin » (`src/content/links.ts`).
- Mesure d'audience GA4 avec consentement (`src/components/analytics/Analytics.tsx`) : pages vues, clics WhatsApp, envois du formulaire, téléchargements.

## 10. Architecture et évolutions prévues

```
src/
├── app/                 Pages (App Router), API, sitemap, robots, OG image
│   └── api/contact/     Route serveur du formulaire
├── components/
│   ├── layout/          Header, Footer, bouton WhatsApp flottant
│   ├── ui/              Primitives (boutons, sections, PhotoSlot, badges, animations)
│   └── home|about|project|finance|governance|contact|news/
├── content/             Contenu éditorial et registre média (source unique)
├── lib/                 SEO, schéma de validation, limiteur de débit
└── server/contact/      Acheminement des demandes (backend, e-mail, console)
```

Feuille de route technique :
1. **Backend Spring Boot + PostgreSQL** : exposer `POST /api/v1/contact-requests` et définir `CONTACT_FORWARD_URL` — le site transmet déjà le JSON validé (`fullName`, `phone`, `email`, `subject`, `message`, `receivedAt`, `ip`, `userAgent`).
2. **Espace d'administration sécurisé** : gestion des actualités et des médias (remplacement de `src/content/news.ts` par des appels API).
3. **Gestion des demandes de logements** : nouveau formulaire réutilisant le même schéma de validation et la même chaîne d'acheminement.
