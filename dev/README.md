# dev — les sources de la page

`index.html`, à la racine, est un fichier **fabriqué** : ne pas le modifier à la main, il serait écrasé.

- `template.html` : la source de la page (styles, aide en français et en anglais, moteur, interface). C'est le seul fichier à modifier.
- `images/` : les trois images d'exemple, insérées dans la page à la fabrication.
- `build.py` : fabrique `index.html` à partir du modèle. `python3 dev/build.py <révision>`.
- `doccheck.py` : vérifie que l'aide `[ ? ]` (fr, en) et le `README.md` parlent de tous les réglages de la page.
- `release.sh "message"` : vérifie la doc, fabrique la page, enregistre (deux commits : le changement, puis le numéro de révision inscrit dans la page) et publie. Il s'arrête si le dépôt en ligne contient des commits absents ici.

Versions : la version A est figée sous l'étiquette git `version-A` (`git checkout version-A` pour la retrouver). La version B se développe dans la branche `b` : `release-b.sh "message"` (depuis la branche `b`) vérifie la doc, enregistre, fabrique la page et la dépose dans `b/index.html` de la branche `main` (adresse …/image2saw/b/), sans toucher à la page A ; puis publie la branche `b`.

Règle : à chaque changement de la page, mettre à jour l'aide dans les deux langues et le `README.md`.
