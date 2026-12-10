# Modèles d'articles SEO — CCLC S.A.

Ce document sert de guide pour rédiger les articles de la rubrique **Actualités** (`/actualites`).
Aucun article n'est publié par défaut : la liste `news` de `src/content/news.ts` est vide.

> **Règle absolue** : ne publier que des informations vérifiées et validées par la direction de CCLC S.A.
> Ne jamais présenter un objectif comme une réalisation, ne jamais inventer une signature, un partenariat,
> un financement, un chiffre, une citation ou une photographie. Respecter les sigles BEAC, ANIF, SIC et CFC.

---

## 1. Ajouter un article

1. Ouvrir `src/content/news.ts`.
2. Ajouter un objet dans le tableau `news` :

```ts
{
  slug: "lancement-officiel-programme-yaounde",          // minuscules, tirets, sans accents
  category: "actualites-cclc",                           // une des 7 rubriques
  title: "Titre éditorial affiché en H1",
  seoTitle: "Titre ≤ 60 caractères pour Google",          // optionnel
  description: "Résumé de 120 à 160 caractères (meta description).",
  date: "2027-01-15",                                     // date de publication (ISO)
  updated: "2027-01-20",                                  // optionnel
  author: { name: "Direction de la communication", role: "CCLC S.A." },
  image: { src: "/images/actualites/mon-image.jpg", alt: "Description fidèle de la photo" }, // ou null
  intro: "Chapeau de 2 à 3 phrases qui répond à la question principale.",
  body: [
    { type: "h2", text: "Premier intertitre" },
    { type: "p", text: "Paragraphe…" },
    { type: "h3", text: "Sous-partie" },
    { type: "ul", items: ["Point 1", "Point 2"] },
  ],
  related: ["/notre-projet", "/financement"],             // liens internes suggérés
  official: true,                                         // communiqué officiel CCLC (NewsArticle)
}
```

3. Lancer `npm run build` : la page `/actualites/<slug>`, la page de rubrique
   `/actualites/categorie/<rubrique>`, le sitemap et les données structurées `Article`/`NewsArticle`
   sont générés automatiquement.

---

## 2. Structure type d'un article

| Élément | Règle |
|---|---|
| Titre (H1) | Clair, informatif, contient le sujet principal. Un seul H1. |
| Titre SEO | 50–60 caractères, mot-clé principal au début. |
| Meta description | 120–160 caractères, incite au clic sans exagération. |
| Chapeau | 2–3 phrases : qui, quoi, où, quand. |
| Intertitres H2/H3 | 3 à 6 H2, hiérarchie respectée (pas de H3 sans H2). |
| Longueur | 600 à 1 200 mots pour un article de fond ; 250 à 500 pour un communiqué. |
| Liens internes | 2 à 4 liens vers les pages piliers (Notre projet, Nos logements, Financement, Contact). |
| Image | Photo réelle et autorisée ; alt décrivant fidèlement ce qu'on voit. Sinon pas d'image. |
| Sources | Citer les sources officielles (textes, communiqués) lorsque c'est pertinent. |
| Statut | Préciser s'il s'agit d'un objectif, d'une annonce, d'un partenariat envisagé ou d'une réalisation. |

---

## 3. Modèles par rubrique

### Actualités CCLC (`actualites-cclc`)
- **Usage** : communiqués officiels, étapes validées du programme, événements réels.
- **Titre type** : « CCLC S.A. [action vérifiée] à [lieu] — [date] »
- **Plan** : Ce qui a eu lieu · Les acteurs présents (uniquement confirmés) · Prochaines étapes annoncées · Contact
- Mettre `official: true`.

### Logements sociaux au Cameroun (`logements-sociaux`)
- **Titre type** : « Logement social au Cameroun : comprendre [sujet] »
- **Plan** : Contexte · Les besoins · Les réponses possibles · Ce que prévoit le projet CCLC (avec statut) · FAQ courte

### Immobilier au Cameroun (`immobilier-cameroun`)
- **Titre type** : « Acheter un bien immobilier au Cameroun : [étape / conseil] »
- **Plan** : Les étapes · Les documents utiles · Les pièges à éviter · Se renseigner auprès de CCLC

### Développement urbain (`developpement-urbain`)
- **Titre type** : « Yaoundé : [enjeu urbain] et logement »
- **Plan** : Enjeu · Données publiques citées avec source · Place des programmes de logement · Perspectives

### Accession à la propriété (`accession-propriete`)
- **Titre type** : « Devenir propriétaire au Cameroun : [public cible] »
- **Plan** : Profils concernés (fonctionnaires, salariés, diaspora) · Démarches · Financement possible · Lien vers `/nos-logements#questions-frequentes`

### Financement immobilier (`financement-immobilier`)
- **Titre type** : « Crédit immobilier au Cameroun : [sujet] »
- **Plan** : Principes · Acteurs (CFC, banques — sans annoncer de convention non signée) · Conseils · Lien vers `/financement`

### Construction et infrastructures (`construction-infrastructures`)
- **Titre type** : « Construire des logements durables : [technique / enjeu] »
- **Plan** : Enjeu technique · Normes et bonnes pratiques · Application envisagée dans le programme · Ressources

---

## 4. Liste de contrôle avant publication

- [ ] Informations validées par la direction de CCLC S.A.
- [ ] Aucun objectif présenté comme réalisé ; statuts clairement indiqués.
- [ ] Sigles BEAC, ANIF, SIC, CFC exacts.
- [ ] Titre SEO ≤ 60 caractères, description 120–160 caractères, slug court.
- [ ] Un seul H1, intertitres H2/H3 cohérents.
- [ ] 2 à 4 liens internes pertinents.
- [ ] Image réelle autorisée, alt fidèle — ou pas d'image.
- [ ] Auteur et date renseignés.
- [ ] Relecture orthographique.
- [ ] Après mise en ligne : inspection de l'URL dans Google Search Console.
