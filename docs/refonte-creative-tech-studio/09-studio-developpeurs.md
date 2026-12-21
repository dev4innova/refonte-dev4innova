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

## 4. Mouvement

| Élément | Comportement | Mouvement réduit |
|---|---|---|
| Hero et en-têtes | apparition ligne par ligne (`rise`) | immédiat |
| Carrousel de produits | pile de fenêtres, transitions de 700 ms, avance seul toutes les 6 s, s'arrête au survol et au focus ; flèches, clavier (← →) et glissement | pas d'avance automatique |
| Bandeau de la stack | défilement continu, ralentit au survol | figé |
| Piliers et cartes | révélation au défilement, élévation et flèche au survol | immédiat |

Uniquement `transform` et `opacity` : aucun décalage de mise en page. Le carrousel n'annonce
la diapositive courante aux lecteurs d'écran que lorsque le visiteur le pilote.
