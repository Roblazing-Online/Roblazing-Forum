(function(){'use strict';
// Новогоднее оформление: снег, гирлянда, колпак на логотипе, обратный отсчёт. Работает с 1 декабря по 14 января.
// Проверить вне сезона: добавьте к адресу ?ny=1. Отключить: ?ny=0 или кнопка со снежинкой в шапке.
const two=n=>String(n).padStart(2,'0');
const inSeason=d=>d.getMonth()===11||(d.getMonth()===0&&d.getDate()<=14);
const text=now=>{const y=now.getFullYear();
 if(now.getMonth()===0)return 'С Новым '+y+' годом! Пусть в новом году всё получится 🎆';
 const ms=new Date(y+1,0,1)-now;if(ms<=0)return 'С Новым '+(y+1)+' годом! 🎆';
 const s=Math.floor(ms/1000);return 'До Нового '+(y+1)+' года: <b>'+Math.floor(s/86400)+' д '+two(Math.floor(s%86400/3600))+' ч '+two(Math.floor(s%3600/60))+' мин '+two(s%60)+' с</b>'};
window.NY={inSeason,text};
const now0=new Date(),force=/[?&]ny=1\b/.test(location.search),forceOff=/[?&]ny=0\b/.test(location.search);
if(forceOff||(!inSeason(now0)&&!force))return;
const root=document.documentElement,LS={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const reduce=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
let off=LS.get('rb_ny_off')==='1';
// ---- снег ----
let cv,cx,flakes=[],raf=0,W=0,H=0;
const mk=init=>{const r=Math.random();return{x:Math.random()*W,y:init?Math.random()*H:-8,r:.8+r*r*3.2,s:.35+r*1.1,a:.35+r*.55,p:Math.random()*6.28,w:.4+Math.random()*.8}};
function resize(){const dpr=Math.min(window.devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px';cx.setTransform(dpr,0,0,dpr,0,0);const n=Math.min(140,Math.round(W/11));while(flakes.length<n)flakes.push(mk(true));flakes.length=n}
function tick(t){raf=requestAnimationFrame(tick);if(document.hidden)return;cx.clearRect(0,0,W,H);cx.fillStyle='#fff';
 for(const f of flakes){f.y+=f.s;f.x+=Math.sin(t/1400+f.p)*f.w*.35;if(f.y>H+6){Object.assign(f,mk(false))}if(f.x>W+6)f.x=-6;if(f.x<-6)f.x=W+6;cx.globalAlpha=f.a;cx.beginPath();cx.arc(f.x,f.y,f.r,0,6.283);cx.fill()}cx.globalAlpha=1}
function snow(on){
 if(on&&!reduce){if(!cv){cv=document.createElement('canvas');cv.id='nysnow';cv.setAttribute('aria-hidden','true');document.body.append(cv);cx=cv.getContext('2d');resize();addEventListener('resize',resize)}cv.style.display='block';if(!raf)raf=requestAnimationFrame(tick)}
 else{if(raf){cancelAnimationFrame(raf);raf=0}if(cv)cv.style.display='none'}}
// ---- шапка: колпак, кнопка ----
const bar=document.querySelector('header .bar'),logo=document.querySelector('.logo .r'),auth=document.getElementById('auth');
if(logo)logo.insertAdjacentHTML('afterbegin','<svg class="nyhat" viewBox="0 0 40 34" aria-hidden="true"><path d="M5 25C6 12 15 4 27 6c3 1 6 3 7 6-5-2-9 0-10 4-1 4 1 7 3 9z" fill="#dc2626"/><rect x="2" y="24" width="28" height="8" rx="4" fill="#fff"/><circle cx="33" cy="10" r="4.5" fill="#fff"/></svg>');
const btn=document.createElement('button');btn.type='button';btn.className='nybtn';btn.textContent='❄';
if(bar&&auth)bar.insertBefore(btn,auth);
// ---- лента с обратным отсчётом ----
const app=document.getElementById('app'),bn=document.createElement('div'),key=now0.getFullYear()+'-'+now0.getMonth()+'-'+now0.getDate();
bn.className='nybn';bn.setAttribute('role','status');bn.innerHTML='<span class="nyt"></span><button type="button" class="nyx" aria-label="Скрыть ленту">×</button>';
if(app&&app.parentNode)app.parentNode.insertBefore(bn,app);
bn.hidden=LS.get('rb_ny_bn')===key;
const nyt=bn.querySelector('.nyt');bn.querySelector('.nyx').onclick=()=>{bn.hidden=true;LS.set('rb_ny_bn',key)};
let timer=0;const upd=()=>{nyt.innerHTML=text(new Date());timer=setTimeout(upd,1000-(Date.now()%1000)+20)};
// ---- подвал и значок вкладки ----
const fs=document.querySelector('footer .wrap span');if(fs)fs.insertAdjacentHTML('afterend','<span class="nyf">🎄 С Новым годом!</span>');
const icon=document.querySelector('link[rel="icon"]'),icon0=icon&&icon.href,treeIcon="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🎄</text></svg>";
function apply(){root.classList.toggle('ny',!off);btn.setAttribute('aria-pressed',String(!off));const s=off?'выключено':'включено';btn.setAttribute('aria-label','Новогоднее оформление: '+s);btn.title='Новогоднее оформление: '+s+' (нажмите, чтобы переключить)';
 snow(!off);if(icon)icon.href=off?icon0:treeIcon;clearTimeout(timer);if(!off)upd()}
btn.onclick=()=>{off=!off;LS.set('rb_ny_off',off?'1':'0');apply()};
apply();
})();
