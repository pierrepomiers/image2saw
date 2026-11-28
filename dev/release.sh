#!/bin/sh
# Publie la page. Usage : dev/release.sh "message de commit"
# Le numéro affiché dans la page est celui du commit qui contient le changement ;
# un second commit ne fait qu'inscrire ce numéro dans la page.
# Ajouter à la fin du message les lignes de signature voulues (variable TRAILER).
set -e
cd "$(dirname "$0")/.."
# L'aide [ ? ] et le README doivent décrire exactement les réglages de la page : sinon on ne publie pas.
python3 dev/doccheck.py > /dev/null || { python3 dev/doccheck.py; echo "Documentation à mettre à jour avant de publier."; exit 1; }
# On repart toujours du dépôt en ligne : si un autre fil a publié, sa version du modèle doit être reprise d'abord.
git fetch -q origin main
if [ "$(git rev-parse HEAD)" != "$(git rev-parse FETCH_HEAD)" ]; then
  echo "ARRÊT : le dépôt en ligne a des commits qui ne sont pas ici. Récupère-les (git pull) et reporte tes changements dans dev/template.html, puis relance."
  git log --oneline HEAD..FETCH_HEAD
  exit 2
fi
PREV=$(git rev-parse --short HEAD)
python3 dev/build.py "$PREV"
git add -A
git commit -q -m "$1
$TRAILER"
H=$(git rev-parse --short HEAD)
python3 dev/build.py "$H"
git add -A
git commit -q -m "Inscrit la révision $H dans la page
$TRAILER"
git push 2>&1 | tail -1
echo "REV $H"
