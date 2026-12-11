import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const source = path.dirname(fileURLToPath(import.meta.url));
const sortie = path.resolve(process.argv[2] ?? os.tmpdir());
await fs.mkdir(sortie, { recursive: true });
const dossier = await fs.mkdtemp(path.join(sortie, 'ln-ia-s23-'));
const repo = path.join(dossier, 'copie-pedagogique');
await fs.cp(path.join(source, 'copie-pedagogique'), repo, { recursive: true });
await fs.copyFile(path.join(source, 'regles-exclusion.txt'), path.join(repo, '.gitignore'));

const env = Object.fromEntries(Object.entries(process.env).filter(([cle]) => !cle.startsWith('GIT_')));
Object.assign(env, {
  GIT_CONFIG_NOSYSTEM: '1',
  GIT_CONFIG_GLOBAL: path.join(dossier, 'git-config-neutre'),
  GIT_TERMINAL_PROMPT: '0',
  LC_ALL: 'C',
});
const traces = [];
let phase = 'Préparer le dépôt fictif';
function git(...args) {
  const sortieGit = spawnSync('git', args, { cwd: repo, env, encoding: 'utf8', windowsHide: true });
  const texte = sortieGit.stdout?.trimEnd() ?? '';
  const erreur = sortieGit.stderr?.trimEnd() ?? '';
  traces.push({ phase, commande: 'git ' + args.map((arg) => arg.includes(' ') ? JSON.stringify(arg) : arg).join(' '),
    code: sortieGit.status, sortie: texte.split(repo).join('<copie-pedagogique>'),
    diagnostic: erreur.split(repo).join('<copie-pedagogique>') });
  if (sortieGit.error) throw sortieGit.error;
  if (sortieGit.status !== 0) throw new Error('Commande Git en échec. ' + erreur);
  return texte;
}

const version = git('--version');
git('init', '--initial-branch=main', '--template=');
git('config', '--local', 'user.name', 'Démo LN-IA');
git('config', '--local', 'user.email', 'demo-ln-ia@example.invalid');
git('config', '--local', 'core.autocrlf', 'false');
git('add', '--', '.gitignore', 'README.md', 'index.html', 'assets/theme.css');
git('commit', '-m', 'Créer la copie pédagogique de départ');

phase = 'Observer et cadrer';
assert.equal(await fs.realpath(git('rev-parse', '--show-toplevel')), await fs.realpath(repo));
assert.equal(git('status', '--short'), '');
const initial = git('log', '--oneline', '-n', '3');
const exclusions = git('check-ignore', '-v', '--', '.env', 'node_modules/demo', 'cle.key');
assert.equal(exclusions.split('\n').length, 3);
const branche = 'docs/lancement-readme';
git('switch', '-c', branche);

phase = 'Produire et tester';
const avant = await fs.readFile(path.join(repo, 'README.md'), 'utf8');
const cible = await fs.readFile(path.join(source, 'README-cible.md'), 'utf8');
await fs.writeFile(path.join(repo, 'README.md'), cible);
const fichiers = ['index.html', 'assets/theme.css'];
const attendus = [/\[index\.html\]\(index\.html\)/, /\[assets\/theme\.css\]\(assets\/theme\.css\)/];
const controles = [];
for (const [i, fichier] of fichiers.entries()) {
  assert.match(cible, attendus[i]);
  assert.ok((await fs.stat(path.join(repo, fichier))).isFile());
  controles.push({ attendu: 'Lien relatif vers ' + fichier, observe: 'Lien présent dans README.md et fichier cible accessible.', statut: 'RÉUSSI' });
}
assert.equal(git('status', '--short'), ' M README.md');
const diff = git('diff', '--', 'README.md');
git('diff', '--check');

phase = 'Indexer et relire';
git('add', '--', 'README.md');
assert.equal(git('diff', '--cached', '--name-only'), 'README.md');
const index = git('diff', '--cached');
assert.ok(index.includes('diff --git a/README.md b/README.md'));
assert.equal(git('diff', '--', 'README.md'), '');
git('diff', '--cached', '--check');
assert.equal(git('status', '--short'), 'M  README.md');
controles.push({ attendu: 'Index limité à README.md', observe: 'README.md est le seul chemin indexé. Les deux contrôles diff --check passent.', statut: 'RÉUSSI' });

phase = 'Enregistrer et prouver';
const message = 'Clarifier le lancement local du mini-site';
git('commit', '-m', message);
const commit = git('rev-parse', '--short', 'HEAD');
const fichiersCommit = git('show', '--format=', '--name-only', 'HEAD').trim();
assert.equal(fichiersCommit, 'README.md');
const historique = git('log', '--oneline', '--decorate', '-n', '3');
const statut = git('status', '--short', '--branch');
assert.equal(statut, '## ' + branche);
const distant = git('remote', '-v');
assert.equal(distant, '');
controles.push({ attendu: 'Un commit lisible et un dossier propre', observe: 'Commit ' + commit + ' contrôlé. Seule la branche figure dans git status.', statut: 'RÉUSSI' });

const preuve = {
  nature: 'Démonstration exécutée dans un nouveau dépôt fictif et isolé', version, branche, avant, apres: cible,
  exclusions, diff, index, initial, commit, message, historique, statut, controles, traces,
  distant: 'NON EXÉCUTÉ · aucun remote configuré',
  decision: 'Contrôles techniques de la démonstration. Validation pédagogique à renseigner par le pilote.',
};
const json = JSON.stringify(preuve, null, 2) + '\n';
await fs.writeFile(path.join(dossier, 'journal-workflow-S23.json'), json);
const md = [
  '# Journal d’exécution · démonstration S23', preuve.nature + '.', 'Cas fictif Module 05. Projet du candidat conservé hors de cette exécution.',
  '## Résultats', ...controles.map((item) => '- ' + item.statut + ' · ' + item.attendu + ' · ' + item.observe),
  '## Historique', '~~~text\n' + historique + '\n~~~', '## Statut', '~~~text\n' + statut + '\n~~~',
  'Distant · ' + preuve.distant, '## Traces de commandes',
  ...traces.map((item) => '**' + item.phase + '**\n\n~~~text\n' + item.commande + '\n' + (item.sortie || '(sortie vide)') + '\n~~~'),
  preuve.decision,
].join('\n\n');
await fs.writeFile(path.join(dossier, 'journal-workflow-S23.md'), md + '\n');
console.log(dossier);
