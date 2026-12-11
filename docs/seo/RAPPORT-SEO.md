# Rapport SEO — site officiel de CCLC S.A.

Date : 10 décembre 2026
Périmètre : audit et optimisation du référencement naturel du site Next.js existant, sans modification de l'identité visuelle et sans suppression de section.

> Le référencement est un travail progressif. Les optimisations ci-dessous créent de bonnes conditions d'indexation et de classement, mais **aucune position dans Google ne peut être garantie**, en particulier dans les premières semaines suivant la mise en ligne.

---

## 1. Problèmes détectés (audit initial)

| # | Problème | Gravité |
|---|---|---|
| 1 | Title de l'accueil trop long (86 caractères, tronqué dans Google). | Élevée |
| 2 | Meta descriptions trop longues sur 5 pages (171 à 214 caractères). | Moyenne |
| 3 | Titles redondants (« À propos de CCLC S.A. \| CCLC S.A. »). | Moyenne |
| 4 | H1 génériques, sans les mots-clés de la page (ex. « Une gouvernance structurée… »). | Élevée |
| 5 | H1 de l'accueil lu « Un Camerounais,un logement » (espace manquant pour les moteurs). | Faible |
| 6 | Données structurées limitées à Organization / WebSite / BreadcrumbList. | Moyenne |
| 7 | Pas de FAQ répondant aux recherches des acquéreurs (acheter une maison, crédit, diaspora…). | Moyenne |
| 8 | Maillage interne faible entre pages piliers. | Moyenne |
| 9 | Rubrique Actualités sans catégories ni modèle d'article. | Moyenne |
| 10 | Aucune redirection des URL alternatives (`/about`, `/blog`…) ni de la variante www / sans www. | Moyenne |
| 11 | Pas de mesure d'audience ni de suivi des conversions (WhatsApp, formulaire). | Moyenne |
| 12 | Pas de protection contre l'indexation d'une préproduction. | Moyenne |
| 13 | Bibliothèque d'animation chargée en entier sur toutes les pages. | Faible |

Points déjà conformes : un seul H1 par page, hiérarchie de titres sans saut, aucune image sans `alt`, canonical et image Open Graph présents, rendu serveur (pages statiques).

---

## 2. Corrections effectuées

### Balises et contenus
- **Contenus SEO centralisés** dans `src/content/seo.ts` : une intention de recherche par page, title et description uniques.
- Titles ramenés à **24–65 caractères**, descriptions à **92–156 caractères** (vérifié par audit automatisé).
- **H1 enrichis** : le libellé thématique (ex. « Logements sociaux et maisons clés en main au Cameroun ») fait désormais partie du H1, sans changement visuel.
- H1 de l'accueil : « Un Camerounais, un logement — Projet présidentiel de construction de 100 000 logements sociaux au Cameroun ».
- Textes alternatifs descriptifs et fidèles (logo officiel, photo du PDG à son bureau) — aucun contenu de photo inventé.
- Mention de Yaoundé formulée comme **déploiement prévu**, pas comme chantier engagé.

### Technique Next.js
- Metadata API : canonical, Open Graph, Twitter Card, image de partage sur chaque page.
- `robots` : `index, follow` + `max-image-preview:large` en production ; **`noindex` automatique** si `NEXT_PUBLIC_SITE_URL` est absent ou si `NEXT_PUBLIC_ALLOW_INDEXING=false`.
- Correction d'un défaut où les métadonnées de page écrasaient les directives `googlebot` globales.
- `sitemap.xml` dynamique (pages, articles, rubriques, images du logo et du PDG, dates de mise à jour).
- `robots.txt` : `/api/` exclu, sitemap déclaré.
- **Redirections 301/308** : `/about`, `/qui-sommes-nous` → `/a-propos` ; `/blog`, `/news` → `/actualites` ; `/logements` → `/nos-logements` ; etc.
- **Version canonique du domaine** : la variante www / sans www est redirigée en 301 (`src/proxy.ts`).
- Balises de vérification Google Search Console et Bing prêtes (variables d'environnement).

### Données structurées (JSON-LD)
- `Organization` : nom légal, sigles, logo officiel, année de fondation, pays (CM), fondateur (PDG), contact WhatsApp officiel. **Pas** d'adresse, de GPS, d'avis, de réseaux sociaux ni de certification.
- `WebSite`, `WebPage` / `AboutPage` / `ContactPage` / `CollectionPage` selon la page.
- `BreadcrumbList` sur toutes les pages internes.
- `FAQPage` sur Nos logements (7 questions factuelles).
- `ItemList` de `Person` (direction) sur Gouvernance.
- `Article` / `NewsArticle` générés automatiquement pour chaque futur article.

---

## 3. Améliorations apportées

- **FAQ acquéreurs** (`/nos-logements#questions-frequentes`) : acheter une maison au Cameroun, clés en main, fonctionnaires et salariés, diaspora, crédit immobilier (CFC présenté comme **envisagé**), prix et superficies (non publiés), localisation.
- **Maillage interne** : blocs « Pour aller plus loin » sur toutes les pages piliers (Accueil → Notre projet, Notre projet → Nos logements / Financement, À propos → Gouvernance, Gouvernance → promoteur, Actualités → Notre projet, Contact → Accueil).
- **Blog structuré** : 7 rubriques (Actualités CCLC, Logements sociaux au Cameroun, Immobilier au Cameroun, Développement urbain, Accession à la propriété, Financement immobilier, Construction et infrastructures), pages de rubrique générées dès qu'un article existe, modèles de rédaction dans `docs/seo/MODELES-ARTICLES.md`. **Aucun article fictif n'a été publié.**
- **Google Analytics 4 avec consentement** : bannière Accepter / Refuser, aucun script Google avant acceptation (vérifié), suivi des pages vues, clics WhatsApp, envois du formulaire et téléchargements ; lien « Gestion des cookies » dans le pied de page ; politique de confidentialité mise à jour automatiquement.
- **Performance** : animations chargées en mode allégé (`LazyMotion`), logo du pied de page en chargement différé, pages 100 % statiques, polices auto-hébergées.

### Correspondance mots-clés → pages

| Page | Intention principale |
|---|---|
| Accueil | CCLC S.A., projet de 100 000 logements sociaux au Cameroun |
| À propos | Cameroun Construction Logistique Consulting, entreprise de construction |
| Notre projet | programme de logements au Cameroun, Yaoundé, développement urbain |
| Nos logements | logements sociaux, maisons clés en main, acheter une maison au Cameroun |
| Financement | financement immobilier, crédit immobilier, location-vente |
| Gouvernance | direction de CCLC S.A., PDG, équipe dirigeante |
| Actualités | actualités CCLC, articles sur le logement au Cameroun |
| Contact | contacter CCLC S.A., WhatsApp officiel |

---

### Recherche de marque « CCLC SA »
- Title de l’accueil : « CCLC SA – Cameroun Construction Logistique Consulting S.A. ».
- Description de l’accueil : « CCLC SA, c’est Cameroun Construction Logistique Consulting S.A., l’entreprise qui porte le projet présidentiel… ».
- `Organization.alternateName` : CCLC S.A., CCLC SA, CCLC, CCLC Cameroun, CCLC SA Cameroun.
- `WebSite.name` = « CCLC S.A. » (nom de site affiché par Google), `alternateName` : CCLC SA, CCLC, nom légal.
- Mention visible naturelle : page À propos (« également écrite CCLC SA ») et pied de page.
- Pour se placer sur cette requête, le plus déterminant reste hors du code : un nom de domaine contenant « cclc » (ex. `cclc-sa.cm` ou `cclcsa.cm`), la fiche Google Business Profile au nom « CCLC S.A. », des pages sociales officielles portant le même nom et renvoyant vers le site, et des articles de presse citant « CCLC SA » avec un lien.

## 4. Vérifications réalisées

- Build de production sans erreur ; TypeScript sans erreur.
- Audit des 11 pages : title et description uniques et dans les limites, 1 H1, aucun saut de niveau, aucune image sans alt, canonical présent, JSON-LD attendus présents.
- Build de test avec un domaine fictif : `robots.txt`, `sitemap.xml`, canonical, balise de vérification, redirections (308) et redirection www (301) conformes ; page inexistante → 404.
- Consentement GA4 : 0 requête Google avant acceptation, chargement de GA4 après acceptation.
- 23 liens internes et toutes les ancres valides ; aucun débordement horizontal ni erreur console en 1440 px et 390 px ; rendu visuel inchangé.

---

## 5. Éléments restant à configurer

| Élément | Action | Responsable |
|---|---|---|
| Nom de domaine | Définir `NEXT_PUBLIC_SITE_URL` (version www **ou** sans www) **avant** `npm run build`. | Technique |
| Search Console | Renseigner `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` ou vérifier le domaine par DNS (recommandé). | CCLC + technique |
| Google Analytics 4 | Créer la propriété GA4 et renseigner `NEXT_PUBLIC_GA_ID`. Déclarer `generate_lead` et `whatsapp_click` comme événements clés. | CCLC |
| Adresse officielle | Communiquer l'adresse du siège : elle sera ajoutée au pied de page, à la page Contact et aux données structurées. | CCLC |
| E-mail / téléphone fixe | Idem, une fois confirmés. | CCLC |
| Réseaux sociaux | Fournir les URL des pages officielles (ajout dans `sameAs`). | CCLC |
| Mentions légales | Compléter RCCM, NIU, capital social, directeur de publication, hébergeur. | CCLC |
| Photos | Fournir des photos officielles réelles (sites, équipe, événements) avec leur description exacte. | CCLC |
| Bing Webmaster Tools | Facultatif : `NEXT_PUBLIC_BING_SITE_VERIFICATION` ou import depuis Search Console. | Technique |

### Google Business Profile (fiche d'établissement)
À créer **uniquement avec l'adresse réelle du siège** (ou en « zone desservie » sans adresse publique si le siège ne reçoit pas de public). Catégorie suggérée : « Promoteur immobilier » ou « Entreprise de construction ». Utiliser le même nom, le même numéro WhatsApp et l'URL du site que sur le site. Ne pas créer de fiche pour un lieu non confirmé.

---

## 6. Actions à réaliser dans Google Search Console

Ces actions n'ont **pas** été réalisées : elles nécessitent l'accès au compte Google de CCLC S.A.

1. Ajouter une propriété **Domaine** (`domaine.cm`) et la vérifier par enregistrement DNS TXT.
2. **Soumettre le sitemap** : `https://<domaine>/sitemap.xml` (menu Sitemaps).
3. **Inspection d'URL** puis « Demander l'indexation » pour l'accueil, Notre projet, Nos logements, Financement, Gouvernance.
4. Surveiller le rapport **Pages** (couverture) : erreurs 404, pages exclues, canonicals choisies par Google.
5. Vérifier **Améliorations → FAQ / Fil d'Ariane** et le test des résultats enrichis.
6. Consulter **Core Web Vitals** après 28 jours de trafic réel.
7. Associer Search Console à GA4 pour suivre les requêtes organiques.
8. Après chaque nouvel article : inspection de l'URL.

---

## 7. Stratégie d'autorité (liens entrants)

- Annoncer le site dans les communiqués officiels et les signatures e-mail de la direction.
- Obtenir des mentions **réelles** dans la presse économique camerounaise lors d'annonces vérifiées.
- Demander un lien aux partenaires **effectivement engagés** (ex. Vitala Group, si l'accord est confirmé) et aux institutions concernées lorsque c'est légitime.
- Inscription dans les annuaires professionnels sérieux (chambres de commerce, organisations du BTP et de l'immobilier au Cameroun).
- Publier régulièrement des articles utiles (voir les 7 rubriques) pour attirer des liens naturels.

À proscrire : achat de liens, fermes de liens, faux articles de presse, fausses recommandations institutionnelles, faux avis.

---

## 8. Fichiers principaux

- `src/content/seo.ts` — titles, descriptions, intentions, priorités
- `src/lib/seo.ts` — métadonnées et données structurées
- `src/app/sitemap.ts`, `src/app/robots.ts`, `src/proxy.ts`, `next.config.ts` (redirections, CSP)
- `src/content/faq.ts`, `src/content/links.ts`, `src/content/news.ts`
- `src/components/analytics/Analytics.tsx`, `src/lib/analytics.ts`
- `docs/seo/MODELES-ARTICLES.md`
