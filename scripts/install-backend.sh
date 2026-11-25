#!/usr/bin/env bash
# Crée le squelette Laravel 13 et y fusionne les fichiers du dossier backend/ (sans les écraser).
set -euo pipefail
cd "$(dirname "$0")/.."

command -v composer >/dev/null || { echo "Composer est requis : https://getcomposer.org"; exit 1; }

composer create-project laravel/laravel .laravel-tmp "^13.0" --no-interaction
rsync -a --ignore-existing .laravel-tmp/ backend/ # conserve nos fichiers (bootstrap/app.php, routes/api.php, config/…)
rm -rf .laravel-tmp

cd backend
cp .env.example .env
php artisan key:generate

echo
echo "Squelette prêt. Étapes suivantes (voir README.md) :"
echo "  1. Renseigne DB_* dans backend/.env, puis crée la base MySQL"
echo "  2. php artisan install:api      (installe Sanctum ; réponds oui à la migration)"
echo "  3. php artisan migrate --seed"
echo "  4. php artisan portfolio:create-admin"
echo "  5. php artisan storage:link && php artisan serve"
