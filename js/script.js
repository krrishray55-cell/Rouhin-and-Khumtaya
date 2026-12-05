/* Opening envelope: seal, flap, card, then fade into the landing page */
(() => {
const b=document.body,$=id=>document.getElementById(id);
if('scrollRestoration' in history)history.scrollRestoration='manual';
scrollTo(0,0);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(matchMedia('(hover: none)').matches)$('tap').textContent='Tap to open';
const later=[...document.querySelectorAll('[data-inert]'),document.querySelector('footer')];
later.forEach(e=>e.inert=true);

/* wax seal outline: a slightly uneven circle with two small drips */
let seed=11;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const pts=[];
for(let i=0;i<30;i++){const a=i/30*Math.PI*2;let r=44+rnd()*3.2;if(i===7||i===19)r+=3.5;pts.push([50+Math.cos(a)*r,50+Math.sin(a)*r])}
const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2],f=n=>n.toFixed(2);
let d='M'+mid(pts[pts.length-1],pts[0]).map(f).join(' ');
pts.forEach((p,i)=>{const m=mid(p,pts[(i+1)%pts.length]);d+=`Q${f(p[0])} ${f(p[1])} ${f(m[0])} ${f(m[1])}`});
$('blob').setAttribute('d',d+'Z');

/* opening sequence: seal, flap, card, then the welcome screen fades into the landing page */
let opened=false;
const open=()=>{
  if(opened)return;opened=true;
  const end=reduce?500:3900;
  const steps=reduce?[[0,'s-open s-flapped s-rise s-fade'],[400,'s-done']]:[[0,'s-open'],[780,'s-flapped'],[1300,'s-rise'],[2600,'s-fade'],[end,'s-done']];
  steps.forEach(([t,c])=>setTimeout(()=>b.classList.add(...c.split(' ')),t));
  setTimeout(()=>{later.forEach(e=>e.inert=false);b.classList.remove('locked');$('home-title').focus({preventScroll:true})},end);
};
$('opener').addEventListener('click',open);
$('tap').addEventListener('click',open);
})();
