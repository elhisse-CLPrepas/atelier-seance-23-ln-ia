# Atelier séance 23 · LN-IA

## Approfondir Git et GitHub

Challenge 100 Jours · Automne 2026 · Module 06  
Vendredi 11 décembre 2026 à 19 h 00 · Heure de Marrakech  
Prof. Abderrahman EL HISSE · LAB-NUMÉRIQUE-IA  
90 minutes de socle et 30 minutes facultatives

## Ouvrir l’atelier

Sous Windows, double-cliquez sur **LANCER-ATELIER.cmd**. Le menu ouvre la version hors ligne sans installation, installe les dépendances sur demande, lance le serveur local ou exécute la reconstruction et les contrôles. Les serveurs écoutent uniquement sur `127.0.0.1` ; arrêtez-les avec `Ctrl+C` (confirmez l’arrêt du traitement par lots si Windows le demande). Les ports 5173 et 4173 sont fixes : si l’un est occupé, le lanceur signale l’erreur. Le choix 5 sert la dernière compilation ; utilisez d’abord le choix 4 après une modification.

Décompressez le ZIP entier. Ouvrez [COMMENCER-ICI.html](COMMENCER-ICI.html), puis la version hors ligne. Les flèches gauche et droite changent de vue. Les touches Début et Fin rejoignent la première et la dernière. Les notes formateur, le PowerPoint et le PDF sont accessibles depuis Présentation.

La rubrique Méthode donne accès en priorité au [guide Git de référence](public/ressources/guides/guide-git-github-pages-module06-reference.pdf), à l’organigramme et à l’algorithme. La rubrique Démonstration montre le cas fictif et les résultats Git observés.

Depuis l’accueil, **Ouvrir la lecture numérique** donne accès aux 30 chapitres du guide pratique, avec sommaire, recherche, texte agrandi, mode nuit et impression. Cette lecture fonctionne aussi hors ligne et conserve le statut « À valider » du guide. Le PDF de référence reste disponible dans son en-tête. La page est régénérée depuis le Markdown fourni par `tools/guide.mjs` à chaque `npm run build` ; ses styles et interactions se trouvent dans `public/ressources/guides/lecture.css` et `lecture.js`.

## Reprendre dans VS Code et Codex

Ouvrez le dossier `atelier-seance-23-ln-ia`. Prérequis de développement · Node.js 22.12 ou plus récent, npm et Git 2.28 ou plus récent pour le cas rejouable.

```bash
npm ci
npm run dev
```

Vite affiche l’adresse locale. Pour reconstruire puis contrôler l’atelier, utilisez les commandes suivantes.

```bash
npm run build
npm run check
npm run preview
```

`dist/index.html` correspond à la sortie pour serveur statique. `dist/ouvrir-sans-installation.html` s’ouvre depuis le disque en gardant le dossier `dist/` entier.

## Exécuter la démonstration Git

```bash
node demo/executer-workflow.mjs
```

Le script part d’un mini-site fictif et crée un nouveau dépôt isolé. Il clarifie le lancement dans README.md, contrôle les liens, compare les deux diffs et enregistre un commit local dans cette copie. Il indique où lire le dépôt de démonstration et ses deux journaux. Le journal projeté dans l’atelier provient d’une exécution vérifiée. Chaque reproduction a son propre identifiant de commit.

Le script se lance également sans installer les dépendances Vite. La rubrique Démonstration indique les observations déjà contrôlées. Pour un travail sur votre copie issue de S22, appliquez le cadrage du pilote et reprenez le dépôt existant.

## Fichiers à modifier

| Emplacement | Rôle |
| --- | --- |
| `src/diapositives.json` | 22 vues HTML et notes. |
| `src/pedagogie.js` | Parcours, vocabulaire, prompts, quiz et téléchargements. |
| `src/pages.js`, `src/main.js` et `src/style.css` | Les 11 rubriques, les interactions et le style LN-IA. |
| `src/carnet.js` | Schéma JSON et export du portfolio candidat. |
| `demo/` | Copie fictive, état cible et exécution reproductible. |
| `public/ressources/` | Guides, supports, journal et kit candidat. |
| `reference/` | Copies des sources S23. |

Après une modification des diapositives JSON, reportez le même contenu dans le PowerPoint et régénérez le PDF. Si le scénario change, rejouez la démonstration et actualisez le journal utilisé dans le site. Lisez [PROMPT-REPRISE-VSCODE-CODEX.md](PROMPT-REPRISE-VSCODE-CODEX.md) et [RAPPORT-VERIFICATION-S23.md](RAPPORT-VERIFICATION-S23.md).

## Publication GitHub Pages

Le site est publié par `.github/workflows/pages.yml` depuis `main`. GitHub Pages doit utiliser la source **GitHub Actions**. Chaque push lance `npm ci`, `npm run build` et `npm run check`, puis publie uniquement `dist/`. La base relative Vite `./` préserve le sous-chemin du dépôt et la version hors ligne. Le fichier en ligne `deploiement.json` indique le commit effectivement publié.

Site : https://elhisse-clprepas.github.io/atelier-seance-23-ln-ia/
