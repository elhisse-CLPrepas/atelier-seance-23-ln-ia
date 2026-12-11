# Quiz corrigé · S23

Challenge 100 Jours · Automne 2026 · Module 06

Vendredi 11 décembre 2026 · 19 h 00 · Heure de Marrakech  
Prof. Abderrahman EL HISSE · LAB-NUMÉRIQUE-IA

## Questions

1. Quelle lecture permet de vérifier la racine ?
   - A. git rev-parse --show-toplevel
   - B. git add -- README.md
   - C. git commit

2. Quel état sert à construire le prochain commit ?
   - A. Le dépôt GitHub
   - B. L’index
   - C. Le dossier entier tel qu’il est sur le disque

3. Que montre git diff avant une sélection ?
   - A. L’historique GitHub
   - B. La PR en cours
   - C. L’écart du dossier de travail par rapport à l’index

4. Pourquoi relire git diff --cached sans limiter le chemin ?
   - A. Pour examiner tout ce qui serait enregistré
   - B. Pour rendre le dépôt public
   - C. Pour installer Git

5. Que signifie MM ?
   - A. Le commit existe sur GitHub
   - B. Le fichier est indexé et encore modifié sur le disque
   - C. Le fichier est exclu

6. Que traite un nouveau motif .gitignore ?
   - A. Tout l’historique précédent
   - B. La visibilité du dépôt
   - C. Les chemins non suivis correspondants

7. Quel est l’effet d’un commit local ?
   - A. Enregistrer un état dans l’historique local
   - B. Publier le site
   - C. Envoyer les fichiers sur GitHub

8. Que faut-il contrôler avant un push autorisé ?
   - A. La couleur de VS Code
   - B. Le dépôt, sa visibilité, la branche et le contenu à envoyer
   - C. Le seul titre du README

9. Quel est le rôle d’une Pull Request ?
   - A. Installer Git
   - B. Créer automatiquement une release
   - C. Proposer un changement pour revue

10. Que faut-il pour établir une preuve locale ?
   - A. Attendu, observation, statut et artefact ou identifiant utiles
   - B. Une capture décorative
   - C. Le score du quiz seul

## Corrigé

1. A · git rev-parse --show-toplevel. Cette commande affiche le dossier racine du dépôt Git courant.
2. B · L’index. L’index contient la version précise de chaque chemin préparé.
3. C · L’écart du dossier de travail par rapport à l’index. La comparaison révèle ce qui reste à sélectionner pour les chemins suivis.
4. A · Pour examiner tout ce qui serait enregistré. Un autre fichier peut avoir été indexé avant votre ajout ciblé.
5. B · Le fichier est indexé et encore modifié sur le disque. Les deux colonnes distinguent l’index du dossier de travail.
6. C · Les chemins non suivis correspondants. Un fichier déjà suivi demande une décision et une opération distinctes.
7. A · Enregistrer un état dans l’historique local. Le commit crée un état identifié dans le dépôt de votre ordinateur.
8. B · Le dépôt, sa visibilité, la branche et le contenu à envoyer. Le contrôle porte aussi sur l’identité, les données et les commits transmis.
9. C · Proposer un changement pour revue. Une PR rend le diff et les discussions visibles avant la décision d’intégration.
10. A · Attendu, observation, statut et artefact ou identifiant utiles. La preuve relie un résultat observé à une action contrôlée.
