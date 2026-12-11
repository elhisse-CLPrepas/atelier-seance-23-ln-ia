> Relance automne — S23 : Vendredi 11 décembre 2026. Adaptation du 2 décembre 2026 à valider. Les dates et validations historiques ne valent pas validation de cette relance.

# Prompts candidats — Séance 23

## 23-A — Auditer avant Git

```text
Analyse en lecture seule la racine [CHEMIN_DU_PROJET].

Prépare un audit avant versionnement :
- arborescence ;
- fichiers à suivre ;
- fichiers à exclure ;
- fichiers volumineux ;
- sauvegardes et caches ;
- emplacements susceptibles de contenir des secrets ou données personnelles sans afficher leur contenu ;
- proposition de .gitignore ;
- risques ;
- décisions humaines.

Ne lance pas git init. Ne modifie rien.
Termine par : PÉRIMÈTRE GIT À VALIDER.
```

## 23-B — Initialiser le dépôt local

```text
Le périmètre suivant est validé :
[COLLER_LE_PÉRIMÈTRE]

Travaille uniquement dans [CHEMIN_DU_PROJET].
Vérifie Git puis initialise un dépôt local si aucun dépôt n’existe.
Crée ou complète .gitignore uniquement avec les exclusions validées.
Exécute git status.

Ne sélectionne aucun fichier, ne crée aucun commit et ne connecte aucun remote.
Explique chaque résultat observé.
```

## 23-C — Préparer un commit cohérent

```text
Prépare un commit limité à partir du dépôt déjà utilisé en S22.

Fichiers autorisés : [LISTE_EXPLICITE].
Objectif du commit : [OBJECTIF].

Avant le commit :
- relis git status ;
- sélectionne seulement les chemins autorisés ;
- montre git status --short ;
- montre ou résume git diff --cached ;
- vérifie les secrets et données personnelles ;
- propose trois messages de commit courts.

Attends mon autorisation avant git commit.
Ne pousse rien.
```

## 23-D — Contrôler le commit et préparer GitHub

```text
Après le commit autorisé, contrôle :
- identifiant du commit ;
- message ;
- fichiers inclus ;
- historique ;
- état du dossier.

Prépare ensuite un plan GitHub sans l’exécuter :
- nom du dépôt ;
- visibilité privée ;
- adresse du remote à fournir par l’utilisateur ;
- commandes prévues ;
- contrôle avant push ;
- contrôle après push ;
- risques et retour arrière non destructif.

Termine par : ACTION DISTANTE — AUTORISATION SÉPARÉE REQUISE.
```

## 23-E — Produire la preuve

```text
Rédige preuve-23-git-github.md avec uniquement les actions et résultats réels.

Inclure : version Git, racine, audit sécurité, .gitignore, commandes exécutées, fichiers sélectionnés, diff contrôlé, commit, historique, statut GitHub, contrôles, erreurs, corrections, limites et décision humaine.

Masque les adresses privées et les identifiants sensibles.
Marque NON EXÉCUTÉ toute action distante non réalisée.
Termine par : PREUVE 23 PRÊTE POUR CONTRÔLE HUMAIN.
```
