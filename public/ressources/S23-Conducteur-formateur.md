# Conducteur formateur · Séance 23

Challenge 100 Jours · Automne 2026 · Module 06

Vendredi 11 décembre 2026 · 19 h 00 · Heure de Marrakech  
Prof. Abderrahman EL HISSE · LAB-NUMÉRIQUE-IA

## Mission

Faire expliquer le cycle Git/GitHub à partir du passage d’un README modifié à un commit identifié. Utiliser le journal de la copie fictive pour montrer les résultats et préparer un scénario S24.

## Préparation

1. Ouvrir le mini-site sur Présentation ou projeter le PowerPoint.
2. Ouvrir le guide Git PDF au §4. Garder les §6–8 à portée pour les commandes.
3. Choisir la copie fictive fournie. Afficher le journal ou rejouer la démonstration.
4. Distribuer la fiche, le kit et les deux chemins attendus dans le portfolio.

## Horaires de l’atelier

| Temps | Bloc | Résultat | Vues |
| --- | --- | --- | --- |
| 00–15 min | Ouverture et modèle mental | Relier les preuves S21 et S22 aux cinq espaces du projet. | 1–4 |
| 15–30 min | Pré-vol | Confirmer la copie, les fichiers autorisés et les données à protéger. | 5–7 |
| 30–45 min | Reprise du dépôt | Lire le statut, l’historique et les deux diffs. | 8–10 |
| 45–60 min | Workflow et lancement de la démo | Lire l’organigramme, l’algorithme et la fiche de tâche fictive. | 11–13 |
| 60–80 min | Démonstration locale guidée | Tester, indexer, relire tout l’index et expliquer le commit. | 14–16 |
| 80–90 min | Preuve et synthèse | Consigner les faits et choisir le scénario S24. | 17–18 |
| 90–120 min | Approfondissement facultatif | Étudier le partage, la PR, la revue, la release et Pages. | 19–22 |

## Notes par vue

### 1. Approfondir Git et GitHub

00–03 min · Séance 23 · Module 06

- Accueillir les candidats. Présenter le fil rouge documentaire et la copie fictive de démonstration.
- Annoncer la limite du socle local. Les étapes GitHub seront expliquées à partir du même exemple.

### 2. Relier les quatre séances du module

03–07 min · Ouverture

- Demander de montrer une preuve S22 ou d’expliquer ce qui reste à retrouver.
- Présenter S24 comme la mise en pratique du scénario préparé.

### 3. Reprendre le résultat de S22

07–10 min · Ouverture

- Vérifier que chacun sait distinguer le site de formation de sa propre copie de projet.
- Présenter le cas fictif si les traces S21 ou S22 ne sont pas disponibles.

### 4. Situer les cinq espaces du projet

10–15 min · Modèle mental

- Faire distinguer l’enregistrement par l’éditeur, la préparation Git, le commit, le push et le déploiement.
- Le PDF de référence présente les cinq espaces au §4.

### 5. Préparer une copie de travail sûre

15–21 min · Pré-vol

- Faire donner le nom relatif d’un fichier sensible sans afficher sa valeur.
- Rappeler qu’une configuration locale suffit au cas fictif.

### 6. Comprendre les exclusions

21–26 min · Pré-vol

- Montrer le motif affiché par git check-ignore dans le journal.
- Expliquer que l’exclusion ne retire pas un fichier déjà suivi et ne purge pas l’historique.

### 7. Poser les critères du changement

26–30 min · Pré-vol

- Faire reformuler la demande adressée à l’IA.
- Réserver le contrôle visuel à une ouverture effective du mini-site. Un test de liens n’établit pas le rendu.

### 8. Retrouver le dépôt de S22

30–35 min · Reprise du dépôt

- Demander de comparer la racine du terminal au dossier affiché dans l’explorateur.
- Un dépôt parent ou inattendu impose de revoir le périmètre. L’exercice réutilise le dépôt trouvé.

### 9. Lire les deux colonnes de git status

35–40 min · Reprise du dépôt

- Montrer que les espaces dans la sortie sont significatifs.
- Demander pourquoi une nouvelle édition après git add doit être testée et relue si elle doit rejoindre le commit.

### 10. Comparer ce qui change et ce qui part

40–45 min · Reprise du dépôt

- Faire lire les lignes ajoutées et retirées dans la démonstration.
- Insister sur le diff indexé global, y compris si un fichier a été ajouté avant l’atelier.

### 11. Suivre le cycle fondamental

45–51 min · Workflow

- Parcourir l’organigramme. La fiche de tâche peut être locale. Une issue est utile selon le contexte.
- Placer le point d’arrêt de la démonstration au commit local. GitHub Pages fait l’objet d’une décision distincte.

### 12. Appliquer l’algorithme de contrôle

51–56 min · Workflow

- Faire repérer les conditions d’arrêt dans le pseudo-code.
- Expliquer pourquoi la décision distante se prend après la preuve locale.

### 13. Isoler l’exemple dans une branche locale

56–60 min · Démonstration

- Montrer le commit initial fictif puis git switch -c.
- Dans son projet réel, le candidat reprend sa branche ou suit le périmètre décidé avec le pilote.

### 14. Tester les deux liens du README

60–66 min · Démonstration

- Afficher les deux versions du README et les deux contrôles de fichiers réussis.
- Faire ouvrir la page dans le navigateur si l’on souhaite ajouter un contrôle visuel distinct.

### 15. Sélectionner README.md puis relire tout l’index

66–74 min · Démonstration

- Comparer l’état avant et après indexation. Vérifier que README.md est le seul chemin préparé.
- Exercice oral : un autre fichier était déjà indexé. Demander l’observation et la décision avant toute correction.

### 16. Enregistrer un commit compréhensible

74–80 min · Démonstration

- Ouvrir le journal réellement produit par le script dans une copie isolée.
- Indiquer que l’identifiant du commit varie d’une exécution à l’autre.

### 17. Constituer une preuve à partir des résultats

80–85 min · Contrôle et preuve

- Dire clairement si le candidat a observé la démonstration, réalisé un essai ou préparé un scénario.
- Les actions distantes de la démonstration ont le statut NON EXÉCUTÉ.

### 18. Préparer une amélioration pour S24

85–90 min · Synthèse

- Arrêter le socle à 90 minutes si nécessaire. Les questions du quiz peuvent être reprises pendant la suite.
- Rappeler les chemins 06-workflows et 07-portfolio.

### 19. Contrôler le périmètre du partage

90–95 min · Approfondissement

- Présenter le dépôt privé comme hypothèse de travail après autorisation.
- Conserver les identifiants et les valeurs secrètes hors des preuves.

### 20. Expliquer une Pull Request et sa revue

95–105 min · Approfondissement

- Faire jouer le rôle du relecteur à un binôme. Demander le test et les fichiers réellement touchés.
- Si la revue demande une correction, reprendre des étapes locales puis actualiser la proposition si autorisé.

### 21. Situer la release et la publication

105–112 min · Approfondissement

- Expliquer ce qui peut être documenté même lorsque le travail s’arrête localement.
- Renvoi au guide PDF §10 et §12 pour un futur atelier Pages autorisé.

### 22. Documenter, contrôler et prouver

112–120 min · Relais S24

- Faire relire un exemple de preuve et corriger une déclaration non étayée.
- Le quiz est un repère. Le pilote attribue la décision pédagogique.

## Critères de sortie

Le candidat explique la différence entre les deux diffs. Il montre où se trouve la preuve d’un commit ou consigne l’absence d’exécution. Il propose une action S24 avec test, périmètre et autorisation applicable.
