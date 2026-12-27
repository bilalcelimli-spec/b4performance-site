{
// Bütün sayfalarda: telefondaki menü ve alttaki arama düğmesi.
const menu=document.querySelector('.menu'), ara=document.querySelector('.ara'), iletisim=document.getElementById('iletisim'), hero=document.querySelector('.hero');
if(menu){
 const kapat=()=>{menu.open=false};
 menu.addEventListener('click',e=>{if(e.target.closest('a'))kapat()});
 document.addEventListener('click',e=>{if(menu.open&&!menu.contains(e.target))kapat()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){kapat();menu.querySelector('summary').focus()}});
}
// Düğme yalnız çalışabildiği yerde görünür.
const yazdir=document.querySelector('.yazdir');
if(yazdir){yazdir.hidden=false;yazdir.onclick=()=>window.print()}
// Açılışın ve iletişim bölümünün kendi düğmeleri var; onlar görünürken alttaki düğme gizlenir.
if(ara&&'IntersectionObserver' in window){
 const gorunen=new Set(), izle=new IntersectionObserver(l=>{for(const x of l)gorunen[x.isIntersecting?'add':'delete'](x.target);ara.classList.toggle('yok',gorunen.size>0)});
 for(const e of [hero,iletisim]) if(e) izle.observe(e);
}
}
