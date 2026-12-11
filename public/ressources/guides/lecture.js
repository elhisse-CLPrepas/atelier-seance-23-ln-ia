const articles = [...document.querySelectorAll('article')];
const liens = [...document.querySelectorAll('nav a')];
const recherche = document.querySelector('#recherche');
const normaliser = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const textes = articles.map(a => normaliser(a.textContent));
function position(article) {
  const i = Number(article.dataset.index);
  document.querySelector('#position').textContent = `Chapitre ${i + 1} sur 30`;
  document.querySelector('#avance').value = i + 1;
  liens.forEach((a,j) => j === i ? a.setAttribute('aria-current','location') : a.removeAttribute('aria-current'));
}
const observateur = new IntersectionObserver(entries => {
  const visibles = entries.filter(e => e.isIntersecting);
  if (visibles.length) position(visibles[0].target);
}, {rootMargin:'-10% 0px -65% 0px'});
articles.forEach(a => observateur.observe(a));
function filtrer() {
  const mots = normaliser(recherche.value).trim().split(/\s+/).filter(Boolean);
  let total = 0;
  articles.forEach((a,i) => {
    const visible = mots.every(m => textes[i].includes(m));
    a.hidden = !visible; liens[i].hidden = !visible;
    total += Number(visible);
  });
  document.querySelector('#resultats').textContent = mots.length ? `${total} chapitre(s) trouvé(s)` : '30 chapitres · lecture libre';
  document.querySelector('#vide').hidden = total > 0;
}
recherche.addEventListener('input',filtrer);
function rejoindre() {
  const article = articles.find(a => '#' + a.id === location.hash);
  if (!article) return;
  if (article.hidden) {recherche.value='';filtrer();}
  position(article);
  article.focus({preventScroll:true});
  article.scrollIntoView({behavior:'auto',block:'start'});
}
window.addEventListener('hashchange',rejoindre);
for (const [id, classe] of [['taille','grand'],['ambiance','nuit']]) {
  const bouton = document.getElementById(id);
  try {document.body.classList.toggle(classe,localStorage.getItem('s23-lecture-'+classe)==='true');} catch {}
  bouton.setAttribute('aria-pressed',String(document.body.classList.contains(classe)));
  bouton.addEventListener('click',() => {
    const actif = document.body.classList.toggle(classe);
    bouton.setAttribute('aria-pressed',String(actif));
    try {localStorage.setItem('s23-lecture-'+classe,String(actif));} catch {}
  });
}
document.querySelector('#imprimer').addEventListener('click',() => window.print());
if (matchMedia('(max-width:620px)').matches) document.querySelector('#sommaire').open=false;
filtrer(); rejoindre();
