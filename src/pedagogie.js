export const rubriques = [
  ['accueil','Accueil'], ['presentation','Présentation'], ['methode','Méthode'],
  ['demonstration','Démonstration'], ['carnet','Carnet d’essai'], ['prompts','Prompts'],
  ['flashcards','Flashcards'], ['quiz','Quiz'], ['validation','Validation'],
  ['portfolio','Portfolio'], ['ressources','Ressources'],
];

export const parcours = [
  ['00–15 min','Ouverture et modèle mental','Relier les preuves S21 et S22 aux cinq espaces du projet.','1–4'],
  ['15–30 min','Pré-vol','Confirmer la copie, les fichiers autorisés et les données à protéger.','5–7'],
  ['30–45 min','Reprise du dépôt','Lire le statut, l’historique et les deux diffs.','8–10'],
  ['45–60 min','Workflow et lancement de la démo','Lire l’organigramme, l’algorithme et la fiche de tâche fictive.','11–13'],
  ['60–80 min','Démonstration locale guidée','Tester, indexer, relire tout l’index et expliquer le commit.','14–16'],
  ['80–90 min','Preuve et synthèse','Consigner les faits et choisir le scénario S24.','17–18'],
  ['90–120 min','Approfondissement facultatif','Étudier le partage, la PR, la revue, la release et Pages.','19–22'],
];

export const espaces = [
  ['Dossier de travail','Fichiers actuels du projet.','git status / git diff'],
  ['Index','Version précise de chaque chemin sélectionné.','git add -- README.md / git diff --cached'],
  ['Historique local','Commits enregistrés sur cet ordinateur.','git commit / git log'],
  ['Dépôt GitHub','Commits et collaboration selon les droits du dépôt.','Contrôle du remote, partage autorisé'],
  ['Site GitHub Pages','Site statique déployé depuis une source configurée.','Vérification de la publication et de l’URL'],
];

export const etapes = [
  ['Idée','Choisir la difficulté à résoudre.','Besoin et attendu'],
  ['Cadrage','Définir chemins, limites et critères.','Fiche locale ou issue si appropriée'],
  ['Branche','Isoler le changement dans le scénario.','Nom et point de départ'],
  ['Produire et tester','Modifier le fichier autorisé, constater le résultat.','Diff de travail et observations'],
  ['Commit','Relire tout l’index et enregistrer la sélection autorisée.','Identifiant, message et fichiers'],
  ['Push et Pull Request','Après autorisation, partager la branche puis proposer l’intégration.','Branche distante et PR'],
  ['Revue et fusion','Comparer aux critères. Reprendre le travail si corrections demandées.','Décision de revue et résultat de fusion'],
  ['Documentation et release','Expliquer l’état intégré. Préparer une release si utile.','README, preuve et éventuelles notes de version'],
];

export const algo = [
  'Lire la racine, le statut et l’historique. Si un état est inattendu, faire préciser le périmètre.',
  'Cadrer le besoin, les chemins autorisés, le test et son résultat attendu.',
  'Produire et tester. En cas d’écart, corriger dans le périmètre et refaire le test.',
  'Indexer les chemins autorisés. Relire la liste et tout le diff indexé. Si la sélection est inattendue, arrêter et faire relire.',
  'Effectuer le commit autorisé. Relire son identifiant, son contenu et le statut. Consigner la preuve observée.',
  'Dans un atelier ultérieur, vérifier l’autorisation distante avant push et PR. Faire relire, intégrer si la revue l’autorise et documenter.',
];

export const prompts = [
  ['23-A','Auditer en lecture seule',`Examine [RACINE DE LA COPIE] en lecture seule. Confirme la racine Git avec git rev-parse --show-toplevel. Relis git status et git log --oneline -n 5.
Repère le fichier autorisé, les exclusions et les emplacements potentiellement sensibles sans reproduire leurs valeurs. Distingue observations, inconnues et décisions. Laisse les fichiers et l’index dans leur état initial.`],
  ['23-B','Cadrer le changement',`À partir de [BESOIN] et [RACINE CONFIRMÉE], prépare une fiche de tâche. Donne le fichier autorisé, ceux à préserver, les tests, leur attendu et le retour possible.
Réutilise le dépôt de S22. Si aucun dépôt n’est constaté, explique ton observation et attends une décision sur le périmètre avant toute initialisation.`],
  ['23-C','Relire la sélection',`Après le test autorisé, compare le diff de travail et l’index. Chemin prévu : [FICHIER AUTORISÉ].
Si la sélection est autorisée, cible ce chemin uniquement. Montre git status --short, git diff --cached --name-only et git diff --cached complet.
Signale tout écart et attends la décision humaine avant le commit. Donne un message de commit décrivant le résultat.`],
  ['23-D','Contrôler le commit et préparer la collaboration',`Après le commit effectivement autorisé, relève l’identifiant, le message, les fichiers, l’historique et le statut. Cite les contrôles réellement effectués.
Prépare un scénario GitHub à relire, avec dépôt, branche, visibilité, accès et autorisation. Garde push, PR, fusion, release et publication au stade de scénario pendant S23.`],
  ['23-E','Rédiger la preuve et préparer S24',`Prépare 07-portfolio/preuve-23-git-github.md à partir de [TRACES RÉELLES].
Sépare prévu, exécuté, résultat observé et décision. Indique NON EXÉCUTÉ lorsque l’action manque. Utilise des chemins anonymisés et écarte les valeurs sensibles.
Propose une action courte pour S24. Laisse la validation au pilote.`],
];

export const flashcards = [
  ['Git','Outil de gestion de versions. Le dépôt local contient son historique.'],
  ['GitHub','Plateforme qui héberge des dépôts et organise la collaboration.'],
  ['GitHub Pages','Service de publication de sites statiques depuis une source configurée.'],
  ['Dossier de travail','Fichiers présents sur votre disque.'],
  ['Index','Sélection exacte qui servira au prochain commit.'],
  ['Commits','États enregistrés avec un identifiant et un message.'],
  ['git diff','Compare le dossier de travail à l’index.'],
  ['git diff --cached','Compare l’index au dernier commit par défaut.'],
  ['MM dans git status --short','Un changement est indexé et une autre modification existe sur le disque.'],
  ['.gitignore','Règles pour ignorer des chemins non suivis.'],
  ['Issue','Fiche de suivi d’un besoin ou d’une tâche.'],
  ['Branche','Ligne d’historique nommée. Elle peut rester locale.'],
  ['Remote','Nom local qui désigne une adresse distante Git.'],
  ['Push','Envoi de commits à un dépôt distant.'],
  ['Pull Request et fusion','La PR propose et permet de relire. La fusion intègre ensuite.'],
  ['Release','Version identifiable associée à un tag et éventuellement à des fichiers ou notes.'],
];

export const quiz = [
  ['Quelle lecture permet de vérifier la racine ?', ['git rev-parse --show-toplevel','git add -- README.md','git commit'], 0, 'Cette commande affiche le dossier racine du dépôt Git courant.'],
  ['Quel état sert à construire le prochain commit ?', ['Le dépôt GitHub','L’index','Le dossier entier tel qu’il est sur le disque'], 1, 'L’index contient la version précise de chaque chemin préparé.'],
  ['Que montre git diff avant une sélection ?', ['L’historique GitHub','La PR en cours','L’écart du dossier de travail par rapport à l’index'], 2, 'La comparaison révèle ce qui reste à sélectionner pour les chemins suivis.'],
  ['Pourquoi relire git diff --cached sans limiter le chemin ?', ['Pour examiner tout ce qui serait enregistré','Pour rendre le dépôt public','Pour installer Git'], 0, 'Un autre fichier peut avoir été indexé avant votre ajout ciblé.'],
  ['Que signifie MM ?', ['Le commit existe sur GitHub','Le fichier est indexé et encore modifié sur le disque','Le fichier est exclu'], 1, 'Les deux colonnes distinguent l’index du dossier de travail.'],
  ['Que traite un nouveau motif .gitignore ?', ['Tout l’historique précédent','La visibilité du dépôt','Les chemins non suivis correspondants'], 2, 'Un fichier déjà suivi demande une décision et une opération distinctes.'],
  ['Quel est l’effet d’un commit local ?', ['Enregistrer un état dans l’historique local','Publier le site','Envoyer les fichiers sur GitHub'], 0, 'Le commit crée un état identifié dans le dépôt de votre ordinateur.'],
  ['Que faut-il contrôler avant un push autorisé ?', ['La couleur de VS Code','Le dépôt, sa visibilité, la branche et le contenu à envoyer','Le seul titre du README'], 1, 'Le contrôle porte aussi sur l’identité, les données et les commits transmis.'],
  ['Quel est le rôle d’une Pull Request ?', ['Installer Git','Créer automatiquement une release','Proposer un changement pour revue'], 2, 'Une PR rend le diff et les discussions visibles avant la décision d’intégration.'],
  ['Que faut-il pour établir une preuve locale ?', ['Attendu, observation, statut et artefact ou identifiant utiles','Une capture décorative','Le score du quiz seul'], 0, 'La preuve relie un résultat observé à une action contrôlée.'],
];

export const controles = [
  ['racine','Copie et racine du dépôt identifiées.'],
  ['perimetre','Fichiers autorisés et protections documentés.'],
  ['exclusions','Exclusions et données sensibles examinées.'],
  ['diff','Diff de travail et index entier compris.'],
  ['test','Attendu et observation ou absence d’exécution indiqués.'],
  ['commit','Statut du commit et identifiant renseignés selon l’exécution réelle.'],
  ['distant','Décision et statut distant réels précisés.'],
  ['preuve','Carnet sauvegardé et preuve relue.'],
];

export const affiches = [
  ['module-06','Module 06','Situer les quatre séances.'],
  ['seance-22','Séance 22','Retrouver le travail local et les traces.'],
  ['seance-23','Séance 23','Vendredi 11 décembre 2026 à 19 h 00.'],
  ['seance-24','Séance 24','Préparer le relais du lundi 14 décembre.'],
];

export const ressources = [
  ['Guides de référence', [
    ['Guide Git, GitHub, VS Code et Codex','guides/guide-git-github-pages-module06-reference.pdf','PDF · 37 pages · modèle mental §4, pratique §6–8, Pages §10 et §12'],
    ['Guide des workflows pratiques S23','guides/GUIDE-WORKFLOWS-PRATIQUE-MODULE-06-SEANCE-23-V1-A-VALIDER.md','Markdown · cycle, cas fil rouge et préparation S24'],
    ['Organigramme du cycle fondamental','Cycle-fondamental-S23.pdf','PDF vectoriel · local et collaboration'],
    ['Source de l’organigramme','Cycle-fondamental-S23.mmd','Mermaid'],
    ['Algorithme du workflow','Algorithme-Workflow-S23.md','Markdown · conditions et contrôles'],
  ]],
  ['Animation et travail candidat', [
    ['Présentation modifiable','S23-Presentation-LN-IA.pptx','PowerPoint · 22 vues avec notes'],
    ['Présentation à projeter','S23-Presentation-LN-IA.pdf','PDF · 22 pages'],
    ['Conducteur formateur','S23-Conducteur-formateur.md','Markdown · 90 + 30 min, notes par vue'],
    ['Fiche candidat','S23-Fiche-candidat.md','Markdown · points de contrôle et pièces'],
    ['Kit candidat','S23-Kit-candidat.zip','ZIP · modèles, consignes et exemple'],
    ['Prompts 23-A à 23-E','S23-Prompts.md','Markdown · audit, sélection et preuve'],
    ['Quiz corrigé','S23-Quiz-corrige.md','Markdown · 10 questions expliquées'],
    ['Flashcards','S23-Flashcards.md','Markdown · 16 cartes'],
    ['Grille qualitative','S23-Checklist.md','Markdown · validation humaine'],
  ]],
  ['Démonstration exécutée', [
    ['Journal d’exécution','journal-workflow-S23.md','Markdown · résultats réellement observés'],
    ['Journal structuré','journal-workflow-S23.json','JSON · conditions, commandes et sorties'],
  ]],
];
