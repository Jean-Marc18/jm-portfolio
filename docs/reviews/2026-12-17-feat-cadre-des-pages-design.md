# Revue d'interface, feat/cadre-des-pages, 2026-12-17

**Verdict**: Approve

## Périmètre

| Champ | Valeur |
| --- | --- |
| Target | `feat/cadre-des-pages` par rapport à `feat/refonte-slush` (la branche qu'elle empile) |
| Base | `feat/refonte-slush` à `59d8834` |
| Head | `feat/cadre-des-pages` à `7e63402` |
| Commits | 3 commités, 0 fichier non commité |
| Interface files | 11 : `frame.css`, `globals.css`, `layout.tsx`, `FlipPill.tsx`, `SiteNav.tsx`, `SiteBand.tsx`, `SiteFooter.tsx`, `LanguageSwitch.tsx`, `dictionaries.ts`, et les suppressions `Header.tsx`, `Footer.tsx`, `ThemeSwitch.tsx` |
| Excluded | `studio/schema.json` et `web/sanity.types.ts` (générés), `logo-portrait.jpg` (binaire), le schéma et le script d'import Sanity, la chaîne de contenu (`types`, `defaults`, `queries`, `getSiteContent`, `SiteContentContext`) : pas d'interface |
| Surfaces expanded | le layout racine, donc les six pages (accueil, travaux, services, à propos, contact, page projet) ; aucun autre consommateur |
| Rules | DESIGN.md présent (validé le 17/12/2026), niveau Alpha (en-tête du scope), plateforme web |

## Couverture

| Domaine | Ce qui a été inspecté | Résultat |
| --- | --- | --- |
| Direction | valeurs de `frame.css` contre les tokens ; composants `nav-pill`, `button`, `band`, `logo`, `footer`, `footer-link` ; côte à côte avec `docs/design/directions/e-da-slush/accueil.html` à 1440 et 390 px | 3 constats |
| Accessibility | ordre de tabulation, focus visible (pastilles, logo, ronds, liens du pied, lien d'évitement), noms accessibles, menu « + » (aria-expanded, Échap, retour du focus), pastilles escamotées toujours atteignables, tailles de cible, contenu qui défile | Clear après correction (2 constats corrigés) |
| Layout | 320, 390, 521, 600, 720 (zoom à 200 %), 760, 1024, 1440 px ; points de rupture 520 et 760 de DESIGN.md | Clear |
| Writing | chaînes nouvelles dans `dictionaries.ts` (FR et EN), libellés des boutons et du rond de langue | Clear |
| Typography | `type-action`, `type-label`, `type-title`, `type-title-xl` ; tailles écrites en dur | compté dans le constat Direction sur les valeurs hors tokens |
| Color | chaque paire de couleurs introduite, calculée depuis les tokens (voir Vérification) | Clear |
| States | pastille : survol, focus, page en cours ; « + » : ouvert, fermé ; rond de langue : survol, focus | Clear après correction (1 constat corrigé) |
| Motion | durées et courbes contre les tokens ; mouvement réduit dans le CSS et dans GSAP | compté dans le constat Direction ; mouvement réduit respecté |
| Platform conventions | liens en `<a>` (Next `Link`), actions en `<button>`, retour arrière, survol jamais seul accès | Clear |

## Constats

| Severity | Domain | Status | Location | Before | After | Why |
| --- | --- | --- | --- | --- | --- | --- |
| MEDIUM | Direction | Introduced | `web/app/styles/frame.css:68`, `:110`, `:128`, `:163`, `:210`, `:250`, `:257`, `:263`, `:264`, `:267`, `:309`, `:334`, `:365` | (ancien cadre) | `opacity 150ms ease-out`, `font-size: 15px`, `transition: transform 1s …`, `gap: 6px`, `gap: 10px`, `margin: 0 0 28px`, `margin: 40px 0 0`, `font-size: 12px`, `padding: 10px …` | Des valeurs écrites en dur hors des tokens : une durée (0,15 s, 1 s), des tailles de texte (15 px pour les boutons du pied et les liens, alors que `footer-link` demande `body`, 18 px ; 12 px pour les pastilles sous 760 px, alors que `nav-pill` demande `action`, 14 px), des écarts hors de l'échelle de 4 (6 et 10 px). Toutes viennent de l'écran approuvé, que DESIGN.md n'a pas reprises. Correctif : sur une branche à part, inscrire dans DESIGN.md celles que Jean-Marc garde (MF-018), puis les lire depuis les tokens ; sinon, revenir aux tokens existants. |
| LOW | Direction | Introduced | `web/components/layout/frame/SiteNav.tsx:106`, `web/app/styles/frame.css:345` | (DESIGN.md : sous 520 px, la navigation ne garde que Travaux et Contact) | le rond « + » qui fait entrer Travaux, Services et À propos | Jean-Marc a choisi le « + » pendant la construction, mais ce choix n'est consigné ni dans DESIGN.md, ni dans `direction.md`, ni dans une pull request. La prochaine session lira l'ancienne règle. Correctif : l'écrire dans DESIGN.md, sur sa propre branche, avec la date et ses mots. Même chose pour le rond de langue, que DESIGN.md ne mentionne pas. |
| LOW | Direction | Introduced | `web/app/styles/frame.css:21` | (pages sur fond crème, sans carte) | `background: var(--bg);` | La carte de page garde le crème de l'ancien design, que DESIGN.md écarte (« À éviter : le crème et l'orange »). C'est voulu pour la transition : les pages restent lisibles jusqu'à leur migration (features 6 à 11). À retirer à la dernière page migrée. |

## Corrigé pendant la revue

Trois constats de la première passe sont corrigés sur la branche et vérifiés au rendu :

| Severity | Domain | Correction | Vérification |
| --- | --- | --- | --- |
| HIGH | States | La page en cours est soulignée (`web/app/styles/frame.css`, `.flip-pill[aria-current="page"] .flip-pill__back`) : elle se reconnaît sans la couleur. | `text-decoration-line: underline` sur Services, capture à 1440 et 390 px. |
| MEDIUM | Accessibility | Un bouton au bord droit de la bande arrête et relance le défilement de la bande et des tuiles (`SiteBand.tsx`, `lib/motion/marquee.ts`), avec un nom accessible qui suit son état. Il disparaît en mouvement réduit, où rien ne défile. | Position des deux pistes identique à 1,5 s d'écart après la pause, reprise au second clic. |
| MEDIUM | Accessibility | Les pastilles gardent 40 px de haut sous 760 px, la valeur de `nav-pill`. | Hauteur mesurée : 40 px à 390 px ; aucun débordement de 320 à 1024 px. |

Les 44 px conseillés pour le doigt ne sont pas atteints : DESIGN.md fixe 40 px, et c'est lui qui fait foi.

## Pré-existant

| Severity | Domain | Location | Issue |
| --- | --- | --- | --- |
| LOW | Direction | `web/components/ui/Pill.tsx:15` et 86 autres lignes | 87 couleurs hors palette dans les pages pas encore migrées (`design.mjs`) ; le cadre n'en ajoute aucune. |

## Vérification

- **Contrôle des couleurs** : `node .github/scripts/design.mjs` donne 87 couleurs hors DESIGN.md, aucune dans les fichiers de ce changement. Les couleurs des drapeaux portent chacune un `design-exception`.
- **Lint de DESIGN.md** : `npx --yes @google/design.md@0.5.0 lint DESIGN.md` donne 0 erreur et 0 avertissement.
- **Contrastes** (WCAG, calculés depuis les tokens) : noir sur blanc 21:1 ; blanc sur noir 21:1 ; `#C8C8D0` sur noir 12,6:1 ; noir sur bleu `#4DA2FF` 7,9:1 ; noir sur vert `#55DB9C` 12:1 ; noir sur jaune, sur lavande : plus de 14:1 ; noir sur orange `#FB4903` 6,1:1 ; blanc sur violet `#5C4ADE` 6,0:1. Focus violet : 3,5:1 sur noir, 6,0:1 sur blanc, 5,5:1 sur la carte crème. Pastille jaune contre pastille blanche : 1,4:1 (voir le constat HIGH).
- **Rendu** (Chrome sans interface, largeur réelle par les métriques d'appareil, `innerWidth` confirmé) :
  - page en cours sur les six pages, une page projet comptant comme Travaux : conforme ;
  - pastilles escamotées en descendant, rendues en remontant et au focus du clavier : conforme ;
  - ordre de tabulation : lien d'évitement, logo, Travaux, Services, À propos, langue, Contact : conforme ;
  - menu « + » à 390 px : fermé, pastilles cachées et hors de la tabulation ; ouvert, aria-expanded à true ; Échap referme et rend le focus au « + » ; un clic ailleurs et un changement de page referment : conforme ;
  - rond de langue : bascule FR et EN, cookie écrit : conforme ;
  - aucun débordement ni chevauchement à 320, 521, 600, 720, 760, 1024 px, menu ouvert compris.
- **Côte à côte avec l'écran approuvé** (`accueil.html`, 1440 et 390 px) : même place pour la bande, le logo, les pastilles, le titre du pied, les boutons et les tuiles. Les écarts restants viennent de DESIGN.md, qui fait foi : le titre du pied plafonne à 104 px contre 112, les tuiles descendent à 54 px contre 64 sur mobile. Le menu « + » et le rond de langue viennent des choix de Jean-Marc.
- **Mouvement réduit** : transitions coupées dans le CSS (`prefers-reduced-motion`), boucles GSAP non lancées (`prefersReducedMotion()`).

Not verified : le rendu sur Safari (et son repli du ressort en `cubic-bezier`), un vrai lecteur d'écran (NVDA, VoiceOver).
