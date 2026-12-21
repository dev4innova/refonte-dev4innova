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

## 5. Mouvement

| Élément | Comportement | Mouvement réduit |
|---|---|---|
| Hero et en-têtes | apparition ligne par ligne (`rise`) | immédiat |
| Carrousel de produits | pile de fenêtres, transitions de 700 ms, avance seul toutes les 6 s, s'arrête au survol et au focus ; flèches, clavier (← →) et glissement | pas d'avance automatique |
| Bandeau de la stack | défilement continu, ralentit au survol | figé |
| Piliers et cartes | révélation au défilement, élévation et flèche au survol | immédiat |
| Étapes et cartes des pages secondaires | apparition en cascade, filet rouge et rotation de l'icône au survol | immédiat |
| Appel à l'action de fin de page | halo rouge qui respire en boucle | figé |

Uniquement `transform` et `opacity` : aucun décalage de mise en page. Le carrousel n'annonce
la diapositive courante aux lecteurs d'écran que lorsque le visiteur le pilote.
