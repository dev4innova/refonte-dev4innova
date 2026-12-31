# ADR-0022 — Site public clair par défaut, thème sombre au choix du visiteur

- **Statut** : Proposé
- **Date** : 31/12/2026
- **Contexte de la décision** : retour du responsable du projet sur la direction « studio de nuit » (doc 10)

## Contexte

La direction « studio de nuit » rendait tout le site public sombre. Le responsable du projet la
juge trop noire. Il demande un site blanc par défaut, avec un bouton pour passer en sombre.

## Décision

1. **Clair par défaut.** Le site public s'affiche en clair, même si le système du visiteur est en
   sombre : la préférence système n'est pas suivie, c'est un choix de marque.
2. **Thème sombre au choix.**
   - Un bouton dans l'en-tête (`ThemeToggle`, `aria-pressed`) pose `data-theme="dark"` sur
     `<html>`.
   - Le choix est gardé dans `localStorage` (`d4i-theme`).
   - Un script en ligne dans `<head>` (`THEME_SCRIPT`, constante du code) l'applique avant
     l'affichage : pas d'éclair blanc.
3. **Portée.**
   - Les jetons sombres ne s'appliquent que dans `SitePage` (`.theme-site`), ainsi qu'à
     l'en-tête et au pied de page de ces pages. `SitePage` enveloppe le groupe de routes
     `app/[locale]/(marketing)` et la page 404.
   - L'espace client et le back-office restent clairs. Le bouton y est masqué en CSS.
4. **Bascule animée.** Le nouveau thème s'ouvre en cercle depuis le bouton (View Transitions API),
   seulement si le navigateur la gère et que le mouvement est autorisé.
5. **3D.** Le cœur three.js (ADR-0021) change de rendu sans être reconstruit (`CoreHandle.theme`) :
   - en sombre, mélange additif ;
   - en clair, mélange normal et points graphite.

## Conséquences

- Les contrastes des deux thèmes sont vérifiés :
  - `tokens.test.ts` couvre la portée sombre ;
  - les tests E2E axe passent sur les pages en clair et sur cinq pages en sombre.
- L'ADR ne demande aucune dépendance : ni next-themes, ni bibliothèque de thème.
- Le script en ligne est compatible avec l'en-tête de sécurité actuel. Une future
  Content-Security-Policy complète devra l'autoriser, par hash ou par nonce.
- Les composants publics utilisent les jetons sémantiques (`bg-background`, `text-foreground`,
  etc.). Les classes « inverse » restent réservées aux surfaces volontairement sombres, comme
  les fenêtres des scènes animées.

## Alternatives écartées

- **Suivre `prefers-color-scheme`** : un visiteur en mode sombre verrait le site sombre par
  défaut, ce qui contredit la demande.
- **Cookie lu côté serveur** : il rendrait les pages dynamiques et perdrait le rendu statique
  (Cache Components) pour un bénéfice faible.
