import fs from 'node:fs/promises';
import { marked } from 'marked';

const dossier = new URL('../public/ressources/guides/', import.meta.url);
const source = 'GUIDE-WORKFLOWS-PRATIQUE-MODULE-06-SEANCE-23-V1-A-VALIDER.md';
const texte = await fs.readFile(new URL(source, dossier), 'utf8');
const chapitres = texte.split(/^# /m).filter(Boolean).map((partie, i) => {
  const [titre, ...lignes] = partie.split('\n');
  return { titre: titre.trim(), id: `chapitre-${i + 1}`, html: marked.parse(lignes.join('\n')) };
});
if (chapitres.length !== 30) throw new Error('Le guide doit contenir 30 chapitres.');
const echapper = (s) => s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
await fs.writeFile(new URL('lecture-numerique.html', dossier), `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Le guide des workflows · Lecture numérique LN-IA</title><link rel="stylesheet" href="lecture.css"></head>
<body><a class="skip" href="#lecture">Aller à la lecture</a>
<header class="entete"><a href="../../index.html#accueil" class="retour">← Atelier S23</a><span>LA BIBLIOTHÈQUE · LN-IA</span><a href="guide-git-github-pages-module06-reference.pdf">Guide de référence PDF ↗</a></header>
<section class="couverture"><div><p class="surtitre">MODULE 06 / COMPRENDRE & APPROFONDIR</p><h1>Le guide des<br><em>workflows pratiques.</em></h1><p class="intro">Du besoin à la preuve, comprendre le chemin d’un projet avec Git et GitHub.</p><p class="signature">Prof. Abderrahman EL HISSE · LAB-NUMÉRIQUE-IA</p><a class="bouton" href="#chapitre-1">Entrer dans le guide ↓</a></div><div class="motif" aria-hidden="true"><span>01 / COMPRENDRE</span><strong>Idée<br>Action<br>Contrôle<br>Preuve.</strong><span>S21 → S22 → S23 → S24</span></div></section>
<div class="cadre-statut"><strong>Édition de lecture · 30 chapitres · V1 à valider</strong><p>Texte du guide pratique fourni, conservé intégralement. En S23, les actions distantes sont étudiées ; leur exécution exige un mandat distinct. La validation pédagogique revient au pilote.</p></div>
<div class="bibliotheque"><aside><details open id="sommaire"><summary>Explorer le guide</summary><label for="recherche">Rechercher un chapitre ou un mot</label><input id="recherche" type="search" placeholder="Ex. index, preuve, branche…"><p id="resultats" role="status"></p><nav aria-label="Chapitres du guide">${chapitres.map(c => `<a href="#${c.id}">${echapper(c.titre)}</a>`).join('')}</nav><p><a href="${source}" download>Texte source Markdown ↓</a></p></details></aside>
<main id="lecture"><div class="outils"><span id="position" role="status">Chapitre 1 sur 30</span><div><button id="taille" aria-pressed="false">Texte A+</button><button id="ambiance" aria-pressed="false">Lecture de nuit</button><button id="imprimer">Imprimer</button></div></div><progress id="avance" max="30" value="1" aria-label="Progression dans les chapitres"></progress>
${chapitres.map((c,i) => `<article id="${c.id}" tabindex="-1" data-index="${i}"><p class="surtitre">LE GUIDE / ${String(i+1).padStart(2,'0')}</p><h2>${echapper(c.titre)}</h2><div class="texte">${c.html}</div><footer class="pagination">${i ? `<a href="#${chapitres[i-1].id}">← Chapitre précédent</a>` : '<span>Début du guide</span>'}${i < 29 ? `<a href="#${chapitres[i+1].id}">Chapitre suivant →</a>` : '<a href="../../index.html#accueil">Revenir à l’atelier →</a>'}</footer></article>`).join('')}
<p id="vide" hidden>Aucun chapitre ne correspond. Essayez un autre mot.</p></main></div>
<footer class="pied">Collection LAB-NUMÉRIQUE-IA · Module 06 · Lecture numérique S23<br><a href="#">Retour à la couverture ↑</a></footer><script src="lecture.js"></script></body></html>`);
console.log('Lecture numérique : 30 chapitres générés depuis le guide source.');
