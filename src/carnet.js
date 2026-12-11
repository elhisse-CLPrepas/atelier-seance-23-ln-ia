import { controles } from './pedagogie.js';

export const contexte = ['Démonstration observée','Essai local exécuté','Scénario préparé'];
export const statuts = ['NON EXÉCUTÉ', 'RÉUSSI', 'ÉCHEC'];
export const champs = [
  ['projet','Projet ou alias',220], ['racine','Racine ou alias de la copie',280],
  ['versionGit','Version Git',180], ['branche','Branche réelle',220],
  ['besoin','Besoin et fichier autorisé',1400], ['securite','Exclusions et observations de sécurité',1400],
  ['avant','État initial et commandes réellement menées',2600], ['attendu','Test et résultat attendu',1450],
  ['observe','Résultat réellement observé',1800], ['diff','Sélection et revue du diff indexé',2400],
  ['commit','Identifiant, message et fichiers du commit s’il existe',950], ['distant','Statut distant et décision éventuelle',1100],
  ['limites','Écarts, corrections et limites',1500], ['suite','Scénario S24 et contrôle prévu',1500],
  ['decision','Décision du pilote',1000],
];
export const chemins = {
  workflow:'06-workflows/initiation-git-github.md',
  preuve:'07-portfolio/preuve-23-git-github.md',
  scenario:'06-workflows/plan-workflow-S24.md',
};
const id = 'ln-ia-s23-carnet';
export function nouveau() {
  return {
    champs: Object.fromEntries(champs.map(([key]) => [key, ''])),
    contexte: '', resultat: 'NON EXÉCUTÉ',
    checks: Object.fromEntries(controles.map(([key]) => [key, false])),
  };
}
export const serialiser = (carnet) => JSON.stringify({ schema:id, version:1, carnet }, null, 2);
function cles(obj, attendues) {
  return obj && typeof obj === 'object' && !Array.isArray(obj) &&
    Object.keys(obj).length === attendues.length && attendues.every((key) => Object.hasOwn(obj,key));
}
export function importer(texte) {
  let doc;
  try { doc = JSON.parse(texte.replace(/^\uFEFF/,'')); }
  catch { throw new Error('JSON illisible.'); }
  if (!cles(doc,['schema','version','carnet']) || doc.schema !== id || doc.version !== 1) {
    throw new Error('Format ou version de carnet S23 inconnus.');
  }
  const c = doc.carnet;
  if (!cles(c,['champs','contexte','resultat','checks']) || !['',...contexte].includes(c.contexte) ||
      !statuts.includes(c.resultat) || !cles(c.champs,champs.map(([k]) => k)) ||
      !cles(c.checks,controles.map(([k]) => k))) throw new Error('Structure du carnet incorrecte.');
  for (const [key,label,max] of champs) {
    if (typeof c.champs[key] !== 'string' || c.champs[key].length > max) throw new Error('Champ invalide · ' + label);
  }
  if (Object.values(c.checks).some((x) => typeof x !== 'boolean')) throw new Error('Checklist invalide.');
  return c;
}

const echapper = (str) => (str.trim() || 'À compléter').replace(/[&<>]/g,(c) => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const sec = (titre, texte) => '## ' + titre + '\n\n' + echapper(texte);
export function pieces(carnet) {
  const c = carnet.champs;
  const header = 'LN-IA · Challenge 100 Jours · S23 · Brouillon à relire\n\nProjet · ' + echapper(c.projet) + '\n\nContexte · ' + echapper(carnet.contexte);
  const fichier = (name,titre,parts) => ({name,data:['# '+titre,header,...parts].join('\n\n')+'\n'});
  const workflow = fichier(chemins.workflow,'Initiation à Git et GitHub',[
    sec('Projet et besoin',c.besoin),sec('Racine, Git et branche',[c.racine,c.versionGit,c.branche].filter(Boolean).join('\n')),
    sec('Exclusions et périmètre de sécurité',c.securite),sec('État initial et commandes réellement exécutées',c.avant),
    sec('Sélection et revue de tout l’index',c.diff),sec('Décision de partage et statut constaté',c.distant),
  ]);
  const preuve = fichier(chemins.preuve,'Preuve 23 · Git et GitHub',[
    sec('Objectif',c.besoin),'[Consulter la fiche Git](../06-workflows/initiation-git-github.md)',
    sec('Test attendu',c.attendu),sec('Observation',c.observe),'Statut du contrôle · '+carnet.resultat,
    sec('Commit et fichiers',c.commit),sec('Statut distant',c.distant),
    '## Contrôles relus\n\n'+controles.map(([key,label]) => '- ['+(carnet.checks[key]?'x':' ')+'] '+label).join('\n'),
    sec('Limites et corrections',c.limites),sec('Décision humaine',c.decision),sec('Prochaine action',c.suite),
  ]);
  const scenario = fichier(chemins.scenario,'Préparation du workflow S24',[
    sec('Action courte, périmètre et contrôle prévu',c.suite),sec('Observations dont tenir compte',c.limites),
    sec('Critère d’acceptation',c.attendu),sec('Décision à confirmer',c.decision),
  ]);
  return [workflow,preuve,scenario];
}
