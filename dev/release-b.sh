#!/bin/sh
# Publie la page d'essai de la version B. Usage, depuis la branche b : dev/release-b.sh "message de commit"
# Le code de la B vit dans la branche b. La page fabriquée est déposée dans le dossier b/ de la branche main,
# servie à l'adresse …/image2saw/b/ ; la page de la version A (index.html à la racine de main) n'est pas touchée.
# Le numéro affiché dans la page est celui du commit de la branche b qui contient le changement.
# Ajouter à la fin du message les lignes de signature voulues (variable TRAILER).
set -e
cd "$(dirname "$0")/.."
[ "$(git rev-parse --abbrev-ref HEAD)" = "b" ] || { echo "ARRÊT : à lancer depuis la branche b."; exit 1; }
python3 dev/doccheck.py > /dev/null || { python3 dev/doccheck.py; echo "Documentation à mettre à jour avant de publier."; exit 1; }
# On repart toujours du dépôt en ligne : si un autre fil a publié la B, ses changements doivent être repris d'abord.
if git ls-remote --exit-code -q origin refs/heads/b > /dev/null; then
  git fetch -q origin b
  if ! git merge-base --is-ancestor FETCH_HEAD HEAD; then
    echo "ARRÊT : la branche b en ligne a des commits qui ne sont pas ici. Récupère-les (git pull origin b), puis relance."
    exit 2
  fi
fi
git add -A
git commit -q -m "$1
$TRAILER"
H=$(git rev-parse --short HEAD)
OUT=$(mktemp -d)
python3 dev/build.py "$H" "$OUT/index.html"
# Dépôt de la page dans main/b/, dans un arbre de travail à part : la branche b n'est pas quittée.
git fetch -q origin main
WT="$OUT/main"
git worktree add -q --detach "$WT" FETCH_HEAD
mkdir -p "$WT/b"
cp "$OUT/index.html" "$WT/b/index.html"
git -C "$WT" add b/index.html
git -C "$WT" commit -q -m "Page d'essai de la version B · $H
$TRAILER"
git -C "$WT" -c push.negotiate=true push -q origin HEAD:main
git worktree remove --force "$WT"
git -c push.negotiate=true push -q -u origin b
rm -rf "$OUT"
echo "REV B $H — page d'essai : https://pierrepomiers.github.io/image2saw/b/"
