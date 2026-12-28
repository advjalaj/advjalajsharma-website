/* advjalajsharma.in: language switch, disclaimer, menu */
{
const $=i=>document.getElementById(i),root=document.documentElement,all=s=>[...document.querySelectorAll(s)];
const kind=document.body.dataset.page;
const save=l=>{try{localStorage.setItem('site-lang',l)}catch{}};
all('option[data-hi]').forEach(o=>o.dataset.en=o.textContent);
const setLang=l=>{root.dataset.lang=l;root.lang=l;
  all('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.set===l));
  all('option[data-hi]').forEach(o=>o.textContent=l==='hi'?o.dataset.hi:o.dataset.en)};
all('.lang button').forEach(b=>b.addEventListener('click',()=>{const l=b.dataset.set;save(l);
  /* the cheque bounce guide has a separate page in each language */
  if(kind==='cheque'&&l!==root.dataset.lang)location.href=l==='hi'?'cheque-bounce-kya-kare.html':'cheque-bounce-what-to-do.html';
  else setLang(l)}));
setLang(root.dataset.lang);

const gate=$('gate'),shut=ok=>{gate.hidden=ok;all('.behind').forEach(x=>x.inert=!ok)};
shut(root.classList.contains('ok'));
$('agree').addEventListener('click',()=>{shut(true);try{sessionStorage.setItem('disclaimer-ok','1')}catch{}});

const menu=o=>{$('nav').classList.toggle('open',o);$('menu').setAttribute('aria-expanded',o)};
$('menu').addEventListener('click',()=>menu(!$('nav').classList.contains('open')));
all('#nav a').forEach(a=>a.addEventListener('click',()=>menu(false)));

const about=()=>{if(location.hash==='#about'&&$('about-d'))$('about-d').open=true};
about();addEventListener('hashchange',about);
all('a[href="#about"]').forEach(a=>a.addEventListener('click',()=>$('about-d').open=true));

/* the volume that is opened becomes the head of the next page */
all('.book').forEach(a=>a.addEventListener('click',()=>{all('.book,main>.top').forEach(x=>x.style.viewTransitionName='none');a.style.viewTransitionName='vol'}));
addEventListener('pageshow',e=>{if(e.persisted)all('.book,main>.top').forEach(x=>x.style.viewTransitionName='')});
}
