import vues from './diapositives.json';
import demo from './demo-observee.json';
import { champs, chemins, contexte, statuts } from './carnet.js';
import { affiches, algo, controles, espaces, etapes, flashcards, parcours, prompts, quiz, ressources, rubriques } from './pedagogie.js';

const esc = {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'};
export const h = (t) => String(t).replace(/[&<>"']/g,(c) => esc[c]);
const section = (titre,lead) => `<header class="page-header"><h1 tabindex="-1">${h(titre)}</h1><p>${h(lead)}</p></header>`;
const cadre = (titre,contenu) => `<section class="panel"><h2>${h(titre)}</h2>${contenu}</section>`;
const lien = (id,text,classe='button secondary') => `<a class="${classe}" href="#${id}">${h(text)}</a>`;
const fichier = (nom,libelle,classe='button secondary') => `<a class="${classe}" download href="./ressources/${nom}">${h(libelle)}</a>`;
const code = (str) => `<code>${h(str)}</code>`;
const pre = (str) => `<pre class="terminal" tabindex="0">${h(str)}</pre>`;
const ul = (entries) => `<ul>${entries.map((x) => `<li>${h(x)}</li>`).join('')}</ul>`;
const affiche = (id) => `<img class="poster" src="./assets/affiches/${h(id)}.png" alt="Affiche LN-IA · ${h(affiches.find(([x]) => x===id)[1])}" width="1024" height="1536">`;
const cycle = (classe='cycle-image') => `<img class="${classe}" src="./assets/cycle-fondamental-S23.png" width="1650" height="913" alt="Cycle en deux parties. En local, cadrer, créer une branche, produire, tester et committer. À distance après autorisation, partager puis faire relire, fusionner et documenter. Les tests et la revue peuvent renvoyer au travail.">`;

function tableau(nom,titres,rows) {
  return `<div class="table-scroll" tabindex="0" role="region" aria-label="${h(nom)}">
    <table><caption>${h(nom)}</caption><thead><tr>${titres.map((t) => `<th scope="col">${h(t)}</th>`).join('')}</tr></thead><tbody>
    ${rows.map(([title,...cells]) => `<tr><th scope="row">${h(title)}</th>${cells.map((x) => `<td>${h(x)}</td>`).join('')}</tr>`).join('')}
    </tbody></table></div>`;
}

function accueil() {
  return `<section class="hero hero-s23">
    <div class="hero-main">
      <p class="eyebrow">SÉANCE 23 · MODULE 06</p>
      <h1 tabindex="-1">Approfondir <em>Git et GitHub</em></h1>
      <p>Comprenez ce que Git conserve dans l’index et dans l’historique. Suivez un changement de README jusqu’à un commit local contrôlé, puis situez les décisions de partage.</p>
      <div class="actions">${lien('presentation','Commencer la présentation','button gold')}${lien('demonstration','Voir le workflow exécuté','button outline-inverse')}</div>
    </div>
    <a class="hero-poster" href="./assets/affiches/seance-23.png" aria-label="Voir l’affiche S23 en grand">${affiche('seance-23')}</a>
  </section>
  <dl class="facts">
    <div><dt>Date</dt><dd>Vendredi 11 décembre 2026</dd><small>19 h 00 · Heure de Marrakech</small></div>
    <div><dt>Durée</dt><dd>90 min + 30 min</dd><small>Approfondissement facultatif</small></div>
    <div><dt>Préparation</dt><dd>Copie du projet et traces S21–S22</dd><small>Git, VS Code ou le cas fictif fourni</small></div>
  </dl>
  <section class="panel guide-decouverte"><p class="eyebrow">LA BIBLIOTHÈQUE · LN-IA</p><h2>Un autre rythme pour comprendre.</h2><p>Installez-vous dans le guide des workflows : 30 chapitres, un sommaire, une recherche et un confort de lecture réglable. Du besoin à la preuve, avancez à votre rythme vers S24.</p><div class="actions"><a class="button primary" href="./ressources/guides/lecture-numerique.html">Ouvrir la lecture numérique →</a><small>Guide pratique V1 · À valider par le pilote · PDF de référence accessible</small></div></section>
  <div class="two-col">${cadre('De S22 à S23','<p>Retrouvez le dépôt et la preuve de S22. Le cas fictif montre comment clarifier le lancement du mini-site dans README.md.</p>')}
  ${cadre('À produire','<p>Une fiche Git et GitHub, une preuve 23 et un scénario court pour S24. Le carnet permet de garder les observations et d’exporter les pièces.</p>')}</div>
  ${cadre('Déroulé de la séance',`<ol class="timeline">${parcours.map(([t,n,d])=>`<li><time>${t}</time><div><strong>${h(n)}</strong><p>${h(d)}</p></div></li>`).join('')}</ol>`)}`;
}
function vue(data, i) {
  const lead = i===0 ? 'SÉANCE 23 · MODULE 06' : data.phase + ' · ' + data.temps;
  const media = data.affiche ? `<a class="vue-illustration" href="./assets/affiches/${data.affiche}.png">${affiche(data.affiche)}</a>` : data.type==='cycle' ? cycle('vue-cycle') : '';
  return `<article class="vue ${i===0?'cover-view':''} ${data.affiche?'vue-affiche':''} ${i>=18?'optional-view':''}" ${i?'hidden':''}>
    <div class="vue-texte"><p class="eyebrow vue-phase">${h(lead)}</p><h2>${h(data.titre)}</h2>
      <p class="vue-intro">${h(data.intro)}</p>
      ${data.type==='cycle'?media:''}
      <ul class="vue-points items-${data.points.length}">${data.points.map(([k,v])=>`<li><strong>${h(k)}</strong><p>${h(v)}</p></li>`).join('')}</ul>
      <p class="vue-action">${h(data.action)}</p>
    </div>
    ${data.affiche?media:''}
    <div class="vue-footer"><img src="./assets/logo-LN-IA.png" alt="LN-IA" width="78" height="39"><span>Challenge 100 Jours · Module 06</span><span>${i+1} / ${vues.length}</span></div>
  </article>`;
}
function presentation() {
  return section('Présentation','22 vues et notes du formateur pour le socle et l’approfondissement.')+`
    <div class="projection-controls print-hide">
      <div class="slide-move"><button id="prev" class="button secondary">← Précédente</button><button id="next" class="button primary">Suivante →</button></div>
      <div class="slide-progress"><output id="slide-num" aria-live="polite">Vue 1 / 22</output><progress id="progress" value="1" max="22" aria-label="Progression"></progress></div>
      <button id="projection" class="button secondary" aria-pressed="false">Mode projection</button>
    </div>
    <div id="vues">${vues.map(vue).join('')}</div>
    <div class="projection-options print-hide">
      <details class="panel" id="notes"><summary>Notes formateur</summary><div id="notes-content"></div></details>
      <details class="panel"><summary>Sommaire des vues</summary><ol class="slide-index">${vues.map((s,i)=>`<li>${lien('presentation/'+(i+1),s.titre,'')}</li>`).join('')}</ol></details>
    </div>
    <div class="actions print-hide">${fichier('S23-Presentation-LN-IA.pptx','PowerPoint') }${fichier('S23-Presentation-LN-IA.pdf','PDF à projeter')}<small>Clavier · ← et → · Début et Fin</small></div>`;
}
function methode() {
  return section('Méthode','Situez le changement, contrôlez l’index, puis décidez de la suite.')+`
    <div class="callout guide-callout"><div><strong>Guide Git, GitHub, VS Code et Codex</strong><p>Commencez au §4 pour les états Git et aux §6–8 pour les commandes et VS Code. Les §10 et §12 concernent un futur déploiement.</p></div>${fichier('guides/guide-git-github-pages-module06-reference.pdf','Télécharger le guide PDF','button primary')}</div>
    ${tableau('Les cinq espaces du projet',['Espace','Rôle','Contrôle ou action'],espaces)}
    ${cadre('Le cycle fondamental',cycle()+`<div class="actions">${fichier('Cycle-fondamental-S23.pdf','Organigramme PDF')}${fichier('Cycle-fondamental-S23.mmd','Source Mermaid')}</div>`)}
    ${tableau('Étapes et résultats attendus',['Étape','Action','Trace ou sortie'],etapes)}
    ${cadre('Algorithme de contrôle','<ol>'+algo.map((x)=>`<li>${h(x)}</li>`).join('')+'</ol>'+`<div class="actions">${fichier('Algorithme-Workflow-S23.md','Algorithme détaillé')}</div>`)}
    ${cadre('Fichiers déjà suivis et exclusions','<p>Un motif dans .gitignore s’applique aux chemins non suivis. Identifiez les fichiers déjà suivis et faites relire les risques avant toute opération. L’index entier se contrôle avec git diff --cached.</p>')}`;
}
const demoEtapes = [
  ['Cadrer', 'Besoin et périmètre', '<p>Le README du mini-site fictif donne une consigne vague. Clarifiez le lancement local et vérifiez les deux liens. Le fichier modifié est README.md. La branche de démonstration est '+code(demo.branche)+'.</p>'+pre(demo.initial)],
  ['Comparer', 'README avant et après', `<div class="two-col"><div><h3>État initial</h3>${pre(demo.avant)}</div><div><h3>État obtenu</h3>${pre(demo.apres)}</div></div>`],
  ['Tester', 'Attendus et résultats observés', tableau('Contrôles du dépôt fictif',['Attendu','Observé','Statut'],demo.controles.map(({attendu,observe,statut})=>[attendu,observe,statut]))+`<p>Les règles d’exclusion ont été vérifiées par ${code('git check-ignore -v')}. Le journal détaille les sorties.</p>${pre(demo.exclusions)}`],
  ['Indexer', 'Diff de travail et index complet', `<div class="two-col"><div><h3>Avant sélection · git diff</h3>${pre(demo.diff)}</div><div><h3>Après sélection · git diff --cached</h3>${pre(demo.index)}</div></div><p>La liste des chemins indexés retourne ${code('README.md')}. Dans cet essai, le même changement apparaît d’abord dans le diff de travail puis dans le diff indexé.</p>`],
  ['Prouver', 'Commit, historique et statut', `<p>Commit de démonstration ${code(demo.commit)} · ${h(demo.message)}</p>${pre(demo.historique+'\n'+demo.statut)}<p>${h(demo.distant)}.</p>`],
];
function demonstration() {
  return section('Démonstration','Cas fictif du Module 05 · clarifier le lancement dans README.md.')+`
    <div class="callout"><strong>Exécution réelle dans une copie fictive</strong><p>Le journal conserve les commandes, les tests de liens et le commit observés. Il permet de suivre et de rejouer l’exemple depuis VS Code.</p></div>
    <div class="actions demo-steps" aria-label="Étapes de la démonstration">${demoEtapes.map(([k],i)=>`<button class="button secondary demo-tab" data-demo="${i}" aria-pressed="${i===0}">${i+1}. ${k}</button>`).join('')}</div>
    ${demoEtapes.map(([,t,body],i)=>`<section class="panel" data-demo-panel="${i}" ${i?'hidden':''}><h2>${h(t)}</h2>${body}</section>`).join('')}
    ${cadre('Rejouer dans VS Code',`<p>Ouvrez le dossier du pack dans VS Code. Git et Node.js doivent être disponibles. Le script crée un nouveau dépôt fictif dans un dossier temporaire et affiche le chemin des journaux.</p>${pre('node demo/executer-workflow.mjs')}<div class="actions">${fichier('journal-workflow-S23.md','Journal d’exécution')}${fichier('journal-workflow-S23.json','Journal JSON')}</div>`)}`;
}

function select(label, id, options, blank=false) {
  return `<label>${h(label)}<select id="${id}" data-carnet>${blank?'<option value="">À compléter</option>':''}
    ${options.map((item)=>`<option>${h(item)}</option>`).join('')}</select></label>`;
}
function champ([id,label,len]) {
  const input = len>800 ? `<textarea rows="3" maxlength="${len}" id="${id}" data-carnet></textarea>` : `<input type="text" maxlength="${len}" id="${id}" data-carnet>`;
  return `<label>${h(label)}${input}</label>`;
}
function carnet() {
  return section('Carnet d’essai','Renseignez vos observations. Utilisez des alias et des chemins relatifs dès que possible.')+`
    <div class="save-bar print-hide"><div class="actions">
      <button id="save" class="button primary">Enregistrer localement</button><button class="button secondary" data-json>Télécharger le JSON</button><button id="choose-import" class="button secondary">Importer un JSON</button><input id="import" type="file" accept=".json,application/json" hidden>
    </div><p id="carnet-message" role="status" class="message">Saisie sauvegardée dans le navigateur quand le stockage est disponible.</p></div>
    ${cadre('Projet et périmètre',`<div class="input-grid two-inputs">${select('Contexte','contexte',contexte,true)}${champs.slice(0,6).map(champ).join('')}</div>`)}
    ${cadre('Contrôles et observations',`<div class="input-grid two-inputs">${champs.slice(6,14).map(champ).join('')}${select('Statut du contrôle','resultat',statuts)}</div>`)}
    <div class="actions">${lien('validation','Relire les critères','button primary')}${lien('portfolio','Exporter les pièces')}</div>`;
}
function promptsPage() {
  return section('Prompts','Adaptez les champs entre crochets à la copie et aux résultats constatés.')+`<p id="prompt-message" class="message" role="status"></p>
    ${prompts.map(([id,t,p],i)=>`<article class="panel prompt-panel"><div class="row-heading"><h2><span>${id}</span> ${h(t)}</h2><button class="button secondary small" data-copy="${i}">Copier</button></div><pre tabindex="0" id="prompt-${i}">${h(p)}</pre></article>`).join('')}<div class="actions">${fichier('S23-Prompts.md','Télécharger les prompts')}</div>`;
}
function flash() {
  return section('Flashcards','Essayez de définir le terme puis ouvrez sa carte.')+`<div class="card-grid">${flashcards.map(([q,a])=>`<details class="panel flashcard"><summary>${h(q)}</summary><p>${h(a)}</p></details>`).join('')}</div>`;
}
function questionnaire() {
  return section('Quiz','Dix questions de compréhension. La relecture des pièces guide la validation pédagogique.')+`
    <form id="quiz-form" class="stack">${quiz.map(([q,options],i)=>`<fieldset class="panel quiz-question">
      <legend>${i+1}. ${h(q)}</legend>${options.map((option,j)=>`<label class="choice"><input type="radio" name="q${i}" value="${j}">${h(option)}</label>`).join('')}
      <p id="feedback-${i}" class="inline-feedback" hidden></p></fieldset>`).join('')}
      <div class="actions"><button class="button primary" type="submit">Corriger le quiz</button><button class="button secondary" type="reset">Recommencer</button></div><p id="score" class="score" role="status" tabindex="-1"></p>
    </form>`;
}
function validation() {
  return section('Validation','Relisez les éléments observables et laissez le pilote renseigner sa décision.')+
    cadre('Checklist',`<div class="checks">${controles.map(([id,label])=>`<label class="choice"><input type="checkbox" data-check="${id}">${h(label)}</label>`).join('')}</div>`)+
    tableau('Critères qualitatifs',['Appréciation','Condition'],[
      ['À REPRENDRE','Racine, périmètre ou état Git incertain.'],
      ['EN PROGRESSION','Démarche comprise, contrôle ou preuve à compléter.'],
      ['PRÊT POUR VALIDATION HUMAINE','Faits, résultat observé et décision requise sont traçables.'],
    ])+cadre('Décision du pilote',champ(champs.at(-1)))+`<div class="actions">${lien('portfolio','Voir le portfolio','button primary')}${fichier('S23-Checklist.md','Télécharger la grille')}</div>`;
}
function portfolio() {
  return section('Portfolio','Exportez les deux pièces S23 et la fiche de préparation S24.')+`
    <div class="export-bar"><div><h2>ZIP du candidat</h2><p>Les fichiers reprennent les rubriques renseignées dans le carnet.</p></div><button class="button gold" id="export-zip">Télécharger le ZIP</button></div>
    ${[['Initiation Git et GitHub',chemins.workflow],['Preuve 23',chemins.preuve],['Préparation S24',chemins.scenario]].map(([title,path])=>`<article class="resource-row"><div><h2>${title}</h2>${code(path)}</div><button class="button secondary" data-export="${path}">Markdown</button></article>`).join('')}
    <div class="actions"><button class="button secondary" data-json>Sauvegarder le JSON</button>${lien('carnet','Retour au carnet')}</div>
    <p id="export-message" role="status" class="message"></p>`;
}
function ressourcesPage() {
  return section('Ressources','Les supports, le guide Git de référence et le journal sont disponibles dans le pack.')+
    ressources.map(([g,items])=>cadre(g,`<ul class="download-list">${items.map(([label,path,info])=>`<li><a class="download-item" download href="./ressources/${path}"><strong>${h(label)}</strong><small>${h(info)}</small><span aria-hidden="true">↓</span></a></li>`).join('')}</ul>`)).join('')+
    cadre('Affiches de la présentation',`<div class="posters-grid">${affiches.map(([id,label,desc])=>`<figure><a href="./assets/affiches/${id}.png" download>${affiche(id)}</a><figcaption><strong>${label}</strong><p>${h(desc)}</p></figcaption></figure>`).join('')}</div>`)+
    cadre('Passage vers S24','<p>Lundi 14 décembre 2026. Apportez votre copie, les traces du module et un changement ciblé dont vous pouvez décrire le test.</p>');
}
const renderers = [accueil,presentation,methode,demonstration,carnet,promptsPage,flash,questionnaire,validation,portfolio,ressourcesPage];

export function site() {
  return `<a class="skip-link" href="#contenu">Aller au contenu</a><header class="masthead">
    <a class="identity" href="#accueil"><img src="./assets/logo-LN-IA.png" alt="LN-IA" width="96" height="48"><span>Challenge 100 Jours<small>Automne 2026 · Module 06</small></span></a>
    <div class="mast-actions"><span class="mast-meta">Vendredi · 19 h 00</span>${fichier('S23-Kit-candidat.zip','Kit candidat ↓','button kit-link')}<button class="button secondary menu-button" id="menu" aria-controls="navigation" aria-expanded="false">Rubriques</button></div>
    </header><div class="shell"><aside class="sidebar"><nav id="navigation" aria-label="Rubriques">
    <p class="nav-label">ATELIER SÉANCE 23</p>${rubriques.map(([id,label])=>`<a href="#${id}" data-nav="${id}">${label}</a>`).join('')}
    </nav></aside><div class="body-column"><main id="contenu" tabindex="-1">
      ${rubriques.map(([id],i)=>`<section id="page-${id}" class="page" data-page="${id}" ${i?'hidden':''}>${renderers[i]()}</section>`).join('')}
    </main><footer class="site-footer"><span>Prof. Abderrahman EL HISSE · LAB-NUMÉRIQUE-IA</span><span>Challenge 100 Jours · Séance 23</span></footer></div></div>`;
}
