# Algorithme · du besoin à la preuve

S23 · Approfondir Git et GitHub · Vendredi 11 décembre 2026 · 19 h 00  
Prof. Abderrahman EL HISSE · LAB-NUMÉRIQUE-IA

Entrées · copie pédagogique, besoin précis, fichiers permis, critères, décision du pilote.  
Sorties possibles · constat en lecture seule, preuve locale avec commit, proposition de scénario S24.

```text
LIRE la racine, la branche, l’historique et le statut.
SI le dépôt ou l’index initial est inattendu
  ARRÊTER et faire préciser le périmètre.
FIN SI

CADRER le changement et écrire le contrôle attendu.
PRÉPARER la fiche de tâche. Utiliser une branche si le scénario le prévoit.
AUDITER l’identité, les données et les exclusions.

RÉPÉTER
  PRODUIRE le changement autorisé.
  TESTER et comparer attendu et observé.
  SI les tests réussissent et les chemins correspondent au périmètre
    INDEXER les chemins autorisés.
    RELIRE la liste et le contenu de tout l’index.
    CONTRÔLER le diff et les données exposables.
  FIN SI
  EN CAS d’écart, faire relire la correction et refaire les contrôles.
JUSQU’À tests conformes et index relu, ou arrêt décidé.

SI commit autorisé et sélection cohérente
  ENREGISTRER le commit local.
  VÉRIFIER identifiant, message, fichiers, historique et statut.
FIN SI
DOCUMENTER uniquement les actions réellement conduites et leurs résultats.

SI une collaboration distante est autorisée dans un atelier ultérieur
  VÉRIFIER dépôt, branche, droits et contenu des commits.
  PRÉPARER le push, puis la proposition de changement (Pull Request).
  RELIRE le diff et les contrôles.
  SI corrections demandées, reprendre le cycle local puis faire relire.
  SI revue approuvée et conditions de fusion remplies, intégrer.
  DOCUMENTER. Préparer une release si elle rend service aux utilisateurs.
FIN SI
TRAITER toute publication GitHub Pages comme une décision distincte.
```

Dans la démonstration, le cycle s’arrête après le contrôle du commit local et l’écriture du journal. Push, PR, fusion, release et publication relèvent de la lecture du cycle.
