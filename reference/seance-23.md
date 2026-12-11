> Adaptation d’automne — Vendredi 11 décembre 2026. Source d’été conservée séparément ; ses validations et observations ne valent pas validation de cette relance.

# Support formateur — Séance 23

## Approfondir Git et GitHub

**Version :** V1
**Statut de l’adaptation d’automne :** V2 — VALIDÉE par le pilote le 4 décembre 2026
**Durée :** 90 à 120 minutes

## 1. Intention

Faire de Git une mémoire lisible du projet. Présenter GitHub comme une copie distante et un espace de collaboration qui exige un contrôle supplémentaire.

## 2. Objectifs observables

Le candidat peut :

- distinguer Git de GitHub ;
- expliquer dossier de travail, index et commit ;
- retrouver le dépôt de S22 et expliquer sa racine ;
- lire `git status` ;
- préparer un `.gitignore` ;
- sélectionner des fichiers précis ;
- examiner ce qui sera enregistré ;
- créer un commit explicite ;
- lire l’historique ;
- expliquer les contrôles avant `push`.

## 3. Modèle mental

```text
DOSSIER DE TRAVAIL
fichiers actuels
        ↓ git add
ZONE D’INDEX
fichiers sélectionnés
        ↓ git commit
HISTORIQUE LOCAL
version enregistrée
        ↓ git push après autorisation
DÉPÔT DISTANT GITHUB
copie partagée selon les droits
```

## 4. Vocabulaire

| Terme | Rôle |
|---|---|
| Repository | Dossier suivi par Git |
| Working tree | Fichiers actuels du projet |
| Staging area | Sélection préparée pour le prochain commit |
| Commit | Enregistrement local identifié |
| Branche | Ligne de travail nommée |
| Remote | Adresse d’un dépôt distant |
| Push | Envoi de commits locaux vers le distant |
| Pull | Récupération et intégration de changements distants |
| Clone | Copie locale d’un dépôt distant |
| `.gitignore` | Liste des chemins que Git doit ignorer s’ils ne sont pas déjà suivis |

## 5. Message d’ouverture

```text
Git garde l’histoire locale.
GitHub facilite la copie distante et la collaboration.
Un commit explique une étape utile.
Le contrôle précède le partage.
```

## 6. Déroulé conseillé

| Temps | Activité | Résultat |
|---:|---|---|
| 0–15 min | Git, GitHub et modèle mental | Différences comprises |
| 15–30 min | Audit sécurité du dossier | Périmètre propre |
| 30–45 min | Relecture du dépôt de S22 | Historique retrouvé |
| 45–60 min | `.gitignore` et `status` | Fichiers maîtrisés |
| 60–80 min | Sélection, revue et commit | Commit de progression |
| 80–90 min | Lecture de l’historique | Commit retrouvé |
| 90–105 min | GitHub privé en démonstration | Action distante comprise |
| 105–120 min | Preuve et contrôle | Preuve 23 prête |

## 7. Pré-vol sécurité

Avant chaque sélection, commit ou partage :

```text
[ ] copie de travail correcte
[ ] données personnelles retirées ou autorisées
[ ] aucun mot de passe
[ ] aucun token
[ ] aucune clé API ou clé privée
[ ] aucun fichier .env
[ ] aucune liste nominative
[ ] aucun export réel non anonymisé
[ ] node_modules et caches exclus
[ ] fichiers de sauvegarde inutiles exclus
```

## 8. Manipulation Git locale

Exécuter une commande à la fois.

### 8.1 Vérifier Git

```bash
git --version
```

Noter le résultat réel.

### 8.2 Reprendre le dépôt de S22

Depuis la racine du projet, retrouver le dépôt existant avant toute initialisation :

```bash
git rev-parse --show-toplevel
git status
git log --oneline --decorate -n 5
```

Si aucun dépôt n’existe, expliquer pourquoi, vérifier l’absence de dépôt parent puis demander le périmètre applicable avant une initialisation. Ne pas créer de dépôt imbriqué.

L’identité Git doit être configurée avec un nom et une adresse autorisés. Une adresse de commit peut apparaître dans l’historique partagé.

### 8.3 Préparer les exclusions

Créer et relire `.gitignore` avant de sélectionner les fichiers.

### 8.4 Sélectionner précisément

```bash
git add README.md
git add 06-workflows/
git status --short
git diff --cached
```

Éviter `git add .` tant que le candidat ne maîtrise pas le contenu complet du dossier.

### 8.5 Enregistrer

```bash
git commit -m "Documenter l’organisation du projet"
git log --oneline --decorate -n 5
```

Le message commence par un verbe d’action et décrit un résultat cohérent.

## 9. Démonstration GitHub contrôlée

Après autorisation seulement :

1. créer un dépôt privé vide ;
2. ne pas ajouter automatiquement un README si le projet local en contient déjà un ;
3. copier l’adresse du dépôt ;
4. connecter le remote ;
5. vérifier le remote et le nom de branche réel ;
6. revoir le contenu local ;
7. pousser ;
8. contrôler le contenu visible sur GitHub.

```bash
git remote add origin URL_DU_DEPOT
git remote -v
# La branche et la commande de push sont adaptées au dépôt identifié.
# Aucun renommage de branche ou push automatique dans ce support.
```

Le formateur adapte l’authentification à l’environnement autorisé. Aucun token ne doit être collé dans un fichier ou une capture.

## 10. Approfondissements facultatifs

- créer une branche courte ;
- ouvrir une issue décrivant une amélioration ;
- observer une pull request ;
- comparer local et distant.

Ces notions ne sont pas nécessaires pour valider le socle de la séance 23.

## 11. Erreurs fréquentes

- initialiser Git dans le mauvais dossier ;
- ajouter des fichiers avant `.gitignore` ;
- utiliser `git add .` sans lire le statut ;
- créer un commit contenant plusieurs sujets ;
- écrire `mise à jour` sans expliquer le changement ;
- croire qu’un dépôt privé autorise tout contenu ;
- confondre commit et push ;
- exposer une adresse personnelle dans les captures ;
- utiliser une commande destructive pour corriger une erreur simple.

## 12. Commandes exclues de l’atelier

```text
git reset --hard
git clean -fd
git push --force
git filter-repo
suppression distante
```

Une erreur doit être diagnostiquée avant toute tentative de correction.

## 13. Contrôle de fin

Le candidat doit montrer :

- le résultat de `git status` ;
- le contenu de `.gitignore` ;
- la sélection relue ;
- le commit ;
- l’historique ;
- le contrôle sécurité ;
- le statut distant réel : non créé, privé ou public autorisé ;
- la preuve 23.

## 14. Préparation de la séance 24

Choisir un changement court à réaliser avec le workflow. Préparer les informations nécessaires au README.
