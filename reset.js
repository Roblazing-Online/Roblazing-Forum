(function(){'use strict';
// Страница восстановления пароля. Адрес и публичный ключ те же, что в app.js (ключ публичный, секретных ключей здесь нет).
if(location.protocol==='http:'&&!/^(localhost|127\.0\.0\.1)$/.test(location.hostname))location.replace('https:'+location.href.slice(5));
const SB_URL='https://lozbrticgjdxistzqyby.supabase.co',SB_KEY='sb_publishable_17BpXFEOehlaYM8wG1GZ6A_prOUUqGG';
const LAND=location.search+location.hash,HAS_CODE=/[?&]code=/.test(LAND),HAS_ERR=/error/i.test(LAND);
const Q=new URLSearchParams(location.search),H=new URLSearchParams(location.hash.replace(/^#/,'')),TH=Q.get('token_hash'),TYPE=Q.get('type'),ECODE=H.get('error_code')||Q.get('error_code')||'',EDESC=H.get('error_description')||Q.get('error_description')||'';
const REF=(SB_URL.match(/^https:\/\/([^.]+)\./)||[])[1]||'';
let HAD_VER=false;try{HAD_VER=!!localStorage.getItem('sb-'+REF+'-auth-token-code-verifier')}catch(e){}
const MEM={},SAFE={getItem:k=>{try{const v=localStorage.getItem(k);if(v!==null)return v}catch(e){}return k in MEM?MEM[k]:null},setItem:(k,v)=>{MEM[k]=v;try{localStorage.setItem(k,v)}catch(e){}},removeItem:k=>{delete MEM[k];try{localStorage.removeItem(k)}catch(e){}}};
const box=document.getElementById('box'),BASE=location.origin+location.pathname.replace(/[^/]*$/,'');
const show=h=>{box.innerHTML=h},er=m=>{const x=document.getElementById('er');if(x)x.textContent=m};
const head=(t,p)=>'<a class="lg" href="./"><i>R</i>ROBLAZING ONLINE</a><h1>'+t+'</h1><p>'+p+'</p>';
if(!window.supabase){show(head('Не удалось загрузить страницу','Проверьте интернет и обновите страницу.'));return}
const sb=window.supabase.createClient(SB_URL,SB_KEY,{auth:{storage:SAFE,flowType:'pkce',detectSessionInUrl:true,persistSession:true,autoRefreshToken:true}});
function askEmail(note,tech){
 show(head('Восстановление пароля','Введите почту от аккаунта: мы отправим ссылку для создания нового пароля.')+(note?'<div class="note">'+note+(tech?'<div class="tech">Причина: '+String(tech).replace(/[<>&"']/g,'')+'</div>':'')+'</div>':'')+'<form id="f"><label>Почта<input name="e" type="email" autocomplete="email" required></label><div class="err" id="er" role="alert"></div><button class="b">Отправить ссылку</button></form><a class="sub" href="./">Вернуться на форум</a>');
 document.getElementById('f').onsubmit=async ev=>{ev.preventDefault();const bt=ev.target.querySelector('button'),e=new FormData(ev.target).get('e').trim();bt.disabled=true;
  const r=await sb.auth.resetPasswordForEmail(e,{redirectTo:BASE+'reset.html'});bt.disabled=false;
  if(r.error&&/rate|seconds|limit/i.test(r.error.message||''))return er('Слишком часто. Подождите минуту и повторите.');
  show(head('Проверьте почту','Если такая почта зарегистрирована, мы отправили письмо со ссылкой. Откройте ссылку в этом же браузере, где открыта эта страница.')+'<a class="b" href="./">На форум</a>')}}
async function needMfa(fromErr){
 const f=await sb.auth.mfa.listFactors(),fa=f.data&&f.data.totp&&f.data.totp[0];
 if(!fa){if(fromErr)return show(head('Не удалось сменить пароль','Нужен код двухфакторной защиты, но она не найдена. Обратитесь к администратору проекта.')+'<a class="b" href="./">На форум</a>');return newPass()}
 show(head('Подтвердите вход','На аккаунте включена двухфакторная защита. Введите 6-значный код из приложения-аутентификатора.')+'<form id="f"><label>Код<input name="c" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" autocomplete="one-time-code" required></label><div class="err" id="er" role="alert"></div><button class="b">Подтвердить</button></form>');
 document.getElementById('f').onsubmit=async ev=>{ev.preventDefault();const bt=ev.target.querySelector('button');bt.disabled=true;
  const ch=await sb.auth.mfa.challenge({factorId:fa.id});if(ch.error){bt.disabled=false;return er('Не удалось начать проверку. Попробуйте ещё раз.')}
  const v=await sb.auth.mfa.verify({factorId:fa.id,challengeId:ch.data.id,code:new FormData(ev.target).get('c').trim()});bt.disabled=false;
  if(v.error)return er('Неверный код.');newPass()}}
function newPass(){
 show(head('Новый пароль','Придумайте пароль от 12 символов. Не используйте пароли от других сайтов.')+'<form id="f"><label>Новый пароль<input name="p1" type="password" minlength="12" autocomplete="new-password" required></label><label>Повторите пароль<input name="p2" type="password" minlength="12" autocomplete="new-password" required></label><div class="err" id="er" role="alert"></div><button class="b">Сохранить пароль</button></form>');
 document.getElementById('f').onsubmit=async ev=>{ev.preventDefault();const d=new FormData(ev.target),p1=d.get('p1'),bt=ev.target.querySelector('button');
  if(p1!==d.get('p2'))return er('Пароли не совпадают.');
  bt.disabled=true;const r=await sb.auth.updateUser({password:p1});bt.disabled=false;
  if(r.error){const c=r.error.code||'',m=r.error.message||'';
   if(c==='insufficient_aal'||/aal2/i.test(m))return needMfa(true);
   if(c==='same_password'||/different from the old/i.test(m))return er('Новый пароль должен отличаться от старого.');
   if(c==='weak_password'||/password/i.test(m))return er('Пароль слишком простой или встречается в утечках. Придумайте другой.');
   return er('Не удалось сменить пароль. Запросите новую ссылку.')}
  await sb.auth.signOut();
  show(head('Пароль изменён','Теперь войдите на форуме с новым паролем.')+'<a class="b" href="./">Перейти на форум</a>')}}
async function afterLink(){const a=(await sb.auth.mfa.getAuthenticatorAssuranceLevel()).data;return a&&a.nextLevel==='aal2'&&a.currentLevel!=='aal2'?needMfa():newPass()}
(async()=>{
 // Вариант 1: ссылка с token_hash (работает в любом браузере, нужен шаблон письма из инструкции)
 if(TH&&TYPE==='recovery'){
  const r=await sb.auth.verifyOtp({token_hash:TH,type:'recovery'});
  try{history.replaceState(null,'',location.pathname)}catch(e){}
  if(r.error)return askEmail(r.error.code==='otp_expired'||/expired|invalid/i.test(r.error.message||'')?'Ссылка устарела или уже использована. Запросите новую.':'Не удалось открыть ссылку. Запросите новую.',r.error.code||r.error.message);
  return afterLink()}
 // Вариант 2: стандартная ссылка с code (работает только в том браузере, где запрашивали сброс, и только последняя)
 let ses=null;try{const r=await sb.auth.getSession();ses=r.data&&r.data.session}catch(e){}
 if(HAS_CODE&&ses)return afterLink();
 if(HAS_CODE)return askEmail(HAD_VER?'Не удалось открыть ссылку: она устарела или уже использована. Запросите новую.':'Эта ссылка открыта не в том браузере, где запрашивали сброс, либо после неё был запрошен новый сброс (работает только последняя ссылка). Запросите новую и откройте письмо в этом же браузере.','code, ключ проверки в браузере: '+(HAD_VER?'есть':'нет'));
 if(HAS_ERR)return askEmail(ECODE==='otp_expired'?'Ссылка устарела или уже использована. Запросите новую.':'Не удалось открыть ссылку. Запросите новую.',ECODE||EDESC||'error');
 askEmail()})();
})();
