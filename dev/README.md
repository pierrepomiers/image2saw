# dev — les sources de la page

`index.html`, à la racine, est un fichier **fabriqué** : ne pas le modifier à la main, il serait écrasé.

- `template.html` : la source de la page (styles, aide en français et en anglais, moteur, interface). C'est le seul fichier à modifier.
- `images/` : les trois images d'exemple, insérées dans la page à la fabrication.
- `build.py` : fabrique `index.html` à partir du modèle. `python3 dev/build.py <révision>`.
- `doccheck.py` : vérifie que l'aide `[ ? ]` (fr, en) et le `README.md` parlent de tous les réglages de la page.
- `release.sh "message"` : vérifie la doc, fabrique la page, enregistre (deux commits : le changement, puis le numéro de révision inscrit dans la page) et publie. Il s'arrête si le dépôt en ligne contient des commits absents ici.

Versions : la version B est la version principale (branche `main`, page à la racine), publiée par `release.sh`. La version A est figée sous l'étiquette git `version-A` (`git checkout version-A` pour la retrouver) ; sa page reste en ligne dans `a/index.html` (adresse …/image2saw/a/), fabriquée une fois depuis cette étiquette avec un seul changement : elle compte en « a- » (`a/` n'est pas refabriqué par `release.sh`). `b/index.html` ne fait que renvoyer vers la page principale (ancienne adresse de la page d'essai de la B). La branche `b` a servi à préparer la B ; elle est fusionnée dans `main`.

Règle : à chaque changement de la page, mettre à jour l'aide dans les deux langues et le `README.md`.

`oeuvres/` : un dossier par œuvre, `nom-AAAAMMJJ-HHMM` (heure de Paris du premier dépôt). Chacun contient la page ouverte par le tag NFC d'un tableau (`index.html`, écrit à la main ; pour une nouvelle œuvre, copier le dossier et changer le titre) sa vidéo muette `oeuvre.mp4` et son son `oeuvre.wav`. Le son est à part parce qu'une balise vidéo laisse un trou à chaque tour, et que l'AAC ajoute du silence au début et à la fin : le wav dure exactement un tour (12 s, 576 000 échantillons) et boucle par Web Audio. Pour changer l'œuvre, remplacer les deux sans changer l'adresse (vidéo en `+faststart`, pour qu'elle démarre avant la fin du téléchargement). Une adresse déjà écrite dans un tag ne doit plus changer. Le service worker n'y touche pas. `oeuvre/` (au singulier, première adresse) renvoie vers Luc Rolland.

`og.jpg` (racine) : la vignette de l'aperçu des liens partagés (Open Graph), faite par Pierre avec image2saw à partir du logo ; la page y renvoie par son adresse complète.
