# Direction visuelle

Status: validated (17/12/2026, direction « La DA de Slush »)
Approved screens: docs/design/directions/e-da-slush/

Situation : refonte. Le `DESIGN.md` actuel consigne ce que le site livrait au 16/12/2026 (papier crème, un seul orange `#FF5A1F`). Ce qu'il en rejette, dans ses mots : « cette couleur-là propre à Claude que je n'aime pas. L'orange et la couleur crème là. »

## Brief

- Pour qui : les clients et les recruteurs, à égalité.
- Le sentiment : ce qu'il fait aujourd'hui, dans ses mots : « Je construis avec des agents IA, et j'ai écrit la méthode qui fait que ce qu'ils produisent tient. » et « Je conçois et livre des produits complets avec l'IA, du premier écran à la production, avec la rigueur d'un développeur qui a fait ses classes. » Le front-end n'est plus le titre ; il est la preuve. Pas de « en fintech » : « ça me cloisonne ».
- Les mots : cool, dynamique, vivant (ses premiers mots) ; joueur ; net, précis ; chaleureux, humain.
- Ne doit pas ressembler à : le crème et l'orange de Claude ; aucun des looks par défaut (fond presque noir avec un seul accent acide ; le journal ; le kit SaaS ; l'habillage de gabarit).
- Les écrans clés : l'accueil, et la page projet de Maedow (`/projets/[slug]`).
- Ce qui reste : le nom, le français et l'anglais, le contenu géré dans Sanity.

Brief validé le 16/12/2026. Sources lues pour le rédiger : `AGENTS.md`, le CV publié (`web/public/cv-jean-marc-koffi.pdf`), les dépôts GitHub de Jean-Marc18 et de maedow-arch.

## Sources

- Branchées : Inspo, le 16/12/2026 (endpoint hébergé, outils en lecture seule ; conditions lues le 16/12/2026 sur github.com/Nutlope/inspo).
- Refusées : Refero, pour cette fois (payant).
- Inutilisable : Mobbin, branché mais sans abonnement payant (« Mobbin MCP requires a paid plan »).
- Autres : aucune.
- Skills design déjà installés : frontend-design, impeccable, ui-ux-pro-max, interfaces ; aucun à chercher.

## Références

Candidats tirés d'Inspo, montrés sur `docs/design/references.html` (un premier tri, fait sans voir les captures, a été annulé).

1. **Slush** (Inspo, <https://slush.app/defi>) : ce qui lui plaît, dans ses mots : « La typo condensée, Les pastilles de nav, Les animations aussi et les polices utilisées ». Ce qu'on lui prend : des titres très gras et condensés en très grand, une navigation en pastilles arrondies, du mouvement, et le couple de polices (Lateral pour les titres, Aeonik Pro pour le texte, leur licence est à vérifier chez leurs fonderies avant l'étape des directions).
2. **Agentcard**, version actuelle (<https://agentcard.com/>, capture pleine page déposée par Jean-Marc ; la capture d'Inspo montrait l'ancienne version, agentcard.sh) : ce qui lui plaît : « Le pied de page bleu ». Ce qu'on lui prend : un pied de page qui fait retour à une couleur pleine et vive, avec le nom écrit en lettres géantes sur toute la largeur.
3. **Daniel Sun, étude de cas « Stimulate »** (Inspo, <https://danielsun.space/stimulate>) : ce qui lui plaît : « Le grand visuel, Le récit, Les dispositions ». Ce qu'on lui prend, pour la page projet : un grand visuel pleine largeur qui pose le projet, une page qui raconte (contexte, choix, résultat) plutôt qu'une fiche, et sa mise en page.

Écartées : General Condition, Kelsey Dake, Buttondown, Rainbow (sans raison donnée).

## Directions

Trois directions, nées des trois références gardées et du brief. Contenu des aperçus : le vrai contenu du site (`web/lib/i18n/dictionaries.ts`), la photo `web/public/photo1.jpg`, et pour Maedow les textes de son `AGENTS.md` et de son `brand/BRAND.md`, avec une vraie capture de l'application (septembre 2026, avant la décision D-206 qui retire les avatars). L'accroche de l'accueil est provisoire, la même dans les trois pour ne comparer que le design : les textes du site se réécrivent dans un lot à part.

### A. Bleu franc

- Références : Slush (titres condensés très gras en très grand, navigation en pastilles, mouvement) ; Agentcard (le pied de page en couleur pleine, le nom en lettres géantes).
- Couleurs : fond `#FFFFFF` ; surface `#EEF0FF` ; texte `#000000` ; texte atténué `#4B5160` ; accent `#2B2BFF` (bleu électrique, en grandes masses) ; sur accent `#FFFFFF`.
- Typo : titres en capitales condensées ultra grasses, Archivo (largeur 62, graisse 900, Google Fonts, OFL) ; texte General Sans (Fontshare, licence ITF FFL).
- Mise en page : titre géant sur trois lignes, la photo dans une pastille inclinée qui le coupe, navigation en pastilles ; les projets en grandes lignes dont le nom condensé occupe toute la largeur et qui se remplissent de bleu au survol ; pied de page bleu plein avec « JEAN-MARC KOFFI » sur toute la largeur.

```text
[JMK]                       (Travaux)(Services)(À propos)(●Contact)
DES AGENTS IA
AU TRAVAIL,  (photo en pastille inclinée)
DES PRODUITS QUI TIENNENT.
Je conçois et livre…            (Voir les projets) (Me contacter)
───────────────────────────────────────────────────────────
MAEDOW          Appel avec une équipe de postes IA        2026
CIBLEA          IA de candidatures optimisées             2025
MAEDOW FLOW …
██████████████ JEAN-MARC KOFFI (pied de page bleu) ██████████████
```

- Principes : le bleu agit en masses (fonds, remplissages), jamais en filet ; la typo fait le spectacle, sans illustration ; tout bouge d'un geste court (les lignes du titre montent, les pastilles rebondissent), et rien ne bouge sous `prefers-reduced-motion`.
- Looks par défaut : les évite tous. Le risque le plus proche est « un seul accent » : ici le bleu est une couleur de fond, sur blanc, pas un accent acide sur noir.

### B. Une couleur par projet

- Références : Slush (pastilles, mouvement) ; Stimulate (le projet raconté, le grand visuel) ; Agentcard (la couleur pleine).
- Couleurs : fond `#F3F4F8` (gris froid, pas crème) ; texte `#000000` ; texte atténué `#4A4F5E` ; une couleur pleine par projet : Maedow `#1E7A46` (le vert de sa marque), Ciblea `#6A3DF0`, Maedow Flow `#2452FF`, Maedow Arch `#FFD23F` ; sur couleur : `#FFFFFF` (noir sur le jaune).
- Typo : titres larges et ronds, très gras, en casse normale, Bricolage Grotesque (graisse 800, Google Fonts, OFL) ; texte Satoshi (Fontshare, licence ITF FFL).
- Mise en page : l'accueil empile les projets en grands panneaux de couleur pleine qui se recouvrent au défilement, chacun avec sa capture inclinée ; la page projet prend la couleur du projet en tête puis redevient claire pour le récit.

```text
Jean-Marc Koffi                    (Travaux)(Services)(Contact)
Des agents IA au travail,
des produits qui tiennent.      ( photo ronde )
┌──────────────── vert Maedow ─────────────────┐
│ Maedow             [capture inclinée]        │
├──────────────── violet Ciblea ───────────────┤
│ Ciblea             [capture inclinée]        │
└──────────────────────────────────────────────┘
```

- Principes : chaque projet a sa couleur et la garde partout (liste, page, pied de page) ; la couleur occupe tout le panneau ou rien ; les formes sont rondes et franches.
- Looks par défaut : les évite tous ; pas de cartes identiques (chaque panneau a sa couleur et sa composition), pas d'ombre grise.

### C. L'atelier annoté

- Références : Stimulate (le récit, les dispositions, le grand visuel) ; Slush (le mouvement, les pastilles).
- Couleurs : fond `#FFFFFF` ; texte `#000000` ; texte atténué `#4B4B57` ; surligneur `#FFE45C` (derrière les mots, jamais en texte) ; encre des annotations `#5B2EFF` ; sur encre `#FFFFFF`.
- Typo : titres Hanken Grotesk (graisse 800, Google Fonts, OFL) ; annotations Caveat (Google Fonts, OFL) ; texte Hanken Grotesk.
- Mise en page : la photo noir et blanc en grand, à gauche ; à droite le titre, avec un mot surligné ; les projets en bande horizontale de captures, chacune annotée à la main (« 6 agents, moins de 60 s ») ; la page projet suit le récit de Stimulate, avec des notes en marge.

```text
Jean-Marc Koffi                         (Travaux)(Contact)
┌──────────────┐  Des agents IA au travail,
│  photo N&B   │  des produits qui ▓tiennent▓.
│  en grand    │  Je conçois et livre…
└──────────────┘      ↖ « c'est moi, à Abidjan » (manuscrit)
[capture]  [capture]  [capture]  →  défilement horizontal
  « 6 agents »  « 17 règles »  « open source »
```

- Principes : la main de l'auteur se voit (annotations, surlignage) ; une seule photo, grande, jamais recadrée en rond ; le récit prime sur la grille.
- Looks par défaut : les évite tous. Le surligneur jaune n'est pas un fond crème : il ne couvre que des mots.

Les trois diffèrent deux à deux sur au moins deux axes : A (bleu en masses, capitales condensées, lignes pleine largeur), B (couleurs par projet, typo ronde, panneaux empilés), C (blanc et surligneur, grotesque et manuscrit, photo et bande annotée).

Polices de Slush : la base d'Inspo les nomme Lateral (Schick Toikka, payante, licence web au nombre de visiteurs, prix non affiché) et Aeonik Pro (CoType, nom introuvable sur le site de la fonderie). Ni l'une ni l'autre n'a pu être confirmée sur slush.app. Les aperçus utilisent des polices libres au dessin proche ; une police payante reste possible si Jean-Marc la choisit.

## Rendu (17/12/2026)

Les trois directions sont rendues sur les deux écrans clés, dans `docs/design/directions/` (`a-bleu-franc/`, `b-couleur-par-projet/`, `c-atelier-annote/`), et se comparent sur deux pages : `docs/design/directions/accueil.html` et `docs/design/directions/projet-maedow.html` (touches 1, 2, 3 ou flèches).

- Regardées à 1440 px et à 390 px réels. Les premières captures « à 390 px » de A étaient fausses : Chrome sans fenêtre ne descend pas sous 504 px, et rognait une page plus large. Rendue dans un cadre de 390 px, A tient.
- Corrigé avant de montrer : B, le nom sur trois lignes et les pastilles sur trois rangs dans l'en-tête mobile, et un vide dans les panneaux mobiles ; C, la bande de captures décalée par l'aimantation du défilement, l'annotation « c'est moi » sur le titre en mobile, l'annotation qui couvrait la capture et la note en marge mal placée sur la page projet.
- Contrastes mesurés, tous au-dessus de 4,5:1. B : blanc sur vert Maedow 5,35:1, sur violet Ciblea 5,93:1, sur bleu Maedow Flow 5,64:1, noir sur jaune Maedow Arch 14,54:1, vert sur gris 4,86:1, texte atténué sur gris 7,43:1. C : encre sur blanc 6,40:1, noir sur surligneur 16,50:1, texte atténué sur blanc 8,60:1, blanc sur encre 6,40:1. Le vert pâle `#D6EEDF` sur vert (4,37:1) a été écarté : tout texte sur couleur pleine est blanc.
- Images : les vraies captures des projets (`web/public/projects/`), la photo `photo1.jpg`, la capture du salon de Maedow.

Ce que chacune sert, et ce qu'elle coûte :

- **A. Bleu franc.** Elle l'emporte si l'on doit se souvenir de toi en un titre et une couleur : c'est la plus proche de Slush et d'Agentcard, la plus « cool, dynamique ». Elle coûte de la lisibilité (des capitales condensées sur des titres longs, et en anglais), elle met la photo et les projets derrière la typo, et un bleu électrique en grandes masses peut se lire comme une marque de produit tech.
- **B. Une couleur par projet.** Elle l'emporte quand ce sont les projets qui doivent parler : un client voit des produits, chacun reconnaissable partout ; c'est la plus joueuse. Elle coûte une règle à tenir : chaque projet ajouté dans Sanity demande sa couleur, mesurée, et la palette grandit. Le site a moins d'identité propre que tes projets, et les panneaux empilés sont longs à faire défiler sur mobile.
- **C. L'atelier annoté.** Elle l'emporte quand la personne et le récit priment : un recruteur voit comment tu penses ; c'est la plus chaleureuse, et la photo y est la plus grande. Elle coûte du spectacle (la moins frappante des trois), l'écriture manuscrite doit rester rare pour ne pas devenir un gadget, et chaque annotation est un texte de plus à écrire en français et en anglais.

## Choix

Le 17/12/2026, après avoir vu les trois directions sur les deux pages de comparaison. Jean-Marc combine, dans ses mots : « Une couleur par projet, L'atelier. Mais j'aime la section projets récents de bleu franc. »

Précisé ensuite, par ses réponses :

- Pris à B (Une couleur par projet) : « Une couleur par projet » (chaque projet garde sa couleur partout) et « La tête de page en couleur » (la page projet s'ouvre sur la couleur pleine du projet).
- Pris à C (L'atelier annoté) : « Les annotations à la main ».
- Pris à A (Bleu franc) : la section « Projets récents », une ligne par projet ; au survol, chaque ligne se remplit « de la couleur du projet » ; les noms en « capitales condensées ».
- Non retenus : la typo ronde et la photo aux quatre anneaux de B ; le fond blanc avec la grande photo, le surligneur et le récit en marge de C ; le bleu de A comme couleur du site.
- Rien n'a été dit contre l'une ou l'autre.

Le 17/12/2026, après le tour 1, Jean-Marc revient sur son choix : « Partons sur la DA de bleu condensé. Mais sans ma photo. » Lu comme A, Bleu franc (la seule des trois en bleu et en capitales condensées), sans la photo. La combinaison du tour 1 (`d-couleurs-annotees/`) reste dans les pages de comparaison, comme trace.

Le 17/12/2026, après le tour 2, Jean-Marc tranche : « Bon on prendra slush uniquement comme référence va sur le site et voit bien les animations, apparitions, transitions de pages, hover effect, etc. On ira de cette même DA. » Slush devient la seule référence ; Agentcard et Stimulate sont mis de côté. Retour à l'étape des directions : une direction dans la DA de Slush, après une étude de son mouvement sur le site même. Les directions A, B, C et la combinaison restent dans `docs/design/directions/`, comme trace.

## Étude de Slush (17/12/2026)

Lue sur <https://slush.app/> : le code des animations (script public du site), la feuille de style, et des captures image par image dans un Chrome piloté (chargement, survol, défilement, changement de page).

- **Outils** : Webflow ; GSAP 3.12 (ScrollTrigger, SplitText, Flip, CustomEase, Draggable, Inertia, Observer) ; Barba.js pour les transitions de pages ; Lenis pour le défilement doux (`lerp` 0,12) ; Lottie pour les icônes animées.
- **Deux courbes pour tout** : « slush », `cubic-bezier(0.65, 0.05, 0, 1)` (départ lent, arrivée nette), et « slush-bounce », un ressort qui dépasse d'environ 14 % puis se pose. Durée par défaut 0,525 s ; les survols durent 0,5 à 0,85 s.
- **Mise en page** : le fond de page est noir ; chaque section est une carte aux coins très arrondis (2,5em), posée à 0,75em des bords et de sa voisine. Une bande défilante lavande en haut de page. Titres en capitales condensées ultra grasses (Lateral), souvent inclinés ; texte en Aeonik Pro, petit. Palette : bleu `#4da2ff`, jaune `#ffd731`, lavande `#e9ccff`, vert `#55db9c`, orange `#fb4903`, violet `#5c4ade`, leurs teintes pâles (bleu pâle `#dceeff`), noir et blanc.
- **Chargement** : les lettres du grand titre glissent de la gauche (−0,25em, transparentes), une par une en partant de la dernière (0,015 s d'écart, 0,65 s, ressort) ; les blocs suivants montent de 3em ; les icônes surgissent de 20 % en tournant d'un quart de tour ; sur l'accueil, les lettres du logo défilent comme une machine à sous ; la navigation tombe du haut.
- **Navigation** : des pastilles blanches cerclées de noir ; chacune a une face de couleur. Au survol, la face blanche bascule vers le haut en 3D et la face de couleur monte avec un rebond ; la page en cours garde sa face de couleur. En défilant vers le bas, les pastilles s'escamotent vers le haut une à une ; elles reviennent en remontant. Le rond du logo tourne d'un tour entier au survol.
- **Apparitions au défilement** : les titres arrivent ligne par ligne en pivotant de 45° en profondeur ; les cartes arrivent de la droite, pivotées et réduites, avec le ressort ; un léger effet de parallaxe ; des bandes défilantes qui changent de sens avec le défilement ; une pile de cartes de couleur à faire glisser.
- **Transition de page** : la page quitte l'écran en devenant une carte aux coins arrondis, recule en profondeur et tourne comme dans un carrousel 3D, entre des panneaux de couleur tirés au hasard dans la palette, sur fond noir ; la page suivante arrive par la droite, se redresse et reprend tout l'écran (environ 2 s). Avec `prefers-reduced-motion`, un simple fondu.
- **Ce qui ne se reprend pas** : leurs illustrations 3D, leurs icônes Lottie, leurs textes, leur logo, et le code de leur site (aucune licence publiée). On reprend une manière de bouger, recodée.

## Direction E : la DA de Slush (17/12/2026)

Rendue sur les deux écrans clés, dans `docs/design/directions/e-da-slush/` (`accueil.html`, `projet-maedow.html`, `style.css`, `mouvement.js`), et ajoutée aux deux pages de comparaison sous le nom « La DA de Slush » (touche 5). Sans photo de Jean-Marc.

Repris de Slush, recodé :

- la page en cartes aux coins très arrondis sur fond noir, la bande lavande qui défile en haut, la palette entière (bleu, jaune, lavande, vert, orange, violet, leurs teintes pâles), les titres en capitales condensées ultra grasses, parfois inclinés ;
- les deux courbes (« net » `cubic-bezier(0.65, 0.05, 0, 1)` et le ressort) et la durée de 0,525 s ;
- le chargement : les lettres du nom roulent comme une machine à sous, les blocs montent, les vignettes surgissent en tournant, la navigation tombe du haut ;
- les pastilles à deux faces qui basculent en 3D au survol, la page en cours qui garde sa face de couleur, les pastilles qui s'escamotent en défilant vers le bas (au-dessus de 760 px), le rond du logo qui tourne d'un tour ;
- les titres qui arrivent ligne par ligne en pivotant, les cartes qui arrivent de la droite, la parallaxe, les bandes qui changent de sens avec le défilement ;
- la transition de page en carrousel 3D entre des panneaux de couleur, et le fondu à la place quand le système demande moins de mouvement ;
- les outils : GSAP 3.15.1 (ScrollTrigger, SplitText, CustomEase, tous gratuits depuis la 3.13) et Lenis 1.3.31 (MIT), versions lues dans leur documentation le 17/12/2026.

Décidé par l'agent, à corriger au tour suivant :

- l'accroche : « Je dirige les agents IA. Vos apps tiennent. » (Jean-Marc en sujet, d'après la règle sur les textes) ; variantes gardées : « J'orchestre l'IA. Le code tient. », « L'IA va vite. Je la fais tenir. », « Des agents IA bien menés. Des apps solides. » ;
- à la place des illustrations 3D de Slush, quatre vignettes faites des captures des projets, inclinées dans les coins du haut de page ;
- une couleur de tuile par projet, prise dans la palette : Maedow vert, Ciblea lavande, Maedow Flow bleu, Maedow Arch jaune ; au survol d'un projet, la capture se soulève et le bouton « Voir le projet » se remplit de cette couleur (lecture de la règle du survol, à confirmer) ;
- la section méthode, « Ma méthode, en open source », avec la pastille violette dans le titre ; quatre cartes de faits (2+ ans, Inexa, FR · EN, Abidjan) ; le pied de page « Un produit à construire ? » et le nom en tuiles de couleur qui défilent ;
- sur la page projet : la tête blanche, la capture du salon sur une carte verte, les postes de l'équipe en pastilles de couleur, le bloc « Projet suivant : Ciblea » en lavande ;
- les polices : Archivo (largeur 62, graisse 900, OFL) à la place de Lateral et General Sans (Fontshare, licence ITF FFL) à la place d'Aeonik Pro, toutes deux payantes ;
- sous 520 px, la navigation ne garde que Travaux et Contact.

Manque encore, faute de matière : des illustrations propres à Jean-Marc (les vignettes de captures en tiennent lieu), la pile de cartes à faire glisser, le curseur personnalisé.

Vérifié avant de montrer, à 1440 × 900 et à 390 × 844 réels (Chrome piloté, l'émulation descend désormais à 390 px) : chargement, défilement, survol des pastilles et des projets, départ et arrivée de la transition. Corrigé : le chargement qui démarrait tard, la navigation qui clignotait, les vignettes qui couvraient le nom, l'arrivée de la page suivante qui restait petite une seconde, la pastille Contact coupée en mobile, la pastille « open source » trop petite dans son titre.

Contrastes mesurés : noir sur bleu 7,93:1, sur jaune 15,02:1, sur vert 12,00:1, sur lavande 14,55:1, sur orange 6,06:1, sur bleu pâle 17,72:1, sur lavande pâle 18,90:1, sur jaune pâle 18,20:1 ; blanc sur violet 6,02:1 ; texte atténué `#4A4A55` sur blanc 8,74:1, sur bleu pâle 7,38:1. Écartés : le blanc sur orange (3,47:1) et le noir sur violet (3,49:1).

## Tours

### Tour 1 (17/12/2026)

La combinaison est rendue sur les deux écrans clés, dans `docs/design/directions/d-couleurs-annotees/`, et ajoutée aux deux pages de comparaison sous le nom « Couleurs de projet, annotées » (touche 4). Les tours suivants modifient ces fichiers sur place.

Repris tel que Jean-Marc l'a choisi :

- une couleur par projet, partout : Maedow `#1E7A46`, Ciblea `#6A3DF0`, Maedow Flow `#2452FF`, Maedow Arch `#FFD23F` ;
- la page projet s'ouvre sur la couleur pleine du projet (vert pour Maedow), la capture chevauche la tête de page ;
- la section « Projets récents » de A : une ligne par projet, nom en capitales condensées, la ligne se remplit de la couleur du projet au survol (texte blanc, noir sur le jaune) ;
- les annotations manuscrites de C, en Caveat : « c'est moi » sur la photo, une note par projet, « l'ordre de passage de l'équipe » sur la capture de Maedow.

Décidé par l'agent pour remplir, à corriger au tour suivant :

- le fond gris froid `#F3F4F8` de B, le texte noir, le texte atténué `#4A4F5E` ;
- les capitales condensées (Archivo, largeur 62, graisse 900) étendues de noms de projets à tous les titres, et General Sans pour le texte courant, comme dans A ;
- les boutons et les pastilles de navigation en noir et blanc : la couleur reste aux projets ;
- l'accueil s'ouvre sur le titre géant de A et la photo inclinée, sans le bord bleu ;
- une pastille de la couleur du projet à côté de chaque nom, sur l'accueil ;
- les annotations dans la couleur de leur projet, sauf Maedow Arch en noir : le jaune sur le gris ne se lit pas (1,31:1) ;
- le pied de page : « Un produit à construire ? », puis le nom en très grand, en vert, violet et bleu ;
- le bloc « Projet suivant » en violet Ciblea, sur toute la largeur.

Corrigé avant de montrer, après les captures à 1440 px et à 390 px réels : le titre de l'accueil coupé mot à mot, le nom du pied de page qui débordait des deux côtés, des deux-points renvoyés en début de ligne (espaces insécables), la photo qui touchait le bord en mobile, l'ancre « Voir les projets » qui cachait le titre de section sous l'en-tête collant. Le survol a été vérifié en le forçant sur les lignes Maedow et Maedow Arch.

Contrastes mesurés : noir sur gris 19,11:1 ; texte atténué sur gris 7,43:1 ; vert Maedow sur gris 4,86:1, violet Ciblea 5,40:1, bleu Maedow Flow 5,13:1 ; blanc sur vert 5,35:1, sur violet 5,93:1, sur bleu 5,64:1 ; noir sur jaune 14,54:1 ; vert foncé `#0F3D23` sur vert pâle `#E3F1E8` 10,52:1 ; blanc sur noir 21:1.

### Tour 2 (17/12/2026)

Jean-Marc : « Partons sur la DA de bleu condensé. Mais sans ma photo. » Les tours modifient désormais les fichiers de `docs/design/directions/a-bleu-franc/` sur place.

- Changé : la photo en pastille inclinée et son mouvement sont retirés de l'accueil. Le titre porte seul le haut de page ; rien ne la remplace.
- Corrigé avant de montrer, après les captures à 1440 px et à 390 px réels : le nom du pied de page, coupé à droite alors que le plan le voulait « sur toute la largeur », tient désormais d'un bord à l'autre ; des deux-points et un point d'interrogation pouvaient tomber en début de ligne (espaces insécables) ; l'ancre « Voir les projets » cachait le titre de section sous l'en-tête collant.
- Rien d'autre ne change : palette, typo, lignes de projets et page projet restent ceux de A.

### Tour 3 (17/12/2026)

Premier retour de Jean-Marc sur E, la DA de Slush : « Dans la page d'accueil si tu n'as pas objets 3D ou du genre retire les carrés d'images de projets stp. » Les tours modifient désormais les fichiers de `docs/design/directions/e-da-slush/` sur place.

- Changé : les quatre vignettes de captures sont retirées du haut de l'accueil, avec leurs styles et leur animation d'entrée. Rien ne les remplace.
- Ajusté en conséquence : le nom reprend la taille que les vignettes lui avaient fait perdre (17vw, jusqu'à 290 px, au lieu de 13,5vw).
- Vérifié à 1440 × 900 et à 390 × 844 réels, au repos et au chargement : le nom roule toujours lettre à lettre, l'accroche et les boutons montent ensuite.
- Rien d'autre ne change.

### Tour 4 (17/12/2026)

Jean-Marc : « Bon, je valide. Sépare la navbar du haut du site parce que j'ai l'impression que c'est un peu trop collé. […] Maintenant pour la liste des projets, je veux que ce soit en ligne comme sur l'inspiration du bleu là. Peut-être en haut vers les images là sortent. À part ça, tout est bon. Pour le navbar, c'est juste au niveau de la hero section. […] si tu fais la capture, tu verras toi-même. Ensuite, tu avances. »

- Changé, la navigation : elle se pose désormais à l'intérieur de la première carte, à 24 px de son bord haut et de ses bords latéraux (16 px en mobile), au lieu de toucher ce bord. Elle reste fixe ; en défilant vers le bas, ses pastilles s'escamotent aussi en mobile, où le logo et Contact restent.
- Changé, les projets : les cartes alternées laissent place aux lignes de Bleu franc, une par projet, sur toute la largeur de la carte blanche : nom en capitales condensées, une phrase, l'année, un filet noir entre deux lignes. PIPV-PPED et e-Panacee y entrent (orange et violet), la ligne « Aussi » disparaît. Au survol, la ligne se remplit de la couleur du projet, et sa capture sort au-dessus de la ligne avec le ressort, puis suit le curseur à l'horizontale. Les lignes arrivent l'une après l'autre au défilement. En mobile, pas d'image : la ligne seule.
- Lu par l'agent : « en haut vers les images là sortent » compris comme « au survol, les images sortent ». Jean-Marc a demandé de juger sur capture ; c'est montré tel quel.
- Corrigé avant de montrer : la classe des lignes reprenait celle des lignes du nom, ce qui barrait le nom de deux filets ; l'image couvrait le nom survolé, elle se cale maintenant au-dessus de la ligne.
- Contrastes : noir sur orange 6,06:1 au survol de PIPV-PPED ; blanc sur violet 6,02:1 au survol d'e-Panacee ; les autres comme au rendu de E.
- Vérifié à 1440 × 900 et à 390 × 844 réels, au repos, au survol et en défilant, sur les deux écrans.

Jean-Marc valide E avec ces deux changements, le 17/12/2026 : « Bon, je valide. […] À part ça, tout est bon. »

### Tour 5 (17/12/2026)

Jean-Marc, sur la planche et les écrans du tour 4 : « Voilà, et aussi pour la transition des pages, je comprends pas tout. Il y a une partie, ça dit que l'animation est cool, déjà, mais ça, pendant la transition, ça switch une page noire. […] Normalement, ça doit aller directement sur la prochaine page. […] quand on arrive au niveau de la page noire, en une fraction de seconde, il y a comme un clignotement […]. Et la phrase que tu as mise là, je dirige les agents, vos apps tiennent. Pour moi, ça n'a pas de sens. Et aussi pour le over effect au niveau de la section des projets là. Le remplissage de background est un peu trop lent à mon goût. Et ce serait bien que la couleur remplisse bien sans les bordures en haut en bas là. Maintenant je suis en train de réfléchir à si il faut vraiment garder l'image en over. Pas. Mais juste corrige ça et avance […]. »

- Cause trouvée, la page noire : le départ finissait sur un écran noir (la page sortie à gauche, deux petites cartes sur les côtés), puis la page suivante restait masquée sur fond noir pendant son chargement et jusqu'à 0,7 s d'attente des polices. Le clignotement venait de ce masque noir, retiré d'un coup avant l'arrivée.
- Changé, la transition : le départ finit sur une carte de couleur de la palette qui remplit l'écran. La page suivante s'ouvre sur cette même couleur, posée dans son `<head>` avant tout affichage, puis la carte de couleur recule et sort à gauche pendant que la page arrive par la droite. Les polices sont attendues 0,3 s au plus à l'arrivée. Un retour arrière recharge la page au lieu de la rendre dans son état de fin de départ. Vérifié en captures : plein violet à la fin du départ, plein bleu au début de l'arrivée, aucune image noire entre les deux.
- Changé, l'accroche : « Je construis vos applications avec des agents IA, et je m’en porte garant. » Variantes gardées : « De l'IA, oui. De l'à-peu-près, non. » ; « J'orchestre des agents IA, de la première idée à la mise en production. » ; « La vitesse des agents IA, la rigueur d'un ingénieur. »
- Changé, le survol des lignes : 0,25 s au lieu de 0,6 s, sur une courbe qui répond tout de suite (« vif ») ; la couleur couvre toute la ligne, filets du haut et du bas compris, sans arrondi.
- Gardé, la capture au survol : Jean-Marc hésite à la garder et a dit « juste corrige ça et avance ». Question ouverte, à trancher pendant la migration.
- Vérifié à 1440 × 900 et à 390 × 844.

Jean-Marc valide la planche et `DESIGN.md` avec ces corrections, le 17/12/2026 : « Voilà », puis « juste corrige ça et avance ».

### Tour 6 (17/12/2026)

Jean-Marc, après validation : « il y a l'animation déjà où la page rétrécit […]. Ensuite, le carrousel vient sur une page transitoire d'une couleur qui s'affiche en grand, qui prépare pour afficher maintenant la page où elle doit partir. Et ça, je ne veux pas de ça. Normalement, si tu cliques pour aller sur une autre page, il y a l'animation, le carrousel qui affiche la page suivante. […] Juste, on quitte une page, l'animation envoie directement à l'autre page. Et puis, pour le logo, au lieu de mettre jmk la même photo. »

- Changé, la transition : plus de carte de couleur. La page devient une carte et recule ; la vraie page suivante arrive par la droite dans le carrousel pendant que l'autre sort à gauche, puis reprend l'écran (1,45 s). Dans les aperçus, la page suivante se charge dans la carte (une iframe) dès le survol du lien ; à la fin, le navigateur ouvre cette même page, posée telle que la carte l'a montrée : seule la navigation tombe. Dans le produit, la migration le fera avec le routeur de Next.js, sans iframe.
- Changé, le logo : la photo de Jean-Marc, recadrée sur le visage, dans le rond cerné de noir. Lu d'abord par l'agent : « la même photo » comme celle des aperçus des directions (`photo1.jpg`). Jean-Marc : « Pas cette photo ». C'est donc `web/public/photo2.jpg`, le portrait de la page À propos du site actuel, passé en noir et blanc : « Tu peux mettre en blanc noir pour garder le thème ».
- Corrigé en passant : le lien « Tous les projets » de la page projet ne se cliquait pas, les lettres du grand titre le recouvraient.
- Vérifié à 1440 × 900 et à 390 × 844, dans les deux sens (accueil vers projet, projet vers accueil).

## DESIGN.md (17/12/2026)

Écrit depuis les écrans du tour 4 (`docs/design/directions/e-da-slush/`), il remplace l'ancien (crème et orange, encore lisible dans l'historique git). Rendu en planche : `docs/design/planche.html` (couleurs et contrastes, échelle typographique, formes, ombre, courbes, composants dans leurs états, chaque règle en paire « à faire » et « à éviter », et le haut de l'accueil refait depuis les seules valeurs du fichier, à côté de l'écran approuvé : les deux concordent).

- Format : `npx @google/design.md@0.5.0 lint` passe sans erreur ni avertissement. Le format refuse `linear()` avec des points : le ressort s'y écrit en `cubic-bezier(0.34, 1.56, 0.64, 1)`, approximation ; la courbe exacte du code est donnée dans la prose.
- Avant d'écrire : les deux teintes pâles jamais employées (jaune, lavande) sont retirées du code de E, et les marges de la navigation passent à des multiples de 4 (24 px, 16 px en mobile).
- Couleurs du code (`node .github/scripts/design.mjs`) : les écrans de E et la planche passent. 155 couleurs restent hors palette : 106 dans `web/`, l'ancien design, qui sont le travail du lot de migration ; 49 dans les aperçus des directions écartées et dans `references.html`, que le contrôle du kit parcourt aussi.
- Mis à jour au tour 5 : la voix, la troisième courbe (« vif », pour `fill`), la ligne de projet sans arrondi (la forme `fill` disparaît), la transition de page et ses deux temps.
- Validé par Jean-Marc le 17/12/2026 (voir le tour 5).

## Règles apprises

- **Les noms de projets s'écrivent en capitales condensées.** Jean-Marc, le 17/12/2026 : « Capitales condensées ». Raison : non donnée. Tient avec E.
- **Une ligne de projet se remplit de couleur au survol.** Jean-Marc, le 17/12/2026, au tour 1 : « De la couleur du projet » ; au tour 4 : « je veux que ce soit en ligne comme sur l'inspiration du bleu ». Avec E, chaque projet a sa couleur dans la palette, et sa capture sort au survol (lecture de l'agent, voir le tour 4). Raison : non donnée.
- **Pas de photo de Jean-Marc en grand sur l'accueil ; elle n'y paraît qu'en logo.** Jean-Marc, le 17/12/2026 : « Mais sans ma photo » ; au tour 6 : « pour le logo, au lieu de mettre jmk la même photo ». Raison : non donnée. Portée à préciser : le reste du site.
- **Le haut de l'accueil ne porte pas de captures de projets en décor.** Jean-Marc, le 17/12/2026, au tour 3 : « si tu n'as pas objets 3D ou du genre retire les carrés d'images de projets ». Raison : non donnée. Sa condition : des objets 3D ou du même genre y auraient leur place, des captures non.
- **Les projets se listent en lignes, une par projet, sur toute la largeur.** Jean-Marc, le 17/12/2026, au tour 4 : « je veux que ce soit en ligne comme sur l'inspiration du bleu ». Raison : non donnée.
- **La navigation ne touche jamais le bord de la carte qui la porte.** Jean-Marc, le 17/12/2026, au tour 4 : « Sépare la navbar du haut du site parce que j'ai l'impression que c'est un peu trop collé ». Raison donnée : collée, elle paraît à l'étroit.

- **Un remplissage au survol est rapide et couvre toute la ligne, filets compris.** Jean-Marc, le 17/12/2026, au tour 5 : « Le remplissage de background est un peu trop lent à mon goût. Et ce serait bien que la couleur remplisse bien sans les bordures en haut en bas ». Raison : non donnée.
- **Une transition mène directement à la page suivante : le carrousel ne montre que la page qui part et celle qui arrive.** Jean-Marc, le 17/12/2026, au tour 5 : « Normalement, ça doit aller directement sur la prochaine page. On ne doit pas voir la séparation de la page noire » ; au tour 6, sur la carte de couleur plein écran : « Juste, on quitte une page, l'animation envoie directement à l'autre page ». Raison donnée : la transition doit mener directement à la page suivante.
- **Une accroche se comprend à la première lecture.** Jean-Marc, le 17/12/2026, au tour 5, sur « Je dirige les agents IA. Vos apps tiennent. » : « Pour moi, ça n'a pas de sens ». Raison donnée : la phrase n'avait pas de sens pour lui.

- **Les textes montrent Jean-Marc qui orchestre les agents, jamais des agents qui font le travail à sa place.** Jean-Marc, le 17/12/2026, sur le titre « Des agents IA au travail, des produits qui tiennent » : « le texte fait comme si ce sont les agents qui font mon travail et non le fait que je les orchestre afin d'avoir des apps de qualité et solides ». Raison donnée : c'est lui qui conduit, la qualité et la solidité viennent de son orchestration.
- **Une réponse ambiguë se fait préciser, jamais interpréter.** Le 17/12/2026, « la DA de bleu condensé » a été lue comme la direction A et rendue à nouveau ; ce n'était pas la demande. Raison : leçon de l'agent, pas un goût de Jean-Marc ; elle n'entre pas dans `DESIGN.md`.

Reprises le 17/12/2026, quand Jean-Marc est passé de la combinaison à Bleu franc (gardées ici pour mémoire, elles n'entrent pas dans `DESIGN.md`) :

- « Une couleur par projet » : chaque projet gardait sa couleur partout.
- « La tête de page en couleur » : la page projet s'ouvrait sur la couleur du projet.
- « Les annotations à la main ».
- Aucun texte jaune Maedow Arch sur fond clair : sans objet, le jaune n'existe plus.
