# Prompts candidats · S23

Challenge 100 Jours · Automne 2026 · Module 06

Vendredi 11 décembre 2026 · 19 h 00 · Heure de Marrakech  
Prof. Abderrahman EL HISSE · LAB-NUMÉRIQUE-IA

## 23-A · Auditer en lecture seule

~~~text
Examine [RACINE DE LA COPIE] en lecture seule. Confirme la racine Git avec git rev-parse --show-toplevel. Relis git status et git log --oneline -n 5.
Repère le fichier autorisé, les exclusions et les emplacements potentiellement sensibles sans reproduire leurs valeurs. Distingue observations, inconnues et décisions. Laisse les fichiers et l’index dans leur état initial.
~~~

## 23-B · Cadrer le changement

~~~text
À partir de [BESOIN] et [RACINE CONFIRMÉE], prépare une fiche de tâche. Donne le fichier autorisé, ceux à préserver, les tests, leur attendu et le retour possible.
Réutilise le dépôt de S22. Si aucun dépôt n’est constaté, explique ton observation et attends une décision sur le périmètre avant toute initialisation.
~~~

## 23-C · Relire la sélection

~~~text
Après le test autorisé, compare le diff de travail et l’index. Chemin prévu : [FICHIER AUTORISÉ].
Si la sélection est autorisée, cible ce chemin uniquement. Montre git status --short, git diff --cached --name-only et git diff --cached complet.
Signale tout écart et attends la décision humaine avant le commit. Donne un message de commit décrivant le résultat.
~~~

## 23-D · Contrôler le commit et préparer la collaboration

~~~text
Après le commit effectivement autorisé, relève l’identifiant, le message, les fichiers, l’historique et le statut. Cite les contrôles réellement effectués.
Prépare un scénario GitHub à relire, avec dépôt, branche, visibilité, accès et autorisation. Garde push, PR, fusion, release et publication au stade de scénario pendant S23.
~~~

## 23-E · Rédiger la preuve et préparer S24

~~~text
Prépare 07-portfolio/preuve-23-git-github.md à partir de [TRACES RÉELLES].
Sépare prévu, exécuté, résultat observé et décision. Indique NON EXÉCUTÉ lorsque l’action manque. Utilise des chemins anonymisés et écarte les valeurs sensibles.
Propose une action courte pour S24. Laisse la validation au pilote.
~~~
