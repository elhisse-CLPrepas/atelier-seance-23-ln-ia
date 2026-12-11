> Relance automne — S23 : Vendredi 11 décembre 2026. Adaptation du 2 décembre 2026 à valider. Les dates et validations historiques ne valent pas validation de cette relance.

# Checklist sécurité Git/GitHub — Séance 23

## Avant `git init`

```text
[ ] racine confirmée
[ ] copie de travail confirmée
[ ] inventaire relu
[ ] données personnelles traitées
[ ] fichiers privés repérés
```

## Avant `git add`

```text
[ ] .gitignore présent
[ ] .env exclu
[ ] clés et tokens absents
[ ] clés privées absentes
[ ] node_modules et caches exclus
[ ] fichiers volumineux justifiés
[ ] sauvegardes inutiles exclues
[ ] chemins à sélectionner listés
```

## Avant `git commit`

```text
[ ] git status relu
[ ] git diff --cached relu
[ ] un seul sujet cohérent
[ ] contenu métier contrôlé
[ ] message d’action explicite
[ ] identité Git autorisée
```

## Avant `git push`

```text
[ ] autorisation distante explicite
[ ] dépôt correct
[ ] visibilité privée confirmée
[ ] remote vérifié
[ ] commits à envoyer identifiés
[ ] aucun secret dans l’historique
[ ] accès au dépôt limité aux personnes autorisées
```

## Après `git push`

```text
[ ] page du dépôt ouverte
[ ] fichiers attendus présents
[ ] fichiers exclus absents
[ ] README lisible
[ ] visibilité contrôlée
[ ] aucune information privée visible
```

## En cas de doute

Arrêter. Ne pas effacer l’historique. Ne pas pousser. Demander le contrôle du formateur.
