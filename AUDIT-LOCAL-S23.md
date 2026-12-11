# Audit local et lanceur Windows · S23

## Versionnement autonome S23

Mandat du pilote : versionner localement et synchroniser avec `https://github.com/elhisse-CLPrepas/atelier-seance-23-ln-ia.git`.

État initial : aucun `.git` dans S23 ; seul le parent possède un dépôt sans commit. `git ls-remote` sur la destination a réussi sans retourner de référence. `gh auth status` signale un jeton invalide ; l’accès Git est contrôlé séparément.

Préparation : `.gitattributes` fixe les fins de ligne du lanceur Windows et les formats binaires ; `.gitignore` exclut aussi les fichiers d’environnement locaux. Les sources, références et supports sont conservés. Les sections suivantes décrivent les états observés avant ce versionnement ; elles constituent un historique d’intervention.

Commandes de versionnement prévues dans ce mandat, dont le résultat final sera rapporté au pilote : `git init -b main`, `git remote add origin https://github.com/elhisse-CLPrepas/atelier-seance-23-ln-ia.git`, sélection explicite des fichiers S23 avec `git add`, relecture de `git diff --cached`, `git diff --cached --check`, `npm.cmd run build`, `npm.cmd run check`, `git commit`, `git push -u origin main`, puis comparaison du commit local avec `git ls-remote origin refs/heads/main` et contrôle `git status --short`.

Atelier concerné : vendredi 11 décembre 2026, 19 h, Marrakech.

## Changements sur disque

- Ajout de `LANCER-ATELIER.cmd` : menu hors ligne, installation explicite, développement, build/check et preview. Répertoire courant fixé au dossier du lanceur, chemins entre guillemets, prérequis vérifiés, serveurs limités à la boucle locale et ports stricts.
- Ajout des instructions Windows au README et du présent audit.
- Installation de `node_modules/` et régénération de `dist/`, ignorés par Git.
- Aucun changement des contenus pédagogiques, des sources dans `reference/` ou du guide fourni.

## Commandes exécutées et observations

Lecture des consignes par `Get-Content` (les premières lectures ont affiché des accents incorrects avec l’encodage par défaut ; les lectures suivantes utilisent `-Encoding UTF8`). Inventaire avec `rg --files` et `Get-ChildItem`. La recherche de `scripts/` a confirmé son absence.

Commandes Git : `git status --short`, `git status --short -- .`, `git rev-parse --show-toplevel`, `git branch --show-current`, `git diff --cached --stat`, `git diff --cached --name-only`, `git log -3 --oneline`, `git diff -- README.md`, `git --version`.

Le dépôt existant est le parent `ATELIERS-MODULE-06`, branche `main`, sans commit. S23 est entièrement non suivi ; l’index est vide. Le journal Git échoue donc faute de premier commit, et le diff du README est vide faute de version suivie. Relecture directe complète du lanceur et lecture du README modifié. Aucun ajout à l’index, commit, changement distant ou publication exécuté.

| Commande | Observation |
| --- | --- |
| `node --version` | v24.12.0 |
| `npm.cmd --version` | 11.6.2 |
| `git --version` | 2.52.0.windows.1 |
| `npm.cmd ci` | Réussi, 14 paquets installés |
| `npm.cmd run build` | Réussi, Vite 7.3.8, version portable produite |
| `npm.cmd run check` | Réussi : ordre des 11 rubriques, 22 vues, 10 questions, ressources distribuées, journal enregistré, schéma et exports du carnet |
| `npm.cmd run preview -- --host 127.0.0.1 --port 4173 --strictPort` | Serveur démarré pour le contrôle HTTP |

Le serveur a été exécuté via `Start-Job`, avec `Set-Location` vers S23. Après `Start-Sleep -Seconds 3`, `Invoke-WebRequest -UseBasicParsing` a contrôlé `/`, le guide PDF, le kit ZIP, le PPTX et le PDF de présentation sous `/ressources/`. Tous renvoient HTTP 200 : respectivement 731, 1 187 747, 47 621, 8 990 893 et 1 611 340 octets. Nettoyage du job par `Stop-Job`, `Receive-Job`, `Remove-Job`.

`Get-FileHash` confirme la concordance SHA-256 du guide entre `public/` et `dist/` : `213F41696C508F1891E9031CB8735192D3F39008F33100E3DA9366EF609DCCCC`. Le contrôle automatisé compare également les ressources source et distribuées octet pour octet.

## Limites et décision du pilote

### Ajout de la lecture numérique

Création de `tools/guide.mjs` et des fichiers `lecture-numerique.html`, `lecture.css`, `lecture.js` dans `public/ressources/guides/`. Le générateur transforme les 30 chapitres du Markdown fourni en lecture HTML, sans modifier la source. Ajout du lien dans l’accueil (`src/pages.js`), documentation dans README, intégration au build dans package.json et contrôles de distribution dans `tools/check.mjs`. `package-lock.json` actualisé par `npm.cmd install --save-dev --save-exact marked@17.0.1` : une dépendance de génération, zéro vulnérabilité rapportée à cette installation.

Fonctions prévues : sommaire, recherche dans le texte sans distinction d’accents, précédent/suivant, progression par chapitre, agrandissement du texte, mode nuit avec mémorisation si disponible et impression. Présentation adaptée aux petits écrans et au mouvement réduit. Le PDF de référence et le Markdown d’origine restent accessibles. Statut V1 à valider et périmètre distant rappelés. Les onze rubriques sont conservées.

Commandes exécutées : lectures `Get-Content -Encoding UTF8`, inventaires `Get-ChildItem`, extraction des trois premières pages du PDF avec `python -c` et PyMuPDF (37 pages constatées ; extraction avec caractères de remplacement, donc non utilisée pour reconstruire le texte). Test de disponibilité du module Python `markdown` : absent. La recherche `rg` avec un glob Windows direct a échoué ; aucune modification liée. Installation de marked ci-dessus, puis `npm.cmd run build` et `npm.cmd run check`, réussis à deux reprises après les changements successifs. `node --check public/ressources/guides/lecture.js` réussi. `Invoke-WebRequest -UseBasicParsing -TimeoutSec 10 http://127.0.0.1:5173/ressources/guides/lecture-numerique.html` : HTTP 200. `git diff --check -- .` sans sortie ; `git status --short -- .` confirme toujours S23 entièrement non suivi. Relecture des ajouts via patch ; aucun diff historique disponible.

L’ouverture par le navigateur de contrôle a échoué : « The browser access host is unavailable ». Le rendu visuel et les interactions du lecteur ne sont donc pas validés à l’écran dans cette session. Vérifier localement l’accueil, un saut au chapitre, une recherche, la navigation précédent/suivant et les deux réglages de confort. Aucun commit ni publication.

### Reprise après connexion refusée

Après le signalement `ERR_CONNECTION_REFUSED` sur le port 5173, `Get-NetTCPConnection -LocalPort 5173 -State Listen -ErrorAction SilentlyContinue` n’a trouvé aucun serveur. `Test-Path node_modules/vite/bin/vite.js` a renvoyé `True`. Exécution de `npm.cmd run dev -- --host 127.0.0.1 --port 5173 --strictPort` : Vite prêt. `Invoke-WebRequest -UseBasicParsing -TimeoutSec 10 http://127.0.0.1:5173/` confirme HTTP 200. Le serveur de développement est laissé en cours pour la visualisation. Lors d’une prochaine ouverture, le choix 3 du lanceur doit rester actif pendant la consultation.

Le double-clic du menu Windows, l’ouverture automatique du navigateur, le rendu visuel et les interactions utilisateur n’ont pas été testés dans cette intervention. Les téléchargements ont été lus par HTTP, sans validation visuelle des documents ni nouvelle extraction du kit. La démonstration Git n’a pas été rejouée : le check vérifie son journal existant. Les réussites du rapport d’origine restent des observations historiques distinctes de cet audit.

Pour le contrôle humain : double-cliquer sur le lanceur, choisir 1 pour l’ouverture immédiate ou 3 pour le serveur local ; parcourir les onze rubriques et essayer les exports du carnet. Après modification, choisir 4 puis 5. Les résultats candidats et la validation pédagogique restent au pilote.

Préparation effectivement exécutée : initialisation, configuration du remote, build et check réussis ; 64 fichiers S23 indexés, node_modules/ et dist/ ignorés. Liste complète et diffs exécutables/configuration/navigation relus. Recherche ciblée git grep --cached de signatures de clés privées et jetons : aucune correspondance. git diff --cached --check signale des espaces Markdown et du journal fourni, conservés pour préserver les sources. Cette recherche de secrets reste ciblée.

Incident Windows : Git a détecté une différence de propriétaire après création par le bac à sable. Indexation et lectures reprises hors du bac à sable après autorisation système. Exception limitée au chemin S23 ajoutée avec git config --global --add safe.directory D:/ATELIERS-Challenge-100-AUTOMNE/ATELIERS-MODULE-06/atelier-seance-23-ln-ia. Aucun autre dépôt déclaré sûr. Les premières commandes ont utilisé git -c safe.directory=<chemin S23>. Une tentative apply_patch ultérieure a échoué sur un point de réanalyse ; ajout du présent compte rendu par Add-Content.

## Reconfiguration de GitHub Pages

Mandat du pilote : remplacer la publication incorrecte et publier le bon commit. Lecture par `gh api repos/elhisse-CLPrepas/atelier-seance-23-ln-ia/pages` : mode legacy, branche main, racine /. `git ls-remote origin refs/heads/main` confirme f79c93969bb1670905e7a85e9caf75e41003e316, identique au commit local initial. Authentification gh valide.

Ajout de `.github/workflows/pages.yml` : compilation Node 24, installation verrouillée, build et check obligatoires, artefact dist uniquement et déploiement Pages. Actions épinglées aux SHA de la documentation officielle Vite consultée : https://vite.dev/guide/static-deploy.html#github-pages . Permissions de publication limitées au job deploy. Le marqueur deploiement.json embarque GITHUB_SHA et GITHUB_RUN_ID pour vérifier le commit en ligne. Le README décrit la configuration. Aucun contenu pédagogique modifié.

Résultats exécutés : npm.cmd run build et npm.cmd run check réussis. git add ciblé, git diff --cached --check sans erreur et diff indexé complet relu. Commit de configuration 23273d7d63f55e7805a050fcd0744be85fa74d7b. gh api --method PUT repos/elhisse-CLPrepas/atelier-seance-23-ln-ia/pages -f build_type=workflow réussi, puis git push origin main réussi. Lecture Pages : build_type workflow. gh run watch 48689073989 --exit-status --interval 10 confirme success.

Contrôle par Invoke-WebRequest -UseBasicParsing -TimeoutSec 20 sur le site : accueil, JS compilé, CSS compilé, deploiement.json, lecteur HTML/CSS/JS, guide PDF et kit ZIP tous HTTP 200. Accueil sans appel à /src/main.js. Le marqueur distant correspond exactement au commit 23273d7 et au run 48689073989. git status --short --branch : main synchronisée, aucun changement. Ces contrôles HTTP ne remplacent pas une validation visuelle ou pédagogique.

Le présent complément documentaire est enregistré dans un commit distinct sur main et déclenche le même workflow ; le marqueur distant permet de vérifier ce dernier commit après déploiement. Les commandes de clôture sont git add AUDIT-LOCAL-S23.md, git diff --cached --check, git diff --cached, git commit, git push origin main, suivi du workflow et comparaison HTTP du marqueur avec git rev-parse HEAD.
