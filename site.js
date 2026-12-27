{
const $=id=>document.getElementById(id), say=(id,s)=>{$(id).textContent=s}, tr=(n,d)=>n.toLocaleString('tr-TR',{minimumFractionDigits:d,maximumFractionDigits:d});
// Uygulamadaki src/core/jump.ts ile aynı: h = g·t²/8, hata = g·t/4 · 1/kare hızı
const G=9.80665; let fps=240;
const draw=()=>{
 const t=+$('t').value, h=G*t*t/8*100, e=G*t/4/fps*100, x=v=>Math.max(0,Math.min(100,v/70*100));
 say('h',tr(h,1)+' cm'); say('e','hata payı ±'+tr(e,1)+' cm'); say('tv',tr(t,2)+' sn');
 $('t').setAttribute('aria-valuetext',tr(t,2)+' saniye');
 $('bar').style.left=x(h-e)+'%'; $('bar').style.width=x(h+e)-x(h-e)+'%'; $('pin').style.left=x(h)+'%';
 say('say',e<1?'Kareden gelen hata küçük. Geriye sporcunun kendi oynaması kalır; onu uygulama denemelerden hesaplar.':'Bu çekimde '+tr(2*e,1)+' cm genişliğinde bir aralık var. Küçük gelişimler içinde kaybolur.');
 for(const b of $('fps').children) b.setAttribute('aria-pressed',+b.value===fps);
};
for(const f of [30,60,120,240]){const b=document.createElement('button');b.type='button';b.value=f;b.textContent=f;b.onclick=()=>{fps=f;draw()};$('fps').append(b)}
$('t').oninput=draw; draw();

// Örnek sıçrama: karşı hareketli sıçramanın yandan çizimi. Uçuş 0,50 sn, yükseklik h = g·t²/8 = 30,6 cm.
const S=$('sahne'), YER=392, UYLUK=74, BALDIR=74, GOVDE=98, KALKIS=120, UCUS=120, YUK=57;
const ara=(k,f)=>{let i=0;while(i<k.length-2&&f>k[i+1][0])i++;const [a,...p]=k[i],[b,...q]=k[i+1],u=Math.max(0,Math.min(1,(f-a)/(b-a))),e=u*u*(3-2*u);return p.map((v,j)=>v+(q[j]-v)*e)};
// İki kemiğin ortadaki eklemi; yon: dizin öne, dirseğin arkaya bükülmesi.
const bukum=(a,b,l,m,yon)=>{const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.min(Math.hypot(dx,dy),l+m-.1),c=(l*l-m*m+d*d)/(2*d),h=Math.sqrt(Math.max(0,l*l-c*c));return [a[0]+dx*c/d+yon*dy*h/d,a[1]+dy*c/d-yon*dx*h/d]};
const poz=f=>{
 const ucus=f>=KALKIS&&f<=KALKIS+UCUS, u=(f-KALKIS)/UCUS, z=ucus?YUK*4*u*(1-u):0;
 // kare, kalça x, kalça y, gövde açısı, bilek y
 const [kx,ky,ac,by]=ara([[0,170,236,2,382],[70,142,300,38,382],[KALKIS,172,226,5,372],[KALKIS+UCUS,172,226,5,372],[275,150,282,28,382],[330,170,236,2,382]],f);
 const r=ac*Math.PI/180, kalca=[kx,ky-z], omuz=[kx+Math.sin(r)*GOVDE,ky-z-Math.cos(r)*GOVDE], bilek=[172,by-z];
 const el=[kalca[0]+3,kalca[1]-10], bas=[omuz[0]+Math.sin(r)*36+4,omuz[1]-Math.cos(r)*36];
 return {kalca,omuz,bilek,bas,el,diz:bukum(kalca,bilek,UYLUK,BALDIR,1),dirsek:bukum(omuz,el,54,50,-1),burun:[bilek[0]+30,Math.min(YER-3,bilek[1]+(by<380?17:7))]};
};
const yol=(...p)=>'M'+p.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L'), nk=(p,r)=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${r}"/>`, kay=(p,x)=>[p[0]+x,p[1]-2];
let kare=190, son=0;
const ciz=()=>{
 const p=poz(kare), u=(kare-KALKIS)/UCUS, y0=poz(KALKIS).kalca[1], tepe=y0-YUK;
 const uzak=[p.omuz,p.dirsek,p.el].map(q=>kay(q,-15)), uzakB=[p.kalca,p.diz,p.bilek,p.burun].map(q=>kay(q,-15));
 let iz='';
 if(u>0){
  const n=[];for(let f=KALKIS;f<=Math.min(kare,KALKIS+UCUS);f+=4)n.push(poz(f).kalca); if(u<1)n.push(p.kalca);
  iz=`<g stroke="#ffd34d" fill="none"><path d="M96 ${y0}H262" stroke-width="2" stroke-dasharray="6 5"/><path d="${n.length>1?yol(...n):''}" stroke-width="4" stroke-linecap="round"/>${u>=.5?`<path d="M96 ${tepe}H262" stroke-width="2" stroke-dasharray="6 5"/><path d="M250 ${y0}V${tepe}" stroke-width="2.5"/>`:''}</g>${u>=.5?`<rect x="264" y="${tepe-17}" width="86" height="34" rx="8" fill="#010208"/><text x="307" y="${tepe+7}" text-anchor="middle" font-size="20" font-weight="800" fill="#ffd34d">30,6 cm</text>`:''}`;
 }
 S.innerHTML=`<ellipse cx="180" cy="${YER+8}" rx="${(74-26*Math.max(0,(YER-10-p.bilek[1])/70)).toFixed(0)}" ry="7" fill="#010208" opacity=".55"/><path d="M-300 ${YER+6}H660" stroke="#2b5597" stroke-width="2"/>
 <g fill="none" stroke-linecap="round" stroke-linejoin="round"><g stroke="#17386c"><path d="${yol(...uzakB.slice(0,3))}" stroke-width="27"/><path d="${yol(uzakB[2],uzakB[3])}" stroke-width="13"/><path d="${yol(...uzak)}" stroke-width="16"/></g>
 <path d="${yol(...uzakB.slice(0,3))}" stroke="#5cc8ff" stroke-width="3"/><path d="${yol(...uzak)}" stroke="#5cc8ff" stroke-width="3"/>
 <g stroke="#28549a"><path d="${yol(p.kalca,p.diz,p.bilek)}" stroke-width="30"/><path d="${yol(p.bilek,p.burun)}" stroke-width="14"/><path d="${yol(p.omuz,p.kalca)}" stroke-width="42"/><path d="${yol(p.omuz,p.bas)}" stroke-width="17"/></g></g>
 <ellipse cx="${p.bas[0].toFixed(1)}" cy="${(p.bas[1]-8).toFixed(1)}" rx="19" ry="23" fill="#28549a"/>
 <path d="${yol(p.omuz,p.dirsek,p.el)}" fill="none" stroke="#356ab8" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>
 <g fill="none" stroke-width="3.5" stroke-linecap="round"><path d="${yol(p.bas,p.omuz,p.kalca)}" stroke="#fff"/><path d="${yol(p.omuz,p.dirsek,p.el)}M${yol(p.kalca,p.diz,p.bilek).slice(1)}" stroke="#a8e61d"/></g>
 <g fill="#a8e61d">${[p.dirsek,p.el,p.diz,p.bilek].map(q=>nk(q,5.5)).join('')}</g><g fill="#fff">${[p.bas,p.omuz,p.kalca].map(q=>nk(q,5.5)).join('')}</g>${iz}`;
 const sn=Math.max(0,Math.min(1,u))*.5;
 say('an',u<=0?'Yerde':u>=1?'Havada 0,50 sn':'Havada '+tr(sn,2)+' sn'); $('kare').value=kare; $('kare').setAttribute('aria-valuetext',$('an').textContent);
};
const dur=()=>{cancelAnimationFrame(son);son=0;say('oynat','Oynat')};
$('kare').oninput=e=>{dur();kare=+e.target.value;ciz()};
$('oynat').onclick=()=>{
 if(son)return dur(); say('oynat','Durdur'); if(kare>=330)kare=0; let once=0;
 // Uçuş 120 karedir; saniyede 96 kare ilerler, yani gerçek hızın yaklaşık 0,4 katı.
 son=requestAnimationFrame(function adim(t){if(once)kare=Math.min(330,kare+(t-once)*.096);once=t;ciz();if(kare<330)son=requestAnimationFrame(adim);else dur()});
};
ciz();

const V=window.VERI;
if(V){
 const show=s=>{
  $('tests').replaceChildren(...s.testler.map(x=>{const li=document.createElement('li'),b=document.createElement('b'),p=document.createElement('span');b.textContent=x.ad;if(x.video){const m=document.createElement('em');m.textContent='Videodan';b.append(m)}p.textContent=x.neden;li.append(b,p);return li}));
  say('more',`${s.ad} listesinde toplam ${s.toplam} test var.`);
  $('brans-git').href=s.yol; say('brans-git',s.ad+' testlerinin tamamı');
  for(const b of $('pick').children) b.setAttribute('aria-pressed',b.textContent===s.ad);
 };
 for(const s of V.branslar){const b=document.createElement('button');b.type='button';b.textContent=s.ad;b.onclick=()=>show(s);$('pick').append(b)}
 show(V.branslar[0]);
}
}
