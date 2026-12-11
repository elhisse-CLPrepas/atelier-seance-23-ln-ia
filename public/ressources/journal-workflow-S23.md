# Journal d’exécution · démonstration S23

Démonstration exécutée dans un nouveau dépôt fictif et isolé.

Cas fictif Module 05. Projet du candidat conservé hors de cette exécution.

## Résultats

- RÉUSSI · Lien relatif vers index.html · Lien présent dans README.md et fichier cible accessible.

- RÉUSSI · Lien relatif vers assets/theme.css · Lien présent dans README.md et fichier cible accessible.

- RÉUSSI · Index limité à README.md · README.md est le seul chemin indexé. Les deux contrôles diff --check passent.

- RÉUSSI · Un commit lisible et un dossier propre · Commit b5d3a9a contrôlé. Seule la branche figure dans git status.

## Historique

~~~text
b5d3a9a (HEAD -> docs/lancement-readme) Clarifier le lancement local du mini-site
9bad6ea (main) Créer la copie pédagogique de départ
~~~

## Statut

~~~text
## docs/lancement-readme
~~~

Distant · NON EXÉCUTÉ · aucun remote configuré

## Traces de commandes

**Préparer le dépôt fictif**

~~~text
git --version
git version 2.56.1
~~~

**Préparer le dépôt fictif**

~~~text
git init --initial-branch=main --template=
Initialized empty Git repository in <copie-pedagogique>/.git/
~~~

**Préparer le dépôt fictif**

~~~text
git config --local user.name "Démo LN-IA"
(sortie vide)
~~~

**Préparer le dépôt fictif**

~~~text
git config --local user.email demo-ln-ia@example.invalid
(sortie vide)
~~~

**Préparer le dépôt fictif**

~~~text
git config --local core.autocrlf false
(sortie vide)
~~~

**Préparer le dépôt fictif**

~~~text
git add -- .gitignore README.md index.html assets/theme.css
(sortie vide)
~~~

**Préparer le dépôt fictif**

~~~text
git commit -m "Créer la copie pédagogique de départ"
[main (root-commit) 9bad6ea] Créer la copie pédagogique de départ
 4 files changed, 25 insertions(+)
 create mode 100644 .gitignore
 create mode 100644 README.md
 create mode 100644 assets/theme.css
 create mode 100644 index.html
~~~

**Observer et cadrer**

~~~text
git rev-parse --show-toplevel
<copie-pedagogique>
~~~

**Observer et cadrer**

~~~text
git status --short
(sortie vide)
~~~

**Observer et cadrer**

~~~text
git log --oneline -n 3
9bad6ea Créer la copie pédagogique de départ
~~~

**Observer et cadrer**

~~~text
git check-ignore -v -- .env node_modules/demo cle.key
.gitignore:1:.env	.env
.gitignore:5:node_modules/	node_modules/demo
.gitignore:4:*.key	cle.key
~~~

**Observer et cadrer**

~~~text
git switch -c docs/lancement-readme
(sortie vide)
~~~

**Produire et tester**

~~~text
git status --short
 M README.md
~~~

**Produire et tester**

~~~text
git diff -- README.md
diff --git a/README.md b/README.md
index afe0e26..1c7c075 100644
--- a/README.md
+++ b/README.md
@@ -4,8 +4,11 @@ Cette copie pédagogique représente un petit mini-site statique.
 
 ## Lancement
 
-Ouvrez le site.
+1. Ouvrez le dossier de cette copie.
+2. Ouvrez [index.html](index.html) dans votre navigateur.
+3. Vérifiez que la page porte le titre « Mini-site V2 ».
 
 ## Contrôle
 
-Vérifiez que la page s’affiche.
+Le site utilise la feuille [assets/theme.css](assets/theme.css).
+Cette copie peut être lue hors ligne. Elle illustre le workflow documentaire.
~~~

**Produire et tester**

~~~text
git diff --check
(sortie vide)
~~~

**Indexer et relire**

~~~text
git add -- README.md
(sortie vide)
~~~

**Indexer et relire**

~~~text
git diff --cached --name-only
README.md
~~~

**Indexer et relire**

~~~text
git diff --cached
diff --git a/README.md b/README.md
index afe0e26..1c7c075 100644
--- a/README.md
+++ b/README.md
@@ -4,8 +4,11 @@ Cette copie pédagogique représente un petit mini-site statique.
 
 ## Lancement
 
-Ouvrez le site.
+1. Ouvrez le dossier de cette copie.
+2. Ouvrez [index.html](index.html) dans votre navigateur.
+3. Vérifiez que la page porte le titre « Mini-site V2 ».
 
 ## Contrôle
 
-Vérifiez que la page s’affiche.
+Le site utilise la feuille [assets/theme.css](assets/theme.css).
+Cette copie peut être lue hors ligne. Elle illustre le workflow documentaire.
~~~

**Indexer et relire**

~~~text
git diff -- README.md
(sortie vide)
~~~

**Indexer et relire**

~~~text
git diff --cached --check
(sortie vide)
~~~

**Indexer et relire**

~~~text
git status --short
M  README.md
~~~

**Enregistrer et prouver**

~~~text
git commit -m "Clarifier le lancement local du mini-site"
[docs/lancement-readme b5d3a9a] Clarifier le lancement local du mini-site
 1 file changed, 5 insertions(+), 2 deletions(-)
~~~

**Enregistrer et prouver**

~~~text
git rev-parse --short HEAD
b5d3a9a
~~~

**Enregistrer et prouver**

~~~text
git show --format= --name-only HEAD
README.md
~~~

**Enregistrer et prouver**

~~~text
git log --oneline --decorate -n 3
b5d3a9a (HEAD -> docs/lancement-readme) Clarifier le lancement local du mini-site
9bad6ea (main) Créer la copie pédagogique de départ
~~~

**Enregistrer et prouver**

~~~text
git status --short --branch
## docs/lancement-readme
~~~

**Enregistrer et prouver**

~~~text
git remote -v
(sortie vide)
~~~

Contrôles techniques de la démonstration. Validation pédagogique à renseigner par le pilote.
