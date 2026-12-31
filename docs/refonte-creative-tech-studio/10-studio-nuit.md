# 10 — Direction « studio de nuit » de la page d'accueil

> **Remplacée par le [doc 11](11-studio-clair.md)** (31/12/2026) : le site est désormais clair par
> défaut, le sombre devient un choix du visiteur (ADR-0022).

Version du 31/12/2026, après la mise en ligne du lot studio (doc 09) et le retour du responsable
du projet :
- la page « ne fait pas plateforme premium de développeurs experts » ;
- il manque la 3D, le mouvement et la fluidité ;
- surtout, le visiteur doit **comprendre immédiatement ce que nous faisons, à partir des trois
  piliers**.

Décisions techniques : [ADR-0021](../adr/0021-3d-hero-and-motion-scenes.md).

![Héros, 1 440 px](captures/nuit/hero-1440.webp)

## 1. Message : les trois piliers dès le premier écran

Le premier écran répond à trois questions, dans l'ordre de lecture.

| Question du visiteur | Réponse à l'écran |
|---|---|
| Qui êtes-vous ? | Surtitre « Studio d'experts développeurs » |
| Que faites-vous ? | Titre « Nous développons l'IA qui fait avancer votre entreprise. » et une phrase qui nomme les trois piliers : intégrer l'IA à vos processus, développer vos logiciels SaaS, former vos équipes |
| Par où commencer ? | « Démarrer un projet », « Faire le diagnostic IA », et en bas de l'écran l'index des trois piliers (numéro, nom, promesse en trois mots), chaque entrée menant à son pilier sur la page |

Le titre du site, la signature du footer et la description pour les moteurs de recherche
reprennent ce positionnement : « Studio de développement IA » (`Metadata`, `Brand`,
`Home.metaDescription`).

## 2. Parcours de la page

| # | Section | Rôle | Mouvement |
|---|---|---|---|
| — | Héros | Le message, le cœur 3D, l'index des piliers | Cœur three.js (pointeur, défilement), titre mot par mot, indicateur de défilement |
| 01 | Notre métier | Une phrase : une seule équipe, de l'atelier à la production | Texte qui s'allume mot par mot au défilement |
| 02 | Ce que nous faisons | Les trois piliers et leurs sept offres | Texte dans le flux, scène collante qui suit le pilier lu (grand écran) ; scène sous chaque pilier (mobile) |
| 03 | Ingénierie | Nos standards : quatre engagements vérifiables | Scène « éditeur de code » : le code s'écrit, puis la chaîne de contrôle passe au vert |
| — | Stack | Les technologies de la plateforme | Bandeau continu |
| 04 | Réalisations | Les vrais produits de la plateforme (captures réelles, données de démonstration) | Galerie épinglée qui défile à l'horizontale (grand écran) ; défileur natif ailleurs |
| 05 | Méthode | Quatre étapes et leurs livrables | Ligne tracée par le défilement |
| 06 | Diagnostic IA | L'expérience interactive publique | Révélation en rideau |
| 07 | Contact | Appel final, deux routes et le devis | Bouton rond magnétique |

Les sections « Nos engagements » et « AI Academy » de la version précédente ne disparaissent pas
de la page :
- les engagements rejoignent la section Ingénierie ;
- l'Academy est le troisième pilier.

Le carrousel de produits devient la galerie des réalisations.

## 3. Direction artistique

- **Fond** : toute la page est graphite profond (`theme-inverse`) ; le header passe en graphite
  (`data-header-overlay`), le footer prolonge la page.
- **Accent** : le rouge signature, réservé au cœur 3D, aux numéros, aux mots en italique et aux
  actions.
- **Typographie** :
  - Space Grotesk très grand pour les titres ;
  - Instrument Serif italique pour les mots-clés et les numéros de piliers (I, II, III) ;
  - JetBrains Mono pour les surtitres, les badges et le code.
- **Trame** : une grille fine d'ingénieur derrière le héros, qui s'efface depuis le centre.

![Offre, scène du pilier I](captures/nuit/offre-1440.webp)

## 4. Scènes animées

Ce sont des compositions en HTML, SVG et CSS pilotées par une horloge (`SceneClock`). Elles
bouclent tant qu'elles sont visibles, sans bouton pause, conformément à la décision du
11/11/2026.

| Scène | Pilier | Ce qu'elle montre | Badge |
|---|---|---|---|
| Automatisation | I | Un e-mail, un formulaire et un document arrivent ; l'agent IA les route vers le CRM, l'ERP et le support ; un journal raconte l'action | Illustration |
| Application | II | Une application de gestion se compose : menus, indicateurs, graphique, documents triés par l'IA. Aucun chiffre | Maquette |
| Parcours | III | Les modules d'une formation se valident, l'anneau de progression se remplit, le certificat apparaît | Illustration |
| Code | Ingénierie | Un point d'entrée d'API s'écrit ligne par ligne, puis lint, tests et déploiement passent | Extrait |

## 5. Accessibilité et performance

| Situation | Comportement |
|---|---|
| Mouvement réduit | Cœur 3D en image fixe ; scènes à l'état final ; texte allumé ; galerie en défileur natif ; ni Lenis, ni header masqué |
| Sans JavaScript | Tout le contenu est rendu côté serveur, à l'état final |
| Sans WebGL | Pas de canvas, le halo rouge en CSS reste |
| Lecteur d'écran | Scènes décoratives masquées (`aria-hidden`) ; le texte voisin porte l'information ; numéros décoratifs masqués |
| Clavier | Tous les liens des piliers sont dans le flux ; la galerie fait défiler la page jusqu'à la carte qui reçoit le focus |
| Performance | three.js est chargé après l'interactivité ; rendu suspendu hors écran et onglet masqué ; moins de points sur mobile et sur les appareils modestes |

![Mobile, 390 px](captures/nuit/mobile-390.webp)

## 6. Pages intérieures (31/12/2026)

La direction s'étend à tout le site public :
- Solutions et fiches offre ;
- Services, Portfolio, Innovation Lab, Insights, À propos ;
- Academy : catalogue, cours, vérification de certificat ;
- Contact, Devis, Diagnostic IA et ses résultats ;
- pages légales et page 404.

L'espace client, le back-office et l'authentification gardent leur thème : ce sont des écrans de
travail denses, déjà traités à part (connexion et inscription en deux colonnes sombres).

- **Un seul point d'application** : les pages publiques sont regroupées dans le groupe de routes
  `app/[locale]/(marketing)`, sans effet sur les URL. Son `layout.tsx` les enveloppe dans
  `NightPage` (`components/layout/night-page.tsx`). Une nouvelle page publique est sombre sans
  rien ajouter. La page 404, hors du groupe, utilise directement `NightPage`.
- **Jetons** : `.theme-night` (`src/styles/tokens.css`) reprend la portée sombre et l'ajuste
  pour une page entière :
  - fond graphite le plus profond, surfaces un cran plus claires ;
  - teinte « glacier » remplacée par du graphite ;
  - couleurs d'état éclaircies : erreur `red-300`, succès `green-300`, avertissement `amber-300`.

  Les contrastes sont vérifiés par `tokens.test.ts`, bloc « night scope ».
- **En-têtes de page** (`PageHeader`) : la grille d'ingénieur et le halo rouge du héros, un
  point « en direct » devant le surtitre, l'illustration dans un bloc sombre cerné.

![Solutions, 1 280 px](captures/nuit/solutions-1280.webp)
