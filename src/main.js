import './style.css';
import vues from './diapositives.json';
import { importer, nouveau, pieces, serialiser } from './carnet.js';
import { prompts, quiz, rubriques } from './pedagogie.js';
import { h, site } from './pages.js';
import { createZip } from './zip.js';

const root = document.querySelector('#app');
root.innerHTML = site();
const el = (id) => document.getElementById(id);
const cle = 'ln-ia-s23-carnet-v1';
let carnet = nouveau();
let page = '';
let indice = 0;
const nav = root.querySelector('nav');
const elements = [...el('vues').children];

function message(id, texte, etat='') {
  const cible = el(id);
  if (cible.textContent !== texte) cible.textContent = texte;
  cible.dataset.type = etat;
}
function sauver() {
  try {
    localStorage.setItem(cle,serialiser(carnet));
    message('carnet-message','Carnet enregistré dans ce navigateur.');
    return true;
  } catch {
    message('carnet-message','Stockage indisponible. Téléchargez une copie JSON de votre travail.','notice');
    return false;
  }
}
try {
  const stock = localStorage.getItem(cle);
  if (stock) {
    carnet = importer(stock);
    message('carnet-message','Carnet local repris.');
  }
} catch {
  message('carnet-message','Reprise locale indisponible. Importez votre sauvegarde JSON.','notice');
}
function appliquer() {
  for (const champ of root.querySelectorAll('[data-carnet]')) {
    champ.value = Object.hasOwn(carnet.champs,champ.id) ? carnet.champs[champ.id] : carnet[champ.id];
  }
  for (const item of root.querySelectorAll('[data-check]')) item.checked = carnet.checks[item.dataset.check];
}
function aDuContenu() {
  return carnet.contexte || carnet.resultat !== 'NON EXÉCUTÉ' ||
    Object.values(carnet.champs).some((x)=>x.trim()) || Object.values(carnet.checks).some(Boolean);
}
el('import').addEventListener('change',async (event)=>{
  const fichier = event.target.files[0];
  event.target.value = '';
  if (!fichier) return;
  try {
    if (fichier.size>700000) throw new Error('Le carnet dépasse la taille permise.');
    const prochain = importer(await fichier.text());
    if (aDuContenu() && !confirm('Remplacer le carnet affiché par ce fichier JSON ?')) return;
    carnet = prochain;
    appliquer();
    if (sauver()) message('carnet-message','Carnet JSON importé et enregistré.');
  } catch (error) {
    message('carnet-message','Import refusé. '+error.message,'error');
  }
});
root.addEventListener('input',({target})=>{
  if (target.hasAttribute('data-carnet')) {
    if (Object.hasOwn(carnet.champs,target.id)) carnet.champs[target.id] = target.value;
    else carnet[target.id] = target.value;
    sauver();
  } else if (target.hasAttribute('data-check')) {
    carnet.checks[target.dataset.check] = target.checked;
    sauver();
  }
});

function telecharger(name,blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),30000);
}
function afficherVue(position,update=false) {
  indice = Math.max(0,Math.min(vues.length-1,position));
  for (const [i,article] of elements.entries()) article.hidden = i!==indice;
  el('prev').disabled = indice===0;
  el('next').disabled = indice===vues.length-1;
  el('slide-num').textContent = `Vue ${indice+1} / ${vues.length}`;
  el('progress').value = indice+1;
  const vue = vues[indice];
  el('notes-content').innerHTML = `<p>${h(vue.temps)} · ${h(vue.phase)}</p><ul>${vue.notes.map((n)=>`<li>${h(n)}</li>`).join('')}</ul><small>Source · ${h(vue.source)}</small>`;
  if (update) history.replaceState(null,'', '#presentation/'+(indice+1));
}
function projection(active) {
  document.body.classList.toggle('projection-mode',active);
  el('projection').setAttribute('aria-pressed',String(active));
  el('projection').textContent = active ? 'Quitter la projection' : 'Mode projection';
}
function menu(active) {
  nav.classList.toggle('open',active);
  el('menu').setAttribute('aria-expanded',String(active));
}
function afficherPage(focus) {
  const [id,num] = location.hash.slice(1).split('/');
  const [r,label] = rubriques.find(([key])=>key===id) ?? rubriques[0];
  const change = page!==r;
  page = r;
  root.querySelectorAll('[data-page]').forEach((e)=>{e.hidden=e.dataset.page!==r;});
  nav.querySelectorAll('[data-nav]').forEach((a)=>{
    if (a.dataset.nav===r) a.setAttribute('aria-current','page'); else a.removeAttribute('aria-current');
  });
  document.body.dataset.view = r;
  document.title = label+' · Atelier S23 | LN-IA';
  menu(false);
  if (r==='presentation') afficherVue(/^\d+$/.test(num??'')?Number(num)-1:0);
  else projection(false);
  if (focus && change) {
    window.scrollTo(0,0);
    el('page-'+r).querySelector('h1').focus({preventScroll:true});
  }
}
async function copier(i,button) {
  try {
    await navigator.clipboard.writeText(prompts[i][2]);
    button.textContent = 'Copié';
    message('prompt-message','Prompt '+prompts[i][0]+' copié.');
    setTimeout(()=>{button.textContent='Copier';},1800);
  } catch {
    const texte = el('prompt-'+i);
    texte.focus();
    window.getSelection()?.selectAllChildren(texte);
    message('prompt-message','Texte sélectionné. Copiez avec Ctrl+C ou Cmd+C.','notice');
  }
}
root.querySelector('.skip-link').addEventListener('click',(e)=>{e.preventDefault();el('contenu').focus();});
nav.addEventListener('click',(e)=>{
  if (e.target.closest('[data-nav]')?.dataset.nav===page && nav.classList.contains('open')) {
    menu(false);
    el('page-'+page).querySelector('h1').focus();
  }
});
root.addEventListener('click',(event)=>{
  const bouton=event.target.closest('button');
  if (!bouton) return;
  const d=bouton.dataset;
  if (bouton.hasAttribute('data-json')) {
    telecharger('carnet-S23.json', new Blob([serialiser(carnet)], {type:'application/json;charset=utf-8'}));
  } else if (d.export) {
    const fichier=pieces(carnet).find(({name})=>name===d.export);
    telecharger(fichier.name.split('/').at(-1),new Blob([fichier.data],{type:'text/markdown;charset=utf-8'}));
    message('export-message','Téléchargement Markdown lancé.');
  } else if (d.copy!==undefined) {
    void copier(Number(d.copy),bouton);
  } else if (d.demo!==undefined) {
    root.querySelectorAll('[data-demo]').forEach((e)=>e.setAttribute('aria-pressed',String(e===bouton)));
    root.querySelectorAll('[data-demo-panel]').forEach((e)=>{e.hidden=e.dataset.demoPanel!==d.demo;});
  } else {
    switch (bouton.id) {
      case 'menu':menu(!nav.classList.contains('open'));break;
      case 'prev':afficherVue(indice-1,true);break;
      case 'next':afficherVue(indice+1,true);break;
      case 'projection':projection(!document.body.classList.contains('projection-mode'));window.scrollTo(0,0);break;
      case 'save':sauver();break;
      case 'choose-import':el('import').click();break;
      case 'export-zip':
        telecharger('S23-Travaux-candidat.zip',createZip(pieces(carnet)));
        message('export-message','Téléchargement du ZIP lancé. Trois pièces Markdown.');
        break;
    }
  }
});
window.addEventListener('hashchange',()=>afficherPage(true));
window.addEventListener('keydown',(event)=>{
  if (event.key==='Escape' && nav.classList.contains('open')) { menu(false);el('menu').focus();return; }
  if (event.key==='Escape' && document.body.classList.contains('projection-mode')) { projection(false);el('projection').focus();return; }
  if (page!=='presentation'||event.altKey||event.metaKey||event.ctrlKey||event.target.closest?.('input, textarea, select, #notes')) return;
  const touches={ArrowLeft:indice-1,ArrowRight:indice+1,Home:0,End:vues.length-1};
  if (Object.hasOwn(touches,event.key)) {event.preventDefault();afficherVue(touches[event.key],true);}
});
const formulaire=el('quiz-form');
formulaire.addEventListener('submit',(event)=>{
  event.preventDefault();
  const data=new FormData(formulaire);
  let score=0;
  quiz.forEach(([,options,attendu,explication],i)=>{
    const réponse=data.get('q'+i);
    const bon=réponse!==null&&Number(réponse)===attendu;
    score+=Number(bon);
    const retour=el('feedback-'+i);
    retour.textContent=(bon?'Correct. ':réponse===null?'Sans réponse. ':'À revoir. ')+options[attendu]+'. '+explication;
    retour.dataset.type=bon?'ok':'notice';retour.hidden=false;
  });
  el('score').textContent='Score · '+score+' / '+quiz.length;
  el('score').focus();
});
formulaire.addEventListener('reset',()=>{
  formulaire.querySelectorAll('.inline-feedback').forEach((e)=>{e.hidden=true;});
  el('score').textContent='';
});
appliquer();
afficherPage(false);
