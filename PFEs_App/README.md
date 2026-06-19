# Gestion et planification des PFEs

Application web Laravel/Inertia pour importer les donnees PFE, affecter les encadrants, generer un planning de soutenances, verifier les contraintes et exporter les documents finaux.

## Fonctionnalites

- Import d'un fichier Excel unifie contenant les etudiants/PFEs, professeurs et salles.
- Affectation automatique des encadrants avec prise en compte des PFEs en anglais.
- Generation automatique du planning des soutenances.
- Verification des contraintes: encadrants, jurys distincts, disponibilite des salles, conflits horaires, soutenances consecutives, specialites.
- Dashboard de suivi des donnees importees et planifiees.
- Export PDF du planning et des affectations.
- Generation d'une archive ZIP des PVs de soutenance a partir d'un modele Word.

## Stack technique

- Backend: Laravel 12, PHP 8.2+
- Frontend: React 19, Inertia.js, Vite
- UI: CSS custom, lucide-react
- Import Excel: maatwebsite/excel, PhpSpreadsheet
- Exports: DomPDF, PhpWord
- Base de donnees: SQLite par defaut, compatible MySQL selon configuration Laravel

## Prerequis

Voir aussi [requirements.txt](requirements.txt).

- PHP 8.2 ou plus
- Composer 2
- Node.js et npm
- SQLite ou MySQL
- Extensions PHP usuelles Laravel: `pdo`, `mbstring`, `openssl`, `tokenizer`, `xml`, `ctype`, `json`, `fileinfo`, `zip`, `gd`

## Installation

1. Installer les dependances PHP:

```bash
composer install
```

2. Installer les dependances JavaScript:

```bash
npm install
```

3. Creer le fichier d'environnement:

```bash
cp .env.example .env
php artisan key:generate
```

Sous Windows PowerShell:

```powershell
Copy-Item .env.example .env
php artisan key:generate
```

4. Configurer la base de donnees dans `.env`.

Pour SQLite:

```env
DB_CONNECTION=sqlite
```

Puis creer le fichier de base si necessaire:

```bash
touch database/database.sqlite
```

Sous Windows PowerShell:

```powershell
New-Item -ItemType File database/database.sqlite -Force
```

5. Lancer les migrations:

```bash
php artisan migrate
```

## Lancement en local

Demarrer Laravel:

```bash
php artisan serve
```

Demarrer Vite dans un autre terminal:

```bash
npm run dev
```

L'application sera disponible sur l'URL affichee par Laravel, generalement `http://127.0.0.1:8000`.

## Build production

```bash
npm run build
```

## Tests

```bash
php artisan test
```

## Format du fichier Excel

Le fichier importe doit contenir trois feuilles:

- `professeurs`
- `etudiants`
- `salles`

Colonnes attendues pour `professeurs`:

- `nom`
- `prenom`
- `specialite`

Colonnes attendues pour `etudiants`:

- `cne`
- `nom`
- `prenom`
- `email`
- `filiere`
- `langue`
- `sujet` optionnel

Colonnes attendues pour `salles`:

- `nom`
- `disponible`

La valeur `disponible` peut etre vide ou positive pour une salle disponible. Les valeurs comme `non`, `no`, `false`, `faux`, `0` ou `indisponible` marquent une salle comme indisponible.

## Flux d'utilisation

1. Importer le fichier Excel, choisir la date de debut et les creneaux horaires.
2. Lancer l'affectation automatique des encadrants.
3. Generer le planning des soutenances.
4. Lancer la verification.
5. Exporter les documents.

## Exports

Les exports disponibles sont:

- Planning des soutenances en PDF.
- Affectation des encadrants en PDF.
- PVs de soutenance en ZIP.

Pour generer les PVs, le modele Word doit exister ici:

```text
storage/app/templates/fiche_evaluation_pfe.docx
```

## Configuration utile

Le fichier [config/pfe.php](config/pfe.php) contient les parametres metier principaux:

- `duree_soutenance_minutes`: duree d'une soutenance.
- `annee_universitaire`: annee affichee dans les documents.
- `max_extra_days`: nombre de jours utilises par la generation automatique du planning apres la date de debut.

## Commandes utiles

```bash
php artisan route:list
php artisan migrate:fresh
php artisan test
npm run build
```

## Structure principale

- `app/Http/Controllers`: routes applicatives et exports.
- `app/Services`: logique d'import, affectation, planning et verification.
- `resources/js/Pages`: pages React/Inertia.
- `resources/views/documents`: templates PDF.
- `database/migrations`: structure de la base de donnees.
- `tests`: tests automatises.
