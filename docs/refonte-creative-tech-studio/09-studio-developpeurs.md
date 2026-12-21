# 09 — Studio de développeurs : trois piliers (décembre 2026)

Évolution décidée le 20/12/2026, après la mise en production de la refonte « Creative Tech
Studio » (lots L1 à L8). Référence visuelle fournie : aquidev.com.

## 1. Offre en trois piliers

Les cinq solutions précédentes sont remplacées par trois piliers et sept offres
(`apps/web/src/config/offer.ts`, textes `Solutions` de `messages/{fr,en}.json`).

| Pilier | Offres | Page |
|---|---|---|
| I. Solutions IA & Intégration | Automatisation des processus métier · Service client augmenté par l'IA · Conseil en IA | `/solutions/business-process-automation`, `customer-service`, `ai-consulting` |
| II. Produits SaaS (**en développement**) | Gestion commerciale (Retail Management) · Gestion documentaire (Document Management) | `/solutions/retail-management`, `document-management` |
| III. AI Academy & Formation | L'IA pour les dirigeants · IA générative et productivité au travail | `/solutions/ai-for-executives`, `generative-ai-productivity` |

- **Produits SaaS** : présentés comme « en développement », sans fonctionnalité promise au-delà
  de leur description ; l'appel à l'action est « Demander une démo » (formulaire de contact).
- **Anciennes pages** : redirection permanente (308) vers l'offre la plus proche
  (`src/config/legacy-redirects.ts`, `next.config.ts`).

## 2. Direction visuelle

Base claire inspirée de la référence, aux couleurs DEV4INNOVA :

- fond papier légèrement grainé (`paper-grain`), encre graphite ;
- grands blocs arrondis : rouge encre pour les trois piliers, noirs pour le diagnostic,
  l'Academy et les illustrations d'en-tête ;
- mots clés des titres en serif italique rouge (`accent-serif`, Instrument Serif) ;
- sur-titres, étiquettes et bandeau de la stack en police mono (JetBrains Mono) ;
- navigation principale en capsule, rubrique active en noir.

Aucun chiffre d'audience, témoignage ou logo client n'est repris de la référence : DEV4INNOVA
n'affiche que des faits vérifiables.

## 3. Accueil

Hero (titre à accents, piliers, deux appels à l'action, carrousel des vraies captures) ·
bandeau de la stack technique · trois piliers · diagnostic IA · méthode · engagements ·
AI Academy · derniers articles (s'il y en a) · contact.

## 4. Pages secondaires

Toutes les pages publiques suivent la même grammaire, portée par des composants partagés :

| Composant | Rôle |
|---|---|
| `PageHeader` (+ `accent`) | titre à accent serif : le segment vient d'un message `titleAccent` (FR/EN) distinct du titre, qui reste du texte simple (métadonnées, `aria-label`) ; halo rouge fondu |
| `SectionHeading` | ouverture de section asymétrique (titre, chapô) |
| `FeatureList` | cartes papier numérotées (index mono, icône en tuile noire), élévation et filet rouge au survol, apparition en cascade |
| `Steps` | processus numéroté : grandes tuiles mono reliées par un rail pointillé à partir de 1024 px, côte à côte sur mobile |
| `FormLayout`, `FormPanel`, `AsidePanel`, `AsideSteps` | pages à formulaire (contact, devis, diagnostic) : formulaire dans un panneau blanc, encadré noir qui reste visible pendant la saisie |
| `CtaBand` | appel à l'action de fin de page : bloc noir arrondi, grille blueprint, halo rouge qui respire, capsule `PillLink` |
| `PillLink` | capsule à flèche ronde rouge (aussi dans le hero de l'accueil) |

Les bandes blanches successives disparaissent : le papier est continu et les sections sont
séparées par l'espace et un filet. Fiches d'offre : description dans un panneau blanc, bénéfices
et cas d'usage dans un bloc noir. Articles, réalisations, services et pages légales : contenu
du CMS dans un panneau blanc centré.

![À propos, 1440 px](captures/studio/a-propos-1440.webp)
![Innovation Lab, 1440 px](captures/studio/lab-1440.webp)
![Contact, 375 px](captures/studio/contact-375.webp)

## 5. Footer

Fond quasi noir au grain animé, révélé comme un rideau : son contenu rattrape le défilement.
- **Bande de contact** : grand titre qui monte mot par mot, les deux parcours (contact et
  diagnostic) et un grand bouton rond magnétique « Démarrer un projet ». Elle est masquée quand la
  page se termine déjà par un appel à l'action.
- **Raccourcis ronds** (contact, diagnostic, devis), qui se remplissent de rouge au survol, et un
  lien « Revenir en haut de la page ».
- **Colonnes de liens**, puis le logotype géant (ampoule et « Dev4Innova ») dont les lettres
  montent une à une.
- **Barre légale** en mono, avec un colophon : le site est conçu et développé par l'équipe avec
  Next.js, FastAPI et PostgreSQL, un fait vérifiable qui montre le métier.

![Footer, 1440 px](captures/studio/footer-1440.webp)

## 6. Mouvement

Système décrit dans l'ADR-0020 : Lenis pour l'inertie de la molette, primitives maison dans
`src/components/motion`.

| Élément | Comportement | Mouvement réduit |
|---|---|---|
| Défilement | inertie de la molette (Lenis) ; tactile et clavier natifs ; suspendu sous une boîte de dialogue | natif |
| Header | se masque à la descente après 480 px, revient à la remontée, jamais quand il a le focus ; barre de progression de lecture rouge | toujours visible, pas de barre |
| Titres h1 | mots qui montent de leur masque, légèrement inclinés, en cascade (au chargement) | immédiat |
| Titres de section et d'appel à l'action | même effet à l'entrée dans l'écran | immédiat |
| Blocs rouge et noirs (piliers, appel à l'action) | grandissent de 92 % à 100 % pendant le défilement | taille finale |
| Diagnostic et Academy (accueil) | dévoilés par un balayage vertical | immédiat |
| Cartes et étapes | montent et apparaissent en cascade ; filet rouge et icône au survol | immédiat |
| Boutons capsule | attraction magnétique, libellé qui roule, flèche qui tourne | pas d'attraction |
| Carrousel de produits | pile de fenêtres, avance seul toutes les 6 s, s'arrête au survol et au focus | pas d'avance automatique |
| Bandeau de la stack | défilement continu | figé |
| Footer | rideau, lettres du logotype en cascade, grain animé | immédiat, grain fixe |

Les entrées utilisent une courbe « expo out » (`--ease-expo-out`) et les balayages une courbe
« expo in-out ». Seules l'opacité, les transformations et `clip-path` sont animées : aucun
décalage de mise en page. Le masquage initial est instantané : un bloc ne s'efface jamais avant
d'apparaître. Les titres découpés gardent leur nom accessible exact.
