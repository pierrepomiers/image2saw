# image2saw ╝║╝║╝║

**Creative pixels to soundscape generator.**

Version A. Transforme une image en boucle sonore. Chaque pixel de la zone sélectionnée est une voix ; une fenêtre (une gaussienne) parcourt l'image et fait chanter les pixels qu'elle recouvre.

**Essayer en ligne :** https://pierrepomiers.github.io/image2saw/

*English speakers: the page and its built-in help `[ ? ]` are available in English. It follows your device language; you can switch under settings → language.*

La version exacte est affichée en bas de la page (`A · numéro de commit`). L'aide intégrée s'ouvre avec `[ ? ]`, en français ou en anglais.

## Principe

- **Teinte → note**, dans l'ordre de l'arc-en-ciel, du plus grave au plus aigu : rouge · orange · jaune · vert · cyan · bleu · violet. Un pixel rouge joue la note réglée par `grave`, un pixel violet celle réglée par `aigu`, les autres couleurs se rangent entre les deux. Après le violet, les roses et les magentas redescendent vite vers le grave : le cercle des couleurs se referme sur le rouge sans saut.
- Une couleur pâle ou grisâtre pèse moins : sa luminosité prend peu à peu le relais (sombre = grave, clair = aigu). En noir et blanc, seule la luminosité donne la note.
- Une image d'une seule couleur donne donc des notes voisines, presque un accord tenu ; une image bariolée, un large éventail de notes.
- **Luminosité → volume** : un pixel clair chante fort, un pixel sombre presque pas. **Saturation → durée de résonance** : une couleur vive tient longtemps.
- La fenêtre passe par tous les pixels de la sélection. Au-delà des bords, l'image est repliée en miroir pour que le chœur reste complet.
- Les parcours sont fermés et chaque voix fait un nombre entier de cycles : la boucle se referme sans clic.
- La durée se cale sur un tempo et une mesure, pour que les samples tombent sur les temps.
- Avant d'être lue, la grille de pixels peut être retouchée (section `grille` : couleurs ravivées, étirées, tournées, inversées, réduites à quelques-unes, ou remplacées par leurs contours). Ces retouches changent les pixels eux-mêmes : ce qu'on voit reste ce qu'on entend.
- Par défaut le son est une nappe qui glisse d'une note à l'autre. La section `rythme` peut lui ajouter une basse (`drums`) et le découper en notes sur un motif tiré de l'image (`melody`).

## Utilisation

La page s'ouvre sur un écran d'accueil (logo, liens GitHub et Instagram) : `[ enjoy \m/ ]` fait entrer.

1. Charger une image avec `[ charger ]`, filmer en direct avec `[ caméra ]`, ou choisir un des trois exemples (manekineko, sunset, damier).
2. Glisser sur l'image pour sélectionner la zone à jouer. Glisser à l'intérieur du cadre le déplace, tirer un coin le redimensionne.
3. Les quatre signes dans le coin bas gauche de l'image : `[ ▶ ]` lance l'écoute (il devient `[ ▮▮ ]` pour mettre en pause ; la barre d'espace fait de même), `[ .wav ]` exporte, `[ ● ]` filme, `[ 9:16 ]` filme au format vertical.
4. Changer les réglages : le son est recalculé à chaque changement ; si le calcul dure plus d'une demi-seconde, une barre montre l'avancement. Quand le calcul est long, un aperçu est joué d'abord, puis remplacé par le son complet.
5. `[ .wav ]` exporte la boucle en WAV 16 bits stéréo. `[ ● ]` filme un tour de boucle, l'image qui ondule avec le son ; il passe au rouge pendant l'enregistrement, et un nouvel appui annule. `[ 9:16 ]` fait une vidéo verticale de 1080 × 1920, l'écran entier d'un Reel ou d'une story Instagram, en deux appuis. Le premier recadre la sélection en 9:16 (le plus grand cadre qui tient dedans, centré) et recalcule le son ; on peut alors déplacer la sélection. Le second, une fois la sélection au bon format, fait la vidéo, qui remplit tout le cadre, sans bandes. Elle dure plusieurs tours de boucle, pour approcher 30 secondes : assez pour regarder l'image transformée avant que le Reel ne reboucle. Au premier, elle s'ouvre sur la photo d'origine, nette (c'est aussi la vignette de la grille), et la tête de lecture la transforme sur son passage, le long du parcours : chaque pas joué laisse une touche dans un masque à travers lequel la vidéo transformée apparaît, et ce qui reste se fond dans le dernier dixième du tour. Au centre, un haut-parleur blanc à l'ombre légère, dans l'esprit des pictogrammes d'Instagram, montre le volume du moment (une croix quand le son se tait, puis une, deux ou trois ondes) ; il reste affiché le premier tiers de la vidéo, pour rappeler de mettre le son. Viennent ensuite la vidéo entière, répétée autant de fois qu'il faut (une boucle de 8 s donne 32 s, une de 2 s en donne 30) ; le son joue la boucle autant de fois, sans raccord, avec une montée d'une seconde tout au début de la vidéo et un fondu de 80 ms tout à la fin (un Reel est lancé puis relancé par le lecteur, et un départ franc s'y entend comme un petit grésillement). Seuls les tours où figure le haut-parleur, plus un, sont dessinés et compressés : les suivants reprennent tels quels les images compressées du dernier, qui commence par une image complète. `[ ● ]` reste un tour unique, pour le montage.

## Réglages

Sur un téléphone tenu debout, les sections de réglages sont des pages côte à côte : on les feuillette en glissant de côté, ou en touchant leur nom sous l'image (source, grille, fonction, son, rythme, EQLZR, temps, animation, fichier). Ce bandeau de noms défile lui aussi de côté, et garde la section en cours au milieu.

**source**
- `image` : `[ charger ]` ouvre une image de l'appareil, `[ caméra ]` passe en direct. Ce sont les deux vraies entrées, affichées en blanc.
- `exemples` : trois images fournies pour essayer tout de suite (manekineko, sunset, damier).
- `[ caméra ]` : joue en direct l'image de la caméra du téléphone ou de l'ordinateur à la place d'une image fixe. On bouge la caméra, le son suit aussitôt. `[ retourner ]` passe de la caméra arrière à la caméra avant. `[ figer ]` garde l'image du moment et revient au mode normal, où les boucles s'exportent. Tant que la caméra tourne, les signes d'export sont grisés : ils demandent une boucle figée ; tous les autres réglages agissent de la même façon. La section rythme joue aussi : son motif est tiré de l'image vue au moment où il démarre, tient un tour entier (le nombre de mesures choisi), puis est retiré de ce que la caméra montre à cet instant. Le rythme suit donc ce qu'on filme, sans jamais changer au milieu d'une mesure. Choisir une image d'exemple ou en charger une quitte aussi la caméra. Le son en direct est tenu au même niveau que la boucle figée. La caméra ne fonctionne que si la page est ouverte dans un navigateur (Safari, Chrome), pas à l'intérieur de Claude.
- `zoom` : avec la caméra, grossit jusqu'à 8×. Le zoom de l'objectif est utilisé quand le navigateur y donne accès ; au-delà, ou sans lui, l'image est recadrée autour de son centre.
- `images/s` : avec la caméra, nombre de rafraîchissements du son et de l'image par seconde, de 1 à 30. Une valeur basse donne un résultat saccadé, stroboscopique.

**grille**
- `résolution` : nombre de pixels sur le grand côté de la zone, de 1 à 64. Tous sont parcourus : plus il y en a, plus la fenêtre va vite et plus le calcul est long. Avec la caméra, elle est plafonnée à 32.
- `vivacité` : un gros pixel est la moyenne de tout ce qu'il recouvre, et une moyenne de couleurs différentes tire vers le gris : les teintes se ressemblent, donc les notes aussi. Avec la vivacité, plus un point de la photo est coloré, plus il pèse dans la moyenne de son pixel (poids 1 + 120·v²·c², c étant l'écart entre la plus forte et la plus faible des trois couleurs du point) ; à 100 %, la couleur la plus vive de chaque pixel l'emporte presque seule. La couleur obtenue est ensuite ravivée : sa saturation s passe à 1 − (1 − s)^(1 + 3v), sans toucher aux vrais gris. À 0, la moyenne simple. 30 % par défaut. Un fichier de réglages ou un projet enregistré avant ce réglage est rouvert à 0, pour garder son son.
- `étendue` : étire les couleurs de la grille pour que la sélection occupe tout le registre. La teinte la plus grave présente glisse vers le rouge, la plus aiguë vers le violet, les autres se répartissent entre les deux, dans l'ordre de l'arc-en-ciel (celui des notes) ; de même le plus sombre va vers le noir et le plus clair vers le blanc, donc du presque muet au plus fort. Les bornes sont prises au 3e et au 97e centile, et l'étirement est plafonné à huit fois : une image presque unie reste presque unie. Les pixels changent de couleur à l'écran, ce qu'on voit reste ce qu'on entend. 0 % par défaut.
- `teinte` : fait tourner toutes les couleurs ensemble sur le cercle des teintes, de 0 à 360°. Les notes glissent avec elles, mais pas d'un bloc : ce qui dépasse le violet repasse par le grave. Une même photo donne plusieurs morceaux.
- `négatif` : de 0 à 100 %, par solarisation. Chacune des trois couleurs d'un pixel est inversée seulement là où elle dépasse un seuil, qui descend quand le réglage monte : les tons les plus clairs passent d'abord en négatif, puis une part de plus en plus grande de l'image. À 100 %, le négatif complet (la face B de l'image) : le clair devient sombre, donc ce qui chantait fort se tait presque et inversement, et chaque teinte passe à son opposée. Entre les deux, l'image est à moitié positive, à moitié négative.
- `contours` : la dérivée de la grille, de 0 à 100 %. Pour chaque pixel et chaque couleur, la pente vers les voisins (filtre de Sobel) : les aplats deviennent noirs, donc muets, les bords s'allument, le plus fort ramené au blanc. À 100 %, seuls les contours sonnent ; entre les deux, un fondu avec la grille.
- `mouvement` : avec la caméra seulement, de 0 à 100 %. La différence avec l'image précédente : ce qui ne bouge pas devient noir, donc muet, ce qui bouge s'allume et sonne.
- Ces retouches s'appliquent dans cet ordre : vivacité, mouvement, contours, étendue, teinte, négatif, couleurs. Toutes modifient la grille elle-même : ce qu'on voit reste ce qu'on entend.
- `couleurs` : `toutes`, ou 3, 5, 8, 12. Ne garde que ce nombre de couleurs dans la grille, donc autant de notes : les pixels sont regroupés par ressemblance (méthode des k-moyennes, au départ fixe pour un résultat reproductible) et chacun prend la couleur moyenne de son groupe. Le nuage de hauteurs devient un accord ou une gamme.

**fonction**
- `parcours` : trajet de la fenêtre, choisi avec `<` et `>`.
  - `h-snake`, `v-snake` : serpentin qui passe une fois par chaque pixel, par lignes ou par colonnes.
  - `/-snake`, `\-snake` : serpentin le long des diagonales, à 45° et à −45°, d'un coin au coin opposé, puis retour par le même chemin.
  - `aller-retour` : serpentin à l'aller, même chemin au retour.
  - `spirale` : vers le centre, puis retour.
  - `lissajous` : courbe lisse en entrelacs, sans aucun angle, qui se referme d'elle-même. `rapport` règle combien de fois elle traverse la largeur et la hauteur en un tour (5:4, 3:2…), du plus simple au plus serré ; `phase` la déforme. Elle ne passe pas une fois par chaque pixel : elle tisse l'image, plus serrée près des bords qu'au centre.
  - `chaos` : chemin tiré au hasard, de voisin en voisin, qui passe quand même une fois par chaque pixel avant de boucler. `[ autre ]` tire un autre chemin.
- `largeur` : taille de la fenêtre, en proportion de la zone. Vers 50 %, presque tous les pixels chantent en même temps.
- `résonance` : temps pendant lequel une voix sonne encore après le passage de la fenêtre. Comme pour `largeur`, la course du curseur est logarithmique : sa moitié basse détaille les petites valeurs.
- `influence` : à quel point l'image a le droit de modifier `largeur` et `résonance` pendant que la fenêtre avance. À 0 %, elle n'y touche pas : la fenêtre garde partout la même taille et chaque voix sonne le même temps. En montant, la largeur suit le détail de l'image (zone unie : fenêtre plus large, donc une nappe ; zone chargée : fenêtre plus étroite, donc des notes isolées) et la résonance suit la vivacité des couleurs (couleur vive : note tenue ; couleur terne : note brève). À 100 %, l'écart va jusqu'à quatre fois dans chaque sens autour de ton réglage. Sur une image très uniforme, on n'entend presque aucune différence.
- `silence` : part de la boucle, de 0 à 90 %, pendant laquelle la fenêtre ne touche plus rien. Les instants du trajet sont classés du plus grave au plus aigu, d'après la couleur des pixels traversés, et la part choisie est coupée en commençant par les plus graves : à 30 %, les 30 % les plus graves se taisent. Seules les résonances restent : c'est `résonance` qui décide si ces trous sont nets ou habités. Les silences tiennent à l'image et au parcours, pas au tempo ; le rythme, lui, continue de jouer. Sur une image sans différence de hauteur, le réglage n'a pas d'effet.

**son**
- `onde` : sinus, triangle, scie ou carré. La pointe de la scie est légèrement arrondie, pour garder son mordant sans les aigus stridents. Sur un haut-parleur de téléphone, des notes très graves en scie ou en carré grésillent, comme saturées : le haut-parleur ne restitue pas leur grave et il n'en reste que les harmoniques, qui frottent entre eux. Triangle les adoucit sans perdre de notes.
- `grave`, `aigu` : note la plus basse et la plus haute. Les curseurs avancent par demi-tons de C0 à B6 et affichent le nom de la note. Une valeur en hertz tapée à la main reste libre (par exemple 5 pour des grondements). Si `grave` est réglé plus haut qu'`aigu`, les notes s'inversent : le rouge joue la plus haute, le violet la plus basse. La basse du rythme reste accordée sur `grave` : elle change alors de tonalité.
- `échelle` : répartition des notes entre ces deux limites, linéaire (plus claire) ou log (régulière en octaves, plus sombre).
- `accord` : notes libres, ou ramenées sur la gamme chromatique ou pentatonique.
- `stéréo` : largeur de la scène. La gauche de l'image sonne à gauche.
- `death` : distorsion du son des pixels, de 0 (coupée) à 12. La basse du rythme a la sienne, `doom`. Le grave profond reste propre ; tout le reste passe par une saturation « à lampe », puis à partir de 6 par un étage qui replie l'onde sur elle-même, puis par un filtre de baffle et un compresseur lourd. Plus la valeur monte, plus le son est épais et déchiré.
- `cassette` : le grain d'une bande magnétique, posé sur tout le son, basse comprise. À 0 rien ne change. En montant : la hauteur flotte lentement et tremble un peu, les crêtes se tassent en douceur, les aigus s'éteignent, un souffle feutré et un grain qui suit le son apparaissent, avec de brefs creux de volume et, par moments, une bouffée de bruit plus aigu. À l'écoute, le flottement ne se répète jamais à l'identique ; dans un export, il est calé sur la durée de la boucle pour qu'elle se raccorde sans saut.
  Elle agit avant l'égaliseur, et le niveau d'ensemble reste maîtrisé. La ligne rougit et tremble en approchant de 12.

**rythme**
- `motif` : toute la section joue un même motif rythmique, tiré de toute la sélection. `[ autre rythme ]` en décale le départ. Deux instruments le jouent : `drums`, une basse et un sub ajoutés sous le son, avec `fill` (le remplissage de la mesure), `doom` (son poids) et `hi-cut` (son aigu) ; et `melody`, qui fait entrer le son des pixels lui-même dans le rythme.
- `drums` : ligne de basse optionnelle, coupée à 0, cantonnée au grave : tout se passe sous 500 Hz. Elle a deux couches, comme en dub : un sub (30 à 60 Hz) qui tient de longues notes sur les temps, et au-dessus une basse plus mobile, pincée et riche en harmoniques pour rester audible sur de petits haut-parleurs, qui joue le motif détaillé avec ses syncopes. Le sub lit l'image à plus grande échelle (une tranche par temps), la basse en doubles croches. Le réglage est un mélange : plus il monte, plus la basse est forte et plus le son des pixels recule (jusqu'à moitié moins fort à 100 %), si bien qu'aux valeurs hautes la basse passe devant. Quand le total saturerait, l'ensemble est baissé d'un bloc. Le motif vient de toute la sélection, sans hasard : on suit le même trajet que la fenêtre, découpé en doubles croches, et chaque pas résume une tranche entière de l'image. Une frappe tombe là où l'image change le plus d'une tranche à la suivante (lumière, couleur, saturation). Une image chargée donne beaucoup de frappes, de grands aplats en donnent peu, et un aplat parfait une simple pulsation sur les temps. Une tranche vive et claire frappe plus fort. La couleur moyenne de la tranche choisit la note, comparée aux autres tranches : même une image d'une seule teinte donne une petite mélodie. Ces correspondances (densité de l'image et densité du rythme, taille et durée, couleur vive et énergie) viennent de la recherche sur les liens entre vision et musique. L'ensemble est accordé d'après `grave`, boucle exactement avec le son principal et part dans les exports. `doom` l'alourdit. Pendant la lecture, le pixel au milieu de chaque tranche frappée s'allume sur l'image et reste marqué jusqu'à la fin de la mesure. Dans l'image animée, donc dans la vidéo exportée, une large zone autour de chaque pixel frappé gonfle aussi le temps de sa frappe, par-dessus l'onde (il suit `wobble`) ; `doom` élargit cette zone, l'amplifie, la fait durer et trembler. `[ autre rythme ]` décale le départ de la mesure le long du trajet, ce qui donne un autre motif de la même image. Grisé en mode caméra, où elle ne joue pas.
- `fill` : remplissage de la mesure, de 0 à 100 %. À 50 %, le remplissage que propose l'image, en doubles croches. En dessous, les frappes se raréfient et se rangent sur les temps : des croches, puis des noires, puis le seul premier temps. Au-dessus, la basse du dessus se remplit (le sub garde ses longues notes) et, de temps en temps seulement, une rafale de triples ou de quadruples croches part là où l'image est la plus émiettée, sur une même note, comme une mitrailleuse ; plus on monte, plus les rafales sont nombreuses, longues et rapides.
- `doom` : de ø (coupé) à 666, fait de la basse du rythme un grondement très grave et très lourd, façon basse de dubstep riddim. À chaque frappe : un choc sourd, un fracas saturé qui retombe en nappe râpeuse, et le grave qui se coupe un instant puis revient en enflant, en glissant vers le bas, et tient jusqu'à la frappe suivante, ce qui donne un effet de pompe. Les notes sont ramenées tout en bas, entre 31 et 62 Hz, et resserrées : la basse ne bouge plus que d'une quarte au plus. Un gros compresseur laisse passer l'impact puis écrase tout, qui remonte ensuite lentement. La course est progressive : en bas du réglage, doom se glisse doucement sous la basse d'origine, et le dur n'arrive que dans le dernier tiers. Plus il monte, plus l'impact est violent et le grave écrasé. Il agit pleinement sur le sub, et un peu seulement sur la basse du dessus, qui reste lisible sans sonner trop propre. Il ne change pas le nombre de frappes : c'est `fill` qui règle le remplissage de la mesure. Il agit à la source, sur la basse seule ; `death` reste pour le son des pixels.
- `hi-cut` : coupe l'aigu de la basse, donc surtout le fracas de `doom`, sans toucher à l'égaliseur général ni au son des pixels. Il règle la fréquence au-dessus de laquelle la basse est filtrée, de 100 Hz (très sourd, il ne reste que le sub) à 500 Hz, où il démarre : la basse ne monte jamais plus haut, ce qui laisse le reste du spectre au son des pixels. Au-dessus de cette fréquence, le son baisse vite : 24 dB par octave. Plus il coupe, plus la basse est remontée et le son des pixels reculé, pour que le rythme garde la même place dans le mélange.
- `melody` : fait du son des pixels, d'ordinaire une nappe qui glisse, une suite de notes. Un motif rythmique l'ouvre et la referme : à chaque frappe une note part (attaque de 5 ms), tient, puis s'arrête avant la suivante. Comme la fenêtre continue d'avancer, chaque note prend la hauteur des pixels du moment : un rythme fixe, des notes qui changent, dans le registre choisi dans la section son (`grave`, `aigu`). À 0, la nappe continue ; à 100 %, des notes détachées avec du silence entre elles ; entre les deux, la nappe reste en dessous. Le motif est tiré de l'image comme celui de la basse, avec un autre départ ; quand `drums` joue, la mélodie se tait sur les frappes de la basse et lui répond dans les creux.

**EQLZR** (égaliseur)
- Sept curseurs verticaux, un par octave, de −12 à +12 dB avec une graduation tous les 6 dB : sous 30 Hz, puis 60, 120, 250, 500 Hz et 1 kHz, enfin tout ce qui est au-dessus de 2 kHz.
- La basse du rythme passe aussi par l'égaliseur.
- Avec les curseurs, les notes s'arrêtent à B6, un peu moins de 2 kHz ; seule une valeur tapée à la main peut monter plus haut. Le dernier curseur règle donc surtout les harmoniques, qui donnent leur brillance à la scie et au carré ; il est presque sans effet sur le sinus.
- Le niveau d'ensemble est maintenu et ne sature jamais. `[ plat ]` remet tout à 0 dB.
- L'export WAV et la vidéo reçoivent les mêmes filtres que l'écoute.

**temps**
- `mesure`, `mesures`, `tempo` : durée de la boucle en mesures (3/4, 4/4, 5/4, 6/8, 7/8). Un tempo plus lent donne une boucle plus longue.
- `durée` : durée en secondes, quand la mesure est sur `libre`. D'une demi-seconde à 60 s, la durée d'une story Instagram ; une longue boucle demande plus de temps de calcul et d'export.

**animation**
- `wobble` : force de l'ondulation de l'image pendant la lecture, de 0 à 100 %. Elle suit le volume et la hauteur réels du son.
- `zone` : taille de la zone qui ondule autour de la tête de lecture, en pourcentage de l'image, de très serrée à toute l'image. Elle ne dépend pas de `largeur` : la fenêtre d'écoute peut être étroite et l'ondulation large, ou l'inverse. Purement visuel.
- `punch` : force des bosses que les frappes du rythme font dans l'image, de 0 à 100 %. Il ne dépend pas de `wobble` : l'image peut rester lisse et ne bouger qu'aux frappes, ou onduler sans marquer le rythme. Sans effet si `drums` est à 0. Purement visuel.
- `pixels` : fondu entre la version en pixels et l'image d'origine dans la sélection : à 100 % on ne voit que les pixels, à 0 % que l'image d'origine, et entre les deux un mélange. L'ondulation et les frappes du rythme déforment les deux ensemble. Purement visuel : le son ne change pas. Il part aussi dans la vidéo exportée.
- `vhs` : l'image d'une cassette vidéo usée, de 0 à 100 %. Les couleurs bavent (le rouge glisse d'un côté, le bleu de l'autre, et l'écart vibre un peu), de plus en plus jusqu'aux deux tiers de la course ; une neige grouille sur toute l'image, avec de temps en temps un bref trait blanc : elle monte jusqu'au tiers de la course puis n'augmente plus, et son grain a la finesse d'un téléviseur à tube, une ligne de balayage sur 576. Le dernier tiers ajoute l'effet drapeau, comme avec une bande fatiguée : le haut de l'image se courbe sur le côté et se balance doucement, quelques lignes se déchirent, et des stries et des bandes de neige traversent la zone déformée ; tout en haut de la course, des stries gagnent aussi le milieu et le bas de l'image. Purement visuel, et présent dans la vidéo exportée.

**fichier**
- `sauver` `[ réglages ]` : enregistre seulement les valeurs des réglages (parcours compris) dans un fichier `.json`, à réutiliser sur n'importe quelle image.
- `sauver` `[ projet ]` : enregistre tout ce qu'il faut pour retrouver exactement le même son et la même image : les réglages, l'image elle-même (glissée dans le fichier, 1024 points au plus sur le grand côté) et la position du cadre de sélection.
- `[ ouvrir ]` relit l'un ou l'autre : un fichier de réglages garde l'image en cours, un projet remet aussi son image et son cadre. `[ défauts ]` revient aux valeurs de départ.
- `légende` : le texte qui accompagne la vidéo `[ 9:16 ]` sur Instagram (quelques mots, la mention `@image2saw`, cinq hashtags : Instagram n'en accepte pas plus par publication). Instagram présente toute vidéo partagée comme un Reel, dans un cadre vertical, que ce format remplit. Une page web ne peut pas ouvrir un post Instagram prérempli ; on s'en approche. Sur téléphone, quand la vidéo est prête, le bouton devient `[ partager ]` : l'appui copie la légende et ouvre le partage du téléphone, on choisit Instagram puis on colle. Sur ordinateur, la vidéo est téléchargée et la légende copiée. Le texte est modifiable et gardé sur l'appareil ; `[ d'origine ]` remet celui de départ ; vide, rien n'est copié.
- `langue` : affiche la page et son aide `[ ? ]` en français ou en anglais (`english`). Par défaut, la page suit la langue de l'appareil.

## Sources des correspondances image → rythme

- Sherman, Grabowecky & Suzuki (2013), *Auditory rhythms are systematically associated with spatial-frequency and density information in visual scenes*, Psychonomic Bulletin & Review : densité de l'image et densité du rythme.
- Palmer, Schloss, Xu & Prado-León (2013), *Music–color associations are mediated by emotion*, PNAS : saturation et clarté des couleurs, tempo et énergie.
- Whiteford, Schloss, Helwig & Palmer (2018), *Color, Music, and Emotion: Bach to the Blues*, i-Perception : musiques fortes et distordues, couleurs sombres.
- Caivano (1994) : proposition théorique reliant notamment taille et durée.

## Technique

Tout tient dans un seul fichier, `index.html`, sans dépendance ni serveur : le son est calculé dans le navigateur, réparti sur plusieurs fils de calcul. Avec la caméra, un second moteur fabrique le son en direct, voix par voix, sans passer par une boucle calculée. La vidéo est calculée elle aussi, image par image, sans être filmée.

Ondulation de l'image : la déformation est une surface lisse ; elle n'est calculée qu'aux points d'une trame (un sur deux à l'écran, un sur huit pour la vidéo verticale) puis tendue entre ces points, et seule la lecture des couleurs se fait point par point. Le dessin d'une image de vidéo verticale est ainsi environ sept fois plus rapide, pour un rendu net au pixel.

Les sources sont dans le dossier `dev/` : `index.html` est fabriqué à partir de `dev/template.html` (voir `dev/README.md`). Pour modifier la page, on modifie le modèle, jamais `index.html`.

Vidéo : la page fabrique le fichier elle-même, comme pour le `.wav`. Chaque image est dessinée à son instant exact dans le tour et à la taille même de la vidéo, sans agrandissement après coup (60 par seconde pour `[ ● ]`, 30 si l'appareil ne suit pas ; 30 pour `[ 9:16 ]`, cadence des Reels, dont les images de 1080 × 1920 sont plus longues à dessiner), compressée en H.264 par le navigateur (WebCodecs), puis rangée avec le son final compressé en AAC dans un MP4 écrit par la page. Rien n'est filmé en temps réel : la cadence est exacte, la première image est la bonne, et le fichier dure exactement un tour (un nombre entier de tours pour `[ 9:16 ]`). Le son est compressé précédé de sa propre fin et suivi de son propre début, puis recalé à l'échantillon près ; le retard propre au compresseur est mesuré sur l'appareil. Aucun fondu ni silence n'est ajouté : la fin du fichier se raccorde exactement à son début, et les tours mis bout à bout dans un logiciel de montage vidéo s'enchaînent sans rien de perceptible. Si l'on entend un clic au départ ou au raccord, il vient du lecteur (visionneuse du téléphone, VLC…), qui arrête puis relance le son à chaque tour : il n'est pas dans le fichier. Quand le navigateur sait compresser l'image mais pas le son (iPhone avant iOS 26), le son est rangé tel quel, en 16 bits sans compression, et le fichier est un `.mov` (la variante QuickTime du même format) : même cadence, même durée exacte, son identique au `.wav`. Dernier secours, seulement sans compresseur d'image ou si le calcul échoue : la boucle est filmée en temps réel par l'enregistreur du navigateur, avec ses limites (cadence moins régulière, court silence au début et à la fin) ; la page affiche alors « Enregistrement en temps réel » et la raison, et `[ 9:16 ]` se réduit à un seul tour, sans l'ouverture sur la photo ni le haut-parleur.

## Mesure d'usage

La page compte son utilisation de façon anonyme, avec [GoatCounter](https://www.goatcounter.com) : visites, type de source (image, exemple, caméra), lectures, exports, enregistrement et ouverture de réglages, clics vers GitHub et Instagram. Pas de cookie, pas de bandeau, rien qui identifie quelqu'un, et jamais les images, les sons ni les vidéos : ils ne quittent pas l'appareil. L'accueil affiche le nombre total d'exports (« soundscapes made ») à partir de 100.

*The page counts how it is used, anonymously, with [GoatCounter](https://www.goatcounter.com): visits, kind of source, plays, exports, settings saved and opened, clicks to GitHub and Instagram. No cookie, no banner, nothing that identifies anyone, and never the images, sounds or videos: they do not leave the device.*

## État du projet

Prototype. Restent à faire : l'enchaînement des samples avec fondus, puis le portage en plugin audio.

Cette version A repart de zéro : le code n'a plus rien de commun avec les versions Python précédentes (v2.x), qui généraient un WAV en ligne de commande à partir d'oscillateurs séquencés.

## Auteur

Pierre Pomiers — projet *Image to Sound*, exploration des liens entre vision, vibration et matière sonore.

© 2026 Pierre Pomiers. Licence MIT : voir le fichier `LICENSE`.
