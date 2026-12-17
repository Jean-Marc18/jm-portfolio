# 0001. Tokens, polices et contrôle des couleurs : décision

Le dossier de décision de la [spec 0001](index.md).

## Context

La direction « La DA de Slush » est validée (`DESIGN.md`, écrans approuvés dans `docs/design/directions/e-da-slush/`). Le code de `web/` porte encore l'ancien système :

- des variables CSS dans `web/app/globals.css` (`--bg #f7f5f0`, `--ink`, `--accent #ff5a1f`…), avec un bloc `html[data-theme="dark"]` ;
- les couleurs hsl de shadcn et `--radius` dans `web/tailwind.config.ts`, qu'aucun composant n'emploie ;
- les polices Geist et Plus Jakarta (`next/font/google`) et Labil Grotesk (`@font-face` local) ;
- 48 classes `.pf-*` en CSS pur, une dizaine de composants en classes Tailwind ;
- un gabarit de courriel (`web/emails/ContactEmail.tsx`, React Email) aux couleurs en dur.

Le contrôle `node .github/scripts/design.mjs`, lancé par la CI, relève environ 89 couleurs hors palette dans `web/`. La version du projet lit encore `docs/design/`, que le kit ignore désormais.

Ces forces ont pesé sur la décision :

- **Une seule PR.** Elle porte la direction et toute la migration vers `develop`, et elle ne s'ouvre qu'une fois le contrôle vert. Entre deux jalons, le site doit rester lisible : chaque page se migre dans sa propre feature (4 à 11).
- **La licence de General Sans.** C'est l'ITF Free Font License 2.0 (17/08/2026), lue dans `License/FFL.txt` de l'archive officielle. Elle autorise l'auto-hébergement « for use on your own websites », y compris pour un usage commercial, sans mention obligatoire. Elle interdit de mettre les fichiers à disposition « through … repository … publicly accessible servers », et toute modification : « subsetting, format conversion ». Le dépôt `jm-portfolio` est public.
- **Archivo** est sous licence OFL et se charge par `next/font/google`, avec l'axe de largeur `wdth` (62 à 125) : la direction utilise la largeur 62 %.
- **Le format `DESIGN.md` 0.5.0** refuse `linear()` dans `timingFunction`. Le ressort exact n'existe donc que dans la prose (« Motion ») ; l'en-tête n'en donne qu'une approximation en `cubic-bezier`.
- **Le courriel** : React Email écrit les styles en ligne et ne lit pas de variables CSS.

## Options considered

### Option 1 : variables CSS lues par Tailwind, polices par next/font, General Sans téléchargée au build

Les tokens deviennent des variables CSS, que le thème Tailwind référence. Les styles de texte sont des classes déclarées par un plugin Tailwind. Archivo passe par `next/font/google` ; General Sans par `next/font/local`, à partir d'un fichier téléchargé avant chaque build.

**Pros**:

- Une seule source pour les classes Tailwind et pour le CSS pur des `.pf-*` qui restent à migrer.
- Les polices sont préchargées et servies par le site, avec des polices de repli aux métriques ajustées.
- La licence de General Sans est respectée sans rendre le dépôt privé.

**Cons**:

- Le build dépend de Fontshare et d'une adresse de téléchargement qu'il ne documente pas.
- Les valeurs sont écrites deux fois (`tokens.css` et `palette.ts`), et rien ne contrôle que leurs noms concordent.

### Option 2 : thème Tailwind généré par `design.md export json-tailwind`

L'outil du format produit le `theme.extend` à partir de `DESIGN.md`.

**Pros**:

- Rien n'est recopié à la main.

**Cons**:

- Le CSS pur ne peut pas lire le thème, alors que 48 classes `.pf-*` en dépendent pendant la migration.
- L'outil est en version alpha, et il ne connaît pas le ressort exact, qui n'est écrit que dans la prose.

### Option 3 : General Sans par le CDN Fontshare

Une balise `<link>` vers l'API Fontshare, que la licence prévoit.

**Pros**:

- Rien à télécharger ni à maintenir.

**Cons**:

- Chaque visite contacte Fontshare, le texte peut sauter au chargement (AC-3 non tenu), et l'API peut être coupée sans préavis.

## Rationale

La migration se fait page par page, sur plusieurs jalons. Pendant ce temps, du CSS pur (`.pf-*`) et des classes Tailwind cohabitent : seules des variables CSS servent les deux. Prendre les noms de `DESIGN.md` évite une table de correspondance, et c'est ce que demande la feature (« un nom unique »).

Pour General Sans, la licence ferme le dépôt public mais ouvre l'auto-hébergement. Le téléchargement au build est la seule voie qui garde à la fois le dépôt public, des polices sans saut, et aucun tiers côté visiteur. L'empreinte SHA-256 transforme la dépendance à une adresse non documentée en échec visible plutôt qu'en police changée en silence.

La cohabitation suit le schéma de l'étrangleur (le nouveau pousse à côté de l'ancien, puis l'ancien est retiré). Les couleurs shadcn, qu'aucun composant n'emploie, sont remplacées tout de suite, sans risque.
