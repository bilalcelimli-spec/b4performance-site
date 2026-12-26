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

const V=window.VERI;
if(V){
 say('n-test',V.test); say('n-video',V.video); say('q-video',V.video); say('n-brans',V.branslar.length);
 const show=s=>{
  $('tests').replaceChildren(...s.testler.map(x=>{const li=document.createElement('li'),b=document.createElement('b'),p=document.createElement('span');b.textContent=x.ad;if(x.video){const m=document.createElement('em');m.textContent='Videodan';b.append(m)}p.textContent=x.neden;li.append(b,p);return li}));
  say('more',`${s.ad} listesinde toplam ${s.toplam} test var; burada başlangıç için önerilen ${s.testler.length} test görünüyor.`);
  for(const b of $('pick').children) b.setAttribute('aria-pressed',b.textContent===s.ad);
 };
 for(const s of V.branslar){const b=document.createElement('button');b.type='button';b.textContent=s.ad;b.onclick=()=>show(s);$('pick').append(b)}
 show(V.branslar[0]);
}
}
