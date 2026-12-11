import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { chemins, importer, nouveau, pieces, serialiser } from '../src/carnet.js';
import { affiches, quiz, ressources, rubriques } from '../src/pedagogie.js';

const lire = (nom) => fs.readFile(new URL('../'+nom,import.meta.url));
assert.deepEqual(rubriques.map(([id])=>id),['accueil','presentation','methode','demonstration','carnet','prompts','flashcards','quiz','validation','portfolio','ressources']);
const vues=JSON.parse(await lire('src/diapositives.json'));
assert.equal(vues.length,22);
assert.ok(vues.every(({notes,source})=>notes.length&&source));
assert.equal(quiz.length,10);
const demo=JSON.parse(await lire('src/demo-observee.json'));
assert.equal(demo.statut,'## docs/lancement-readme');
assert.equal(demo.traces.find((x)=>x.commande==='git diff --cached --name-only').sortie,'README.md');
assert.equal(demo.traces.find((x)=>x.commande==='git remote -v').sortie,'');
assert.ok(demo.controles.every(({statut})=>statut==='RÉUSSI'));
for (const [,items] of ressources) {
  for (const [,file] of items) {
    const nominal=await lire('public/ressources/'+file);
    assert.ok(nominal.length && nominal.equals(await lire('dist/ressources/'+file)),file);
  }
}
for (const [id] of affiches) {
  assert.ok((await lire('public/assets/affiches/'+id+'.png')).equals(await lire('dist/assets/affiches/'+id+'.png')));
}
const portable=(await lire('dist/ouvrir-sans-installation.html')).toString();
const lecture=(await lire('dist/ressources/guides/lecture-numerique.html')).toString();
assert.equal((lecture.match(/<article id="chapitre-/g)||[]).length,30);
for (let i=1;i<=30;i++) assert.ok(lecture.includes(`href="#chapitre-${i}"`));
for (const nom of ['lecture-numerique.html','lecture.css','lecture.js']) {
  assert.ok((await lire('public/ressources/guides/'+nom)).equals(await lire('dist/ressources/guides/'+nom)));
}
assert.ok(!portable.includes('type="module"')&&portable.includes('./assets/logo-LN-IA.png'));
const carnet=nouveau();
carnet.champs.projet='<strong>cas pédagogique</strong>';
assert.deepEqual(importer(serialiser(carnet)),carnet);
assert.throws(()=>importer('{'));
assert.throws(()=>importer('{}'));
assert.throws(()=>importer(serialiser({...carnet,resultat:'INVALIDE'})));
assert.deepEqual(pieces(carnet).map(({name})=>name),Object.values(chemins));
assert.ok(pieces(carnet).every(({data})=>data.includes('&lt;strong&gt;')));
assert.equal(carnet.champs.decision,'');
console.log('RÉUSSI · Rubriques, vues, ressources, journal observé, schéma du carnet et chemins des pièces.');
