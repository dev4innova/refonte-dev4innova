# 11 — Studio clair (31/12/2026)

Cette étape répond au retour sur le « studio de nuit » (doc 10). Le responsable du projet trouve
le site trop noir, les titres trop grands et le rendu encore proche de l'ancienne version. Il veut
un site **blanc, premium, très lisible**, avec un bouton clair/sombre. Il demande aussi de retirer
les pages hors de la direction des trois piliers.

## 1. Thème

| Point | Décision |
|---|---|
| Par défaut | Clair, sur fond blanc pur, quelle que soit la préférence du système |
| Sombre | Bouton lune/soleil dans l'en-tête ; choix mémorisé et appliqué avant l'affichage (ADR-0022) |
| Bascule | Le nouveau thème s'ouvre en cercle depuis le bouton (View Transitions), sauf si le mouvement est réduit |
| Portée | Site public et page 404 (`SitePage`) ; l'espace client et le back-office restent clairs |
| 3D | Le cœur de points change de rendu en direct : encre graphite et rouge sur blanc, lumière additive sur graphite |

## 2. Direction artistique

L'objectif est de rompre avec la version précédente.

- **Typographie** :
  - les titres passent en **Geist**, une grotesque serrée et contemporaine, à la place de
    Space Grotesk ;
  - leur poids passe de gras à demi-gras ;
  - **l'échelle des titres est réduite d'environ 25 %** : le titre principal culmine à 4,5 rem
    au lieu de 6,5 rem.
- **Mot d'accent** : un dégradé rouge dans la même police, à la place de l'italique à
  empattements.
- **Surtitres** : des pastilles arrondies avec un point rouge, à la place des surtitres mono en
  capitales.
- **En-tête flottant** : une barre arrondie translucide (flou d'arrière-plan) détachée du bord.
- **Fonds** :
  - une aurore lente, faite de deux halos colorés en dérive, derrière le héros et les en-têtes
    de page ;
  - une « scène » dégradée avec une grille fine derrière les animations produit, les
    illustrations, les panneaux latéraux et les appels à l'action ;
  - une bande grise douce pour rythmer la page (méthode, pied de page).
- **Interaction** : un halo suit le pointeur sur les cartes (`Spotlight`, pointeur fin seulement)
  et les cartes se soulèvent au survol.
- **Noir réservé** :
  - aux fenêtres des scènes animées (écrans d'application) ;
  - au bouton principal ;
  - aux petites tuiles d'icônes.

  Le pied de page et les blocs autrefois noirs suivent le thème.

## 3. Structure et contenu

Navigation principale : **Solutions · Academy · Diagnostic IA · À propos**, avec le bouton
« Nous contacter ». Elle colle aux trois piliers (Solutions IA, Produits SaaS, Academy) et à la
porte d'entrée du diagnostic.

| Page | Décision |
|---|---|
| Innovation Lab | **Retirée**. Hors des trois piliers ; l'adresse redirige vers Solutions (301) |
| Services | Retirée de la navigation et du sitemap. Page gardée : alimentée par le CMS et utilisée par le formulaire de devis |
| Portfolio, Insights | Retirées de la navigation et du sitemap tant qu'aucun contenu n'est publié. Pages gardées pour le CMS ; les contenus publiés restent dans le sitemap |

## 4. Captures

![Accueil, clair, 1 440 px](captures/clair/accueil-1440.webp)
![Accueil, sombre, 1 440 px](captures/clair/accueil-sombre-1440.webp)
![Offre et scène animée, 1 440 px](captures/clair/offre-1440.webp)
![Solutions, 1 440 px](captures/clair/solutions-1440.webp)
![Accueil, 390 px](captures/clair/mobile-390.webp)

## 5. Accessibilité et qualité

- Les contrastes des deux thèmes sont vérifiés par `tokens.test.ts`.
- axe ne relève aucune violation sur toutes les pages publiques en clair et sur cinq pages en
  sombre (tests E2E).
- Les mots du manifeste non encore « allumés » par le défilement gardent un gris lisible (AA).
- Le mouvement réduit coupe l'aurore, la bascule animée et les scènes. La 3D affiche alors une
  image fixe.
