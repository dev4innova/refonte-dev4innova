# ADR-0020 — Système de mouvement : scroll fluide Lenis et primitives maison

- **Statut** : Proposé
- **Date** : 2026-12-21
- **Tâches liées** : TASK-047

## Contexte
La refonte « studio de développeurs » (doc `refonte-creative-tech-studio/09`) demande un mouvement
au niveau des sites de studios : défilement fluide, titres révélés mot par mot, blocs qui
grandissent au défilement, footer en rideau, boutons magnétiques. Le site de référence obtient
ces effets avec Lenis et GSAP (ScrollTrigger, SplitText).

Contraintes du projet :
- aucune dépendance payante ;
- budget de performance (LCP ≤ 1 s, CLS ≤ 0,02 en local) ;
- WCAG 2.2 AA, dont le respect de `prefers-reduced-motion` ;
- contenu lisible sans JavaScript (rendu serveur, Cache Components).

## Décision
- **Lenis** (licence MIT, environ 4 ko compressés, version épinglée) pour l'inertie de la molette.
  Le tactile et le clavier gardent leur défilement natif. Lenis est désactivé en mouvement
  réduit et suspendu tant qu'une boîte de dialogue verrouille la page (`body[data-scroll-locked]`).
- **Primitives maison**, sans GSAP, dans `src/components/motion` :
  - `scroll-engine` : une seule écoute passive du défilement, une mise à jour par image ;
  - `Scrub` : expose la progression du défilement en variable CSS `--scrub` (0 à 1), dont le
    CSS tire les transformations ;
  - `SplitWords` : découpe un titre en mots masqués, rendu côté serveur ; animation CSS au
    chargement, ou à l'entrée dans l'écran via `Reveal` ;
  - `Magnetic` : attraction vers le pointeur, pointeurs précis seulement ;
  - `SmoothScroll` : Lenis et header masqué à la descente.
- Seules l'opacité, les transformations et `clip-path` sont animées : aucun décalage de mise en
  page. Sans JavaScript ou en mouvement réduit, chaque élément est dans son état final.

## Alternatives considérées
- **GSAP + ScrollTrigger + SplitText** (gratuits depuis 2025) — très complets, mais environ 45 ko
  compressés de plus pour des effets que quelques dizaines de lignes couvrent. Leurs styles en
  ligne posés côté client sont aussi plus difficiles à concilier avec le rendu serveur et le
  mouvement réduit.
- **Framer Motion** — même coût, et chaque élément animé devient un composant client.
- **Animations CSS pilotées par le défilement** (`animation-timeline`) — idéales, mais absentes
  de Firefox. Elles ne servent qu'à la barre de progression de lecture, qui disparaît là où
  elles ne sont pas prises en charge.
- **Défilement natif seul** — sans dépendance, mais sans l'inertie demandée.

## Conséquences
- Une dépendance de plus à maintenir (`lenis`), à mettre à jour avec une version publiée depuis au
  moins deux semaines.
- Les tests E2E couvrent le mouvement réduit (rien ne bouge, pas de Lenis), le header masqué puis
  rappelé, et le nom accessible des titres découpés.
- À surveiller : le LCP du titre d'accueil (animé dès le chargement) et toute zone défilante
  interne, à marquer `data-lenis-prevent` si un jour il y en a.
