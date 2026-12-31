# ADR-0021 — Héros 3D avec three.js et scènes animées maison (sans Remotion)

- **Statut** : Proposé
- **Date** : 2026-12-31
- **Tâches liées** : TASK-047

## Contexte
Après la mise en ligne du lot « studio de développeurs » (ADR-0020), le responsable du projet
juge la page d'accueil pas assez premium pour une agence d'experts développeurs. Il demande :
- de la 3D ;
- des animations « à la Remotion » ;
- un défilement fluide et un message immédiatement compréhensible, construit sur les trois piliers
  de l'offre.

Contraintes :
- aucune dépendance payante ;
- budget de performance (LCP ≤ 1 s, CLS ≤ 0,02 en local) ;
- WCAG 2.2 AA, `prefers-reduced-motion` respecté ;
- contenu lisible sans JavaScript ;
- pas de bouton pause sur les animations en boucle (décision produit du 11/11/2026).

## Décision
1. **three.js** (licence MIT, version épinglée `0.187.0`) pour le cœur 3D du héros
   (`components/motion/hero-core.ts`) :
   - une sphère de points animée par un champ de bruit et trois orbites, une par pilier ;
   - le pointeur incline la scène, le défilement l'ouvre.

   Le module est chargé à la demande, une fois le navigateur inactif (`requestIdleCallback`), et
   ne retarde jamais le premier affichage. Le rendu s'arrête hors de l'écran et quand l'onglet est
   masqué. Il se réduit à une image fixe en mouvement réduit, et à rien sans WebGL : le halo CSS
   reste. Les couleurs sont lues dans les jetons CSS.
   Pas de `@react-three/fiber` : une seule scène, sans état React, n'en a pas besoin.
2. **Scènes animées maison** (`components/scenes`) plutôt que **Remotion**. Remotion sert à
   produire des vidéos. Sa licence n'est gratuite que pour les particuliers et les petites
   structures (au plus 3 personnes) ; au-delà, elle est payante. Il ajouterait aussi un lecteur
   lourd, pour un résultat qui ne serait qu'une vidéo, non indexable et non traduisible.

   Les scènes reprennent son principe, une composition pilotée par une horloge, avec du HTML, du
   SVG et du CSS :
   - `SceneClock` fait avancer une horloge en boucle. Chaque élément marqué `data-at`
     (en secondes) reçoit `data-on` à son heure, et le CSS anime le changement ;
   - les boucles continues (impulsions, paquets de données) ne tournent que si la scène est
     visible, active et l'onglet affiché ;
   - sans JavaScript ou en mouvement réduit, l'horloge ne démarre pas et tout reste à l'état final.
3. **Primitives de défilement** dans la lignée d'ADR-0020 :
   - `ScrollWords` : un texte qui s'allume mot par mot ; ses deux couleurs extrêmes respectent le
     contraste ;
   - `PillarStage` : une scène collante qui suit le pilier en cours de lecture. Le texte reste dans
     le flux, donc chaque lien reste accessible ;
   - `HorizontalGallery` : une galerie épinglée qui défile à l'horizontale sur grand écran. Ailleurs,
     c'est un défileur natif, accessible au clavier.

## Conséquences
- Environ 130 ko compressés de JavaScript en plus, chargés après l'interactivité, sur la seule
  page d'accueil.
- Les scènes sont des illustrations décoratives (`aria-hidden`). Le texte voisin dit la même
  chose, et chacune porte un badge (« Illustration », « Maquette », « Extrait »). La maquette
  SaaS ne montre aucun chiffre, pour ne pas laisser croire à des données réelles.
- Les tests unitaires couvrent la logique pure (`cueIsOn`, `activeStep`, `trackOffset`). Les tests
  E2E couvrent le changement de scène, la galerie et le mouvement réduit.
- Si une animation vidéo exportable devient un besoin (réseaux sociaux), Remotion pourra être
  réévalué hors du site, avec la licence adaptée à la taille de l'entreprise.
