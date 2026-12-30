'use strict';
// ====== НАСТРОЙКА: впишите данные своего проекта Supabase (Project Settings → API) ======
// Публичный (anon) ключ предназначен для браузера и безопасен только вместе с правилами RLS из supabase.sql.
// Секретный ключ service_role сюда вставлять НЕЛЬЗЯ.
const SB_URL='https://lozbrticgjdxistzqyby.supabase.co',SB_KEY='sb_publishable_17BpXFEOehlaYM8wG1GZ6A_prOUUqGG';
const LAND=location.search+location.hash,LOCP=location.pathname;
if(location.protocol==='http:'&&!/^(localhost|127\.0\.0\.1)$/.test(location.hostname))location.replace('https:'+location.href.slice(5));
try{if(top!==self)top.location=self.location}catch(e){document.documentElement.innerHTML=''}
// Хранилище сессии через собственный код сайта: защита браузера от трекинга блокирует доступ к storage для скриптов с чужого CDN.
const MEM={},SAFE={getItem:k=>{try{const v=localStorage.getItem(k);if(v!==null)return v}catch(e){}return k in MEM?MEM[k]:null},setItem:(k,v)=>{MEM[k]=v;try{localStorage.setItem(k,v)}catch(e){}},removeItem:k=>{delete MEM[k];try{localStorage.removeItem(k)}catch(e){}}};
const sb=(!/YOUR-/.test(SB_URL+SB_KEY)&&window.supabase)?window.supabase.createClient(SB_URL,SB_KEY,{auth:{storage:SAFE,flowType:'pkce',detectSessionInUrl:true,persistSession:true,autoRefreshToken:true}}):null;
const P={mega:'m3 11 18-5v12L3 14v-3z|M11.6 16.8a3 3 0 1 1-5.8-1.6',book:'M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z|M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z',rocket:'M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z|m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z|M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0|M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5',cap:'M22 10 12 5 2 10l10 5 10-5z|M6 12v5c3 3 9 3 12 0v-5',bulb:'M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5|M9 18h6|M10 22h4',chat:'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',shield:'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z',gear:'M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z|M12 2v3|M12 19v3|M4.9 4.9 7 7|M17 17l2.1 2.1|M2 12h3|M19 12h3|M4.9 19.1 7 17|M17 7l2.1-2.1',users:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2|M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z|M22 21v-2a4 4 0 0 0-3-3.87|M16 3.13a4 4 0 0 1 0 7.75',user:'M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2|M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z',search:'M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0z|m21 21-4.3-4.3',down:'m6 9 6 6 6-6',login:'M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4|m10 17 5-5-5-5|M15 12H3',out:'M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4|m16 17 5-5-5-5|M21 12H9',chart:'M12 20V10|M18 20V4|M6 20v-4',file:'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z|M14 2v6h6|M16 13H8|M16 17H8',ok:'M20 6 9 17l-5-5',warn:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z|M12 8v4|M12 16h.01',pin:'M12 17v5|M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z',plus:'M5 12h14|M12 5v14',trash:'M3 6h18|M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6|M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2',crown:'m2 4 3 12h14l3-12-6 7-4-7-4 7z|M5 20h14',rl:'M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8|M3 3v5h5',rr:'M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8|M21 3v5h-5',img:'M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z|m21 15-5-5L5 21|M10 8.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z',mail:'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z|m22 7-10 6L2 7',bm:'m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z',eraser:'m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21|M22 21H7|m5 11 9 9',type:'M4 7V4h16v3|M9 20h6|M12 4v16',palette:'M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z|M13.5 6.5h.01|M17.5 10.5h.01|M8.5 7.5h.01|M6.5 12.5h.01',dots:'M12 6h.01|M12 12h.01|M12 18h.01',alignl:'M21 6H3|M15 12H3|M17 18H3',pilcrow:'M13 4v16|M17 4v16|M19 4H9.5a4.5 4.5 0 0 0 0 9H13',link:'M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71|M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71',smile:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z|M8 14s1.5 2 4 2 4-2 4-2|M9 9h.01|M15 9h.01',quote:'M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z|M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z',table:'M12 3v18|M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z|M3 9h18|M3 15h18',undo:'M3 7v6h6|M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13',redo:'M21 7v6h-6|M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7',code:'m16 18 6-6-6-6|m8 6-6 6 6 6',save:'M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z|M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7|M7 3v4a1 1 0 0 0 1 1h7',pview:'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z|M14 2v6h6|M11.5 18.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z|m14 17-1.5-1.5',reply:'m9 17-5-5 5-5|M20 18v-2a4 4 0 0 0-4-4H4',pen:'M12 20h9|M16.4 3.6a2.1 2.1 0 0 1 3 3L7.4 18.6l-4 1 1-4z',car:'M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2|M7 17a2 2 0 1 0 4 0 2 2 0 0 0-4 0|M15 17a2 2 0 1 0 4 0 2 2 0 0 0-4 0',medal:'M7.21 15 2.66 7.14a2 2 0 0 1 .13-2.2L4.4 2.8A2 2 0 0 1 6 2h12a2 2 0 0 1 1.6.8l1.6 2.14a2 2 0 0 1 .14 2.2L16.79 15|M11 12 5.12 2.2|m13 12 5.88-9.8|M8 7h8|M12 22a5 5 0 1 0 0-10 5 5 0 0 0 0 10z',eye:'M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z|M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',fsb:'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z|M12 7.5v8.5|M9.5 11.5h5',usb:'M10 15H6a4 4 0 0 0-4 4v2|m21.7 21.7-1.4-1.4|M21 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0z|M14 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0z',key:'m21 2-9.6 9.6|m15.5 7.5 3 3L22 7l-3-3|M10 15.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z',lock:'M5 11h14v10H5z|M8 11V7a4 4 0 0 1 8 0v4',flag:'M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z|M4 22v-7',bell:'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9|M10.3 21a1.94 1.94 0 0 0 3.4 0',inbox:'M22 12h-6l-2 3h-4l-2-3H2|M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z'};
const ic=(n,c='')=>`<svg class="i ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n].split('|').map(d=>`<path d="${d}"/>`).join('')}</svg>`;
const G=[{t:'Основной раздел',s:[
 {id:'news',t:'Новости проекта',d:'Главные события и объявления проекта',i:'mega',c:'#3b82f6',restr:1},
 {id:'rules',t:'Правила проекта',d:'Правила игры и поведения на форуме',i:'book',c:'#8b5cf6',restr:1},
 {id:'updates',t:'Обновления',d:'Изменения и нововведения в игре',i:'rocket',c:'#22c55e',restr:1}]},
 {t:'Сообщество',s:[
 {id:'help',t:'Помощь новичкам',d:'Ответы на вопросы об игре',i:'cap',c:'#f59e0b'},
 {id:'ideas',t:'Предложения',d:'Идеи по улучшению проекта',i:'bulb',c:'#eab308'},
 {id:'chat',t:'Общение',d:'Свободное общение игроков',i:'chat',c:'#3b82f6'}]},
 {t:'Государственные организации',s:[
 {id:'police',t:'Полиция',d:'Органы внутренних дел',i:'shield',c:'#3b82f6',sub:[
  {id:'dps',t:'Дорожно-патрульная служба',ab:'ДПС',d:'Дорожно-патрульная служба',i:'car',c:'#38bdf8'},
  {id:'pps',t:'Патрульно-постовая служба',ab:'ППС',d:'Патрульно-постовая служба',i:'users',c:'#22c55e'},
  {id:'usb',t:'Управление собственной безопасности',ab:'УСБ',d:'Закрытый раздел: доступ только по коду',i:'usb',c:'#f43f5e',lock:1}]},
 {id:'army',t:'Воинская часть',d:'Вооружённые силы и военная служба',i:'medal',c:'#84cc16'},
 {id:'fsb',t:'Федеральная служба безопасности',d:'Органы государственной безопасности',i:'fsb',c:'#64748b'}]},
 {t:'Поддержка',s:[
 {id:'reports',t:'Жалобы и обращения',d:'Обращения к администрации проекта',i:'shield',c:'#ef4444',priv:1},
 {id:'tech',t:'Технический раздел',d:'Ошибки и техническая помощь',i:'gear',c:'#8b5cf6'}]}];
const ALL=G.flatMap(g=>g.s.flatMap(x=>[x,...(x.sub||[])])),secOf=id=>ALL.find(s=>s.id===id);ALL.forEach(x=>(x.sub||[]).forEach(y=>{y.parent=x.id}));
const RULES=[['Уважайте участников','Без оскорблений, травли и провокаций, ни на форуме, ни в игре.'],['Один вопрос — одна тема','Перед созданием темы воспользуйтесь поиском по форуму.'],['Жалобы только с доказательствами','Прикладывайте видео или скриншоты, указывайте ник и время нарушения.'],['Не публикуйте личные данные','Ни свои, ни чужие: адреса, телефоны, пароли и коды.'],['Без рекламы','Сторонние проекты, серверы и сервисы продвигать нельзя.'],['Решения администрации','Не согласны с решением? Напишите в разделе «Жалобы и обращения».']];
const BASE=location.origin+location.pathname.replace(/[^/]*$/,'');
let wait=null,wt=0;
const $=s=>document.querySelector(s),app=$('#app'),dlg=$('#dlg');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=t=>new Date(t).toLocaleString('ru-RU',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
let profiles=[],topics=[],reacts=[],wall=[],wlikes=[],follows=[],ignores=[],S=null,pend=false,loadErr=false,lastLoad=0;
let AVC={},avBusy=false,avAt=0;try{AVC=JSON.parse(localStorage.getItem('rb_avc')||'{}');avAt=+localStorage.getItem('rb_avt')||0}catch(e){}
const saveAV=()=>{try{localStorage.setItem('rb_avc',JSON.stringify(AVC))}catch(e){}};
const prof=n=>profiles.find(p=>p.nick===n)||{},disp=n=>prof(n).dn||n||'?',rl=n=>prof(n).role||'user';
const hue=n=>[...String(n)].reduce((h,c)=>(h*31+c.charCodeAt(0))%360,7);
const imgOk=s=>typeof s==='string'&&/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(s);
const av=(n,c='')=>{const p=prof(n);return imgOk(p.av)?`<span class="av ${c}" style="background-image:url(${p.av})" role="img" aria-label="${esc(disp(n))}"></span>`:`<span class="av ${c}" data-avn="${esc(n)}" style="background:linear-gradient(135deg,hsl(${hue(n)} 80% 58%),hsl(${hue(n)+45} 80% 42%))">${esc(disp(n)[0].toUpperCase())}</span>`};
const RC={dev:'#3b82f6',admin:'#a855f7',staff:'#ef4444',curator:'#ec4899',moderator:'#22c55e',helper:'#f59e0b',user:'#8a95ae'},
RT={dev:'Разработчик',admin:'Главный администратор',staff:'Администратор',curator:'Куратор',moderator:'Модератор',helper:'Хелпер',user:'Участник'},
RTL={dev:'Руководство проекта',admin:'Главная администрация',staff:'Администрация проекта',curator:'Куратор проекта',moderator:'Модерация форума',helper:'Помощник',user:'Игрок'},
ADMINS=['dev','admin','staff'],MODS=[...ADMINS,'curator','moderator'];
const isBanned=p=>!!p&&p.state==='banned'&&(!p.banned_until||new Date(p.banned_until)>Date.now());
const rc=n=>RC[rl(n)]||RC.user,rtitle=n=>RTL[rl(n)]||RTL.user;
const stBadge=n=>{const p=prof(n);return p.state==='deactivated'?'<span class="rb" style="--rc:#5b6378">Деактивирован</span>':isBanned(p)?'<span class="rb" style="--rc:#ef4444">Заблокирован</span>':''};
const role=n=>`<span class="rb" style="--rc:${rc(n)}">${rl(n)==='dev'?ic('crown'):ADMINS.includes(rl(n))?ic('shield'):''}${RT[rl(n)]||RT.user}</span>${stBadge(n)}`;
const aal2=()=>!!S&&S.aal==='aal2',staff=()=>!!S&&ADMINS.includes(S.role)&&aal2(),mod=()=>!!S&&MODS.includes(S.role)&&aal2(),devOn=()=>!!S&&S.role==='dev'&&aal2();
const restricted=()=>!!S&&!!S.name&&(prof(S.name).state==='deactivated'||isBanned(prof(S.name)));
let access=new Set();const hasAcc=id=>{const x=secOf(id);return !x||!x.lock||staff()||access.has(id)};
const canPost=s=>!!S&&!!S.name&&!restricted()&&(!s.restr||staff())&&hasAcc(s.id);
const stLine=p=>p.state==='deactivated'?'<div class="pl" style="color:#ff8a8a">Аккаунт деактивирован</div>':isBanned(p)?`<div class="pl" style="color:#ff8a8a">Заблокирован ${new Date(p.banned_until).getFullYear()>2100?'навсегда':'до '+fdate(p.banned_until)}</div>`:'';
const LB={important:['Важно','#ef4444'],info:['Информация','#3b82f6'],update:['Обновление','#22c55e'],event:['Событие','#a855f7'],guide:['Гайд','#14b8a6'],question:['Вопрос','#f59e0b'],discuss:['Обсуждение','#8a95ae'],idea:['Идея','#eab308'],bug:['Баг','#f97316'],solved:['Решено','#22c55e']};
const STAFF_LB=['important','info','update','event','guide'],USER_LB=['question','discuss','idea','bug'];
const ST={new:['Новая','#3b82f6'],review:['На рассмотрении','#f59e0b'],accepted:['Одобрена','#22c55e'],rejected:['Отклонена','#ef4444'],closed:['Закрыта','#8a95ae']};
const pill=(t,c)=>`<span class="pl2" style="--c:${c}">${esc(t)}</span>`;
const pills=t=>(t.label&&LB[t.label]?pill(LB[t.label][0],LB[t.label][1]):'')+(t.sec==='reports'?pill(ST[t.status||'new'][0],ST[t.status||'new'][1]):'')+(t.locked?`<span class="pin" title="Тема закрыта">${ic('lock')}</span>`:'');
const tile=s=>`<span class="tile" style="--c:${s.c}">${ic(s.i)}</span>`;
const em=e=>{const m=(e&&e.message)||'';return (S&&restricted())||/restricted|banned/i.test(m)?'Ваш аккаунт ограничен администрацией.':/row-level|permission|forbidden|denied/i.test(m)?'Недостаточно прав для этого действия.':/rate|limit|too many/i.test(m)?'Слишком часто. Подождите немного.':'Не удалось выполнить действие.'};
function toast(m,bad){document.querySelectorAll('.toast').forEach(x=>x.remove());const t=document.createElement('div');t.className='toast'+(bad?' bad':'');t.setAttribute('role','status');t.innerHTML=ic(bad?'warn':'ok')+'<span>'+esc(m)+'</span>';document.body.append(t);setTimeout(()=>t.remove(),3200)}
const dlg2=document.createElement('dialog');dlg2.id='dlg2';document.body.append(dlg2);
function uiAsk(o){return new Promise(res=>{
 const fld=f=>{const v=esc(f.value==null?'':f.value),ph=esc(f.ph||''),rq=f.req?' required':'';
  if(f.type==='select')return `<label>${esc(f.label)}<select name="${f.name}">${f.options.map(([k,t])=>`<option value="${esc(k)}"${String(f.value==null?'':f.value)===String(k)?' selected':''}>${esc(t)}</option>`).join('')}</select></label>`;
  if(f.type==='textarea')return `<label>${esc(f.label)}<textarea name="${f.name}" maxlength="${f.max||500}" placeholder="${ph}"${rq} style="min-height:100px">${v}</textarea></label>`;
  return `<label>${esc(f.label)}<input name="${f.name}" type="${f.type||'text'}" placeholder="${ph}" value="${v}"${rq} autocomplete="off"></label>`};
 dlg2.innerHTML=`<h3>${esc(o.title)}</h3>${o.text?`<p>${esc(o.text)}</p>`:''}<form novalidate>${(o.fields||[]).map(fld).join('')}<div class="err" role="alert"></div><div class="bt" style="justify-content:flex-end"><button type="button" class="btn" data-c>Отмена</button><button class="btn ${o.danger?'dg2':'pr'}">${esc(o.ok||'Готово')}</button></div></form>`;
 let done=false;const fin=v=>{if(done)return;done=true;if(dlg2.open)dlg2.close();res(v)};
 const f=dlg2.querySelector('form');
 f.onsubmit=e=>{e.preventDefault();const v=Object.fromEntries(new FormData(f));
  for(const x of (o.fields||[]))if(x.req&&!String(v[x.name]||'').trim()){f.querySelector('.err').textContent='Заполните поле «'+x.label+'»';return}
  if(o.check){const m=o.check(v);if(m){f.querySelector('.err').textContent=m;return}}fin(v)};
 dlg2.querySelector('[data-c]').onclick=()=>fin(null);dlg2.oncancel=()=>fin(null);dlg2.onclose=()=>fin(null);
 dlg2.showModal();const first=f.querySelector('input,select,textarea');if(first)first.focus()})}
const uiConfirm=(title,text,ok,danger)=>uiAsk({title,text,ok,danger}).then(v=>!!v);
async function loadSession(){
 S=null;pend=false;const {data:{session}}=await sb.auth.getSession();if(!session)return;
 const {data:a}=await sb.auth.mfa.getAuthenticatorAssuranceLevel();
 if(a&&a.nextLevel==='aal2'&&a.currentLevel!=='aal2'){pend=true;return}
 S={id:session.user.id,email:session.user.email,aal:a?a.currentLevel:'aal1',role:'user',name:''}}
const NICK_RE=/^[A-Za-z0-9_]{3,24}$/,sn=n=>NICK_RE.test(n)?n:'[удалён]';
const PC='id,nick,dn,bio,role,created_at';
async function profQ(){let r=await sb.from('profiles').select(PC+',last_seen,state,banned_until');if(r.error)r=await sb.from('profiles').select(PC+',last_seen');if(r.error)r=await sb.from('profiles').select(PC);return r}
const TC0='id,sec,title,pinned,created_at,updated_at,author:profiles!author_id(nick),posts(id,body,created_at,author:profiles!author_id(nick))';
const TC1='id,sec,title,pinned,locked,label,status,created_at,updated_at,author:profiles!author_id(nick),posts(id,body,created_at,edited_at,author:profiles!author_id(nick))';
async function topQ(){let r=await sb.from('topics').select(TC1).order('updated_at',{ascending:false}).limit(300);if(r.error)r=await sb.from('topics').select(TC0).order('updated_at',{ascending:false}).limit(300);return r}
let rseq=0,rlast=Promise.resolve(),notes=[],authReady=false;
function refresh(){const my=++rseq,p=doRefresh(my);rlast=p;return p.then(()=>my===rseq?undefined:rlast)}
async function doRefresh(my){
 const [a,b]=await Promise.all([profQ(),topQ(),loadReacts(),loadIgnores(),loadAccess(),loadNotes()]);
 if(my!==rseq)return;
 if(a.error||b.error){loadErr=true;return}
 loadErr=false;lastLoad=Date.now();profiles=a.data.filter(p=>NICK_RE.test(p.nick));profiles.forEach(p=>{if(AVC[p.id])p.av=AVC[p.id]});
 topics=b.data.map(t=>({id:t.id,sec:t.sec,title:t.title,author:t.author?sn(t.author.nick):'[удалён]',ts:+new Date(t.updated_at),pinned:t.pinned,locked:!!t.locked,label:t.label||null,status:t.status||null,posts:(t.posts||[]).sort((x,y)=>x.created_at<y.created_at?-1:1).map(p=>({id:p.id,a:p.author?sn(p.author.nick):'[удалён]',t:p.body,ts:+new Date(p.created_at),ed:p.edited_at?+new Date(p.edited_at):0}))}));
 if(S){const m=profiles.find(p=>p.id===S.id);S.name=m?m.nick:'';S.role=m?m.role:'user'}
 loadAvatars().catch(()=>{});
 if(S&&S.name)await loadBan()}
async function loadIgnores(){if(!S){ignores=[];return}const r=await sb.from('ignores').select('user_id,target');ignores=r.error||!r.data?[]:r.data}
async function loadAvatars(){
 if(avBusy)return;
 const stale=Date.now()-avAt>30*60000,ids=profiles.filter(p=>!(p.id in AVC)).map(p=>p.id);
 if(!stale&&!ids.length)return;
 avBusy=true;
 try{const r=stale?await sb.from('profiles').select('id,av'):await sb.from('profiles').select('id,av').in('id',ids);
  if(r.error||!r.data)return;
  if(stale){AVC={};avAt=Date.now();try{localStorage.setItem('rb_avt',String(avAt))}catch(e){}}
  r.data.forEach(x=>{AVC[x.id]=x.av||''});saveAV();
  profiles.forEach(p=>{if(AVC[p.id])p.av=AVC[p.id]});patchAvatars()}
 finally{avBusy=false}}
function patchAvatars(){document.querySelectorAll('.av[data-avn]').forEach(el=>{const p=prof(el.dataset.avn);if(imgOk(p.av)){el.setAttribute('style','background-image:url('+p.av+')');el.textContent='';el.removeAttribute('data-avn')}})}
async function loadAccess(){access=new Set();if(!S)return;const r=await sb.from('section_access').select('sec').eq('user_id',S.id);if(!r.error&&r.data)access=new Set(r.data.map(x=>x.sec))}
async function loadNotes(){if(!S)return;const r=await sb.from('notifications').select('id,kind,body,link,read,created_at').order('created_at',{ascending:false}).limit(30);notes=r.error||!r.data?[]:r.data}
async function loadBan(){if(!S||!S.name)return;const p=prof(S.name);S.ban=null;if(isBanned(p)||p.state==='deactivated'){const r=await sb.from('bans').select('reason,until,kind').eq('user_id',S.id).order('created_at',{ascending:false}).limit(1);S.ban=r.data&&r.data[0]||null}}
const pollNotes=async()=>{if(!S||!S.name||document.hidden)return;if(document.querySelector('#auth .ddm:not([hidden])'))return;await loadNotes();chrome()};
function bindDD(root){root.querySelectorAll('[data-dd]').forEach(b=>b.onclick=e=>{e.stopPropagation();const m=b.nextElementSibling,open=m.hidden;document.querySelectorAll('.ddm').forEach(x=>x.hidden=true);m.hidden=!open})}
function chrome(){
 const k=location.hash.split('/')[1]||'';
 const nav=[['','Форум','chat'],['members','Участники','users'],['rules','Правила','book']];if(mod())nav.push(['mod','Модерация','shield']);
 $('#nav').innerHTML=nav.map(([h,t,i])=>`<a href="#/${h}" class="${(k===h||(h===''&&['s','t','new'].includes(k)))?'on':''}">${ic(i)}<span>${t}</span></a>`).join('');
 if(!authReady){$('#auth').innerHTML='<span class="skl" style="width:170px;height:38px;display:inline-block"></span>';return}
 const un=notes.filter(x=>!x.read).length,safe=l=>/^#\//.test(l||'')?l:'#/';
 const bell=S&&S.name?`<span class="dd"><button type="button" class="btn sm bell" data-dd="nt" aria-label="Уведомления">${ic('bell')}${un?`<i class="bdg">${un>9?'9+':un}</i>`:''}</button><div class="ddm nlist" hidden>${notes.length?notes.map(x=>`<a href="${esc(safe(x.link))}" data-n="${x.id}" class="${x.read?'':'un'}"><span>${esc(x.body)}</span><small>${ago(+new Date(x.created_at))}</small></a>`).join('')+'<button type="button" data-nall>Отметить все прочитанными</button>':'<div class="mu" style="padding:14px">Уведомлений пока нет</div>'}</div></span>`:'';
 $('#auth').innerHTML=S&&S.name?`<div class="me">${bell}<a class="chip" href="#/profile" aria-label="Мой профиль">${av(S.name)}<span>${esc(disp(S.name))}</span></a><button class="btn sm" id="out" aria-label="Выйти">${ic('out')}</button></div>`:`<div class="me"><button class="btn" id="li">${ic('login')}Войти</button><button class="btn pr" id="rg">Регистрация</button></div>`;
 if(S&&S.name){$('#out').onclick=async()=>{await sb.auth.signOut();S=null;notes=[];route();toast('Вы вышли из аккаунта')};bindDD($('#auth'));
  $('#auth').querySelectorAll('[data-n]').forEach(a=>a.onclick=()=>{sb.from('notifications').update({read:true}).eq('id',a.dataset.n).then(()=>{},()=>{});const x=notes.find(z=>String(z.id)===a.dataset.n);if(x)x.read=true});
  const all=$('#auth [data-nall]');if(all)all.onclick=async()=>{await sb.from('notifications').update({read:true}).eq('user_id',S.id).eq('read',false);await loadNotes();chrome()}}
 else{$('#li').onclick=()=>modal('login');$('#rg').onclick=()=>modal('reg')}}
async function after(){await loadSession();if(pend){modal('mfa');return}await refresh();touch();dlg.close();route();toast('Добро пожаловать'+(S&&S.name?', '+disp(S.name):''))}
function regErr(e){const c=e.code||'',m=e.message||'';
 if(c==='over_email_send_rate_limit'||c==='over_request_rate_limit'||e.status===429||/rate limit|only request this after/i.test(m))return 'Слишком много писем за короткое время. Встроенная почта Supabase даёт всего несколько писем в час. Подождите или подключите свой SMTP.';
 if(c==='weak_password'||/password/i.test(m))return 'Пароль слишком простой, короткий или есть в базе утёкших. Нужно 12+ символов.';
 if(c==='email_exists'||c==='user_already_exists'||/already registered/i.test(m))return 'Эта почта уже зарегистрирована. Попробуйте войти.';
 if(/database error/i.test(m))return 'Никнейм занят или недопустим.';
 if(c==='email_address_invalid'||/invalid.*email|email.*invalid/i.test(m))return 'Почта не принимается. Проверьте адрес.';
 if(c==='signup_disabled')return 'Регистрация отключена в настройках Supabase.';
 return 'Не удалось зарегистрироваться ('+(c||e.status||'ошибка')+': '+m.slice(0,90)+')'}
function modal(kind){
 const tabs=(kind==='login'||kind==='reg')?`<div class="tabs"><button type="button" data-k="login" class="${kind==='login'?'on':''}">Вход</button><button type="button" data-k="reg" class="${kind==='reg'?'on':''}">Регистрация</button></div>`:'';
 const F={login:['Вход на форум','Почта и пароль аккаунта','<label>Почта<input name="e" type="email" autocomplete="email" required></label><label>Пароль<input name="p" type="password" autocomplete="current-password" required></label>','Войти'],
 reg:['Создать аккаунт','Нужна рабочая почта: на неё придёт ссылка подтверждения','<label>Никнейм<input name="u" pattern="[A-Za-z0-9_]{3,24}" title="3–24 символа: латиница, цифры, _" required></label><label>Почта<input name="e" type="email" autocomplete="email" required></label><label>Пароль, от 12 символов<input name="p" type="password" minlength="12" autocomplete="new-password" required></label>','Создать аккаунт'],
 mfa:['Код из приложения','Введите 6-значный код из приложения-аутентификатора','<label>Код<input name="c" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" autocomplete="one-time-code" required></label>','Подтвердить'],
 forgot:['Сброс пароля','Пришлём ссылку для нового пароля','<label>Почта<input name="e" type="email" autocomplete="email" required></label>','Отправить ссылку'],
 newpw:['Новый пароль','Придумайте пароль от 12 символов','<label>Пароль<input name="p" type="password" minlength="12" autocomplete="new-password" required></label>','Сохранить']}[kind];
 dlg.innerHTML=`${tabs}<h3>${F[0]}</h3><p>${F[1]}</p><form id="f">${F[2]}<div class="err" id="e" role="alert"></div><button class="btn pr">${F[3]}</button></form>${kind==='login'?'<p style="margin-top:12px"><a href="#" id="fg" style="color:var(--ac2)">Забыли пароль?</a></p>':''}<p style="margin-top:12px"><a href="#" id="x">Закрыть</a></p>`;
 dlg.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>modal(b.dataset.k));
 $('#x').onclick=e=>{e.preventDefault();dlg.close()};const fg=$('#fg');if(fg)fg.onclick=e=>{e.preventDefault();modal('forgot')};
 if(!dlg.open)dlg.showModal();dlg.onclick=null;dlg.oncancel=e=>{if([...dlg.querySelectorAll('input')].some(i=>i.value))e.preventDefault()};
 const err=m=>{$('#e').textContent=m},btn=dlg.querySelector('form .pr');
 $('#f').onsubmit=async ev=>{ev.preventDefault();const d=Object.fromEntries(new FormData(ev.target));btn.disabled=true;
  try{
   if(kind==='login'){const {error}=await sb.auth.signInWithPassword({email:d.e.trim(),password:d.p});if(error)return err(error.code==='user_banned'||/banned/i.test(error.message||'')?'Аккаунт заблокирован или деактивирован администрацией.':'Неверная почта или пароль, либо почта не подтверждена.');await after()}
   else if(kind==='reg'){const u=d.u.trim();if(d.p.toLowerCase().includes(u.toLowerCase()))return err('Пароль не должен содержать никнейм.');
    const {data,error}=await sb.auth.signUp({email:d.e.trim(),password:d.p,options:{data:{nick:u},emailRedirectTo:BASE}});
    if(error)return err(regErr(error));
    if(data.user&&Array.isArray(data.user.identities)&&data.user.identities.length===0)return err('Эта почта уже зарегистрирована. Войдите или нажмите «Забыли пароль?».');
    if(data.session)await after();else{wait={e:d.e.trim(),p:d.p};sessionStorage.setItem('rb_wait',wait.e);dlg.close();history.pushState(null,'','#/verify');chrome();verifyPage();window.scrollTo(0,0)}}
   else if(kind==='mfa'){const {data:f}=await sb.auth.mfa.listFactors(),fa=f&&f.totp&&f.totp[0];if(!fa)return err('Двухфакторная защита не найдена.');
    const ch=await sb.auth.mfa.challenge({factorId:fa.id});if(ch.error)return err('Не удалось начать проверку.');
    const v=await sb.auth.mfa.verify({factorId:fa.id,challengeId:ch.data.id,code:d.c.trim()});if(v.error)return err('Неверный код.');await after()}
   else if(kind==='forgot'){await sb.auth.resetPasswordForEmail(d.e.trim(),{redirectTo:BASE+'reset.html'});dlg.close();toast('Если такая почта есть, мы отправили ссылку')}
   else{const {error}=await sb.auth.updateUser({password:d.p});if(error)return err('Не удалось сменить пароль. Запросите новую ссылку.');dlg.close();await loadSession();await refresh();route();toast('Пароль изменён')}
  }finally{btn.disabled=false}}
}
const cnt=id=>topics.filter(t=>t.sec===id),pcnt=id=>cnt(id).reduce((a,t)=>a+t.posts.length,0);
const skelHtml=()=>'<div class="skl-wrap"><span class="skl"></span><span class="skl"></span><span class="skl"></span></div>';
const heroHtml=()=>`<section class="card hero" style="--d:0"><div class="hc"><h1>Форум проекта</h1><p>Официальное сообщество Roblazing Online</p><div class="search">${ic('search')}<input id="q" placeholder="Поиск по форуму..." autocomplete="off" aria-label="Поиск по форуму"><div id="res"></div></div></div></section>`;
const tot=x=>[x,...(x.sub||[])].reduce((a,y)=>a+cnt(y.id).length,0),totP=x=>[x,...(x.sub||[])].reduce((a,y)=>a+pcnt(y.id),0);
function secRow(x){const all=[x,...(x.sub||[])].flatMap(y=>cnt(y.id)),t=[...all].sort((a,b)=>b.ts-a.ts)[0],lk=x.lock&&!hasAcc(x.id);
 return `<a class="row" href="#/s/${x.id}">${tile(x)}<span class="rt"><b>${x.t}</b><small>${x.d}</small></span><span class="n"><b data-n="${tot(x)}">0</b><small>Темы</small></span><span class="n"><b data-n="${totP(x)}">0</b><small>Сообщения</small></span><span class="lt">${lk?'Нужен код доступа':t?`<b>${esc(t.title)}</b>${esc(disp(t.author))}`:'Нет тем'}</span></a>`}
function gate(x){
 const par=x.parent?`<a href="#/s/${x.parent}">${secOf(x.parent).t}</a>/`:'';
 app.innerHTML=`<div class="crumbs"><a href="#/">Форум</a>/${par}<span>${x.t}</span></div><div class="ph">${tile(x)}<div><h1>${x.t}</h1><p>${x.d}</p></div></div><div class="card gate" style="--d:1"><h3>Этот раздел защищён от публичного просмотра</h3>${S&&S.name?`<form id="gf"><label for="gc">Введите пароль:</label><input id="gc" name="c" type="password" autocomplete="off" placeholder="Введите полученный код сюда" required><button class="btn pr">${ic('reply')}Проверить</button></form><div class="err" id="ge" role="alert"></div>`:`<p class="mu" style="margin:0 0 14px">Войдите в аккаунт, чтобы ввести код доступа.</p><button type="button" class="btn pr" id="gl">${ic('login')}Войти</button>`}</div>`;
 const f=$('#gf');if(f)f.onsubmit=async e=>{e.preventDefault();const ge=$('#ge');
  const r=await sb.rpc('unlock_section',{p_sec:x.id,p_code:new FormData(f).get('c')});
  if(r.error){ge.textContent=/rate limit/i.test(r.error.message||'')?'Слишком много неверных попыток. Подождите 10 минут.':/not configured/i.test(r.error.message||'')?'Код доступа ещё не задан администрацией.':modErr(r.error);return}
  if(!r.data){ge.textContent='Неверный код.';return}
  await refresh();toast('Доступ открыт');route(true)};
 const l=$('#gl');if(l)l.onclick=()=>modal('login')}
const accBox=()=>`<div class="card box" id="acc" style="margin-top:18px"><h3 style="margin:0;font-size:18px">Управление доступом к УСБ</h3>${devOn()?`<div class="bt" style="justify-content:flex-start"><button type="button" class="btn sm pr" data-ac="code">${ic('key')}Задать или сменить код…</button></div><p class="mu" style="margin:0;font-size:13px">При смене кода все прежние допуски отзываются: участникам придётся ввести новый код. Передавайте код лично, не публикуйте его на форуме.</p>`:''}<div id="accl" class="mu">Загрузка списка…</div></div>`;
async function loadAcc(){
 const r=await sb.from('section_access').select('user_id,granted_at').eq('sec','usb').order('granted_at',{ascending:false}),box=$('#accl');if(!box||location.hash!=='#/s/usb')return;
 const nm=id=>{const u=profiles.find(z=>z.id===id);return u?u.nick:'—'};
 box.innerHTML=r.error?esc(modErr(r.error)):(r.data.length?r.data.map(x=>`<div class="st">${av(nm(x.user_id))}<span style="color:var(--ink)">${esc(disp(nm(x.user_id)))}</span><span class="mu">с ${fdate(x.granted_at)}</span>${devOn()?`<button type="button" class="btn sm dg" style="margin-left:auto" data-ar="${x.user_id}">Отозвать</button>`:''}</div>`).join(''):'Допущенных по коду пока нет.');
 app.querySelectorAll('[data-ac]').forEach(b=>b.onclick=async()=>{const v=await uiAsk({title:'Код доступа к УСБ',text:'Придумайте длинный код (от 8 символов, без пробелов). Все прежние допуски будут отозваны.',fields:[{name:'c',label:'Новый код',type:'text',req:1,max:64}],ok:'Сохранить код',check:v=>v.c.trim().length<8||/\s/.test(v.c.trim())?'Нужно минимум 8 символов без пробелов':''});if(!v)return;const q=await adminRpc('set_section_code',{p_sec:'usb',p_code:v.c.trim()});if(q.cancelled)return;if(q.error)return toast(modErr(q.error),1);toast('Код изменён, прежние допуски отозваны');loadAcc()});
 app.querySelectorAll('[data-ar]').forEach(b=>b.onclick=async()=>{if(!await uiConfirm('Отозвать допуск?','Участнику снова понадобится код, чтобы открыть раздел.','Отозвать',true))return;const q=await adminRpc('revoke_section_access',{p_user:b.dataset.ar,p_sec:'usb'});if(q.cancelled)return;if(q.error)return toast(modErr(q.error),1);toast('Допуск отозван');loadAcc()})}
function home(){
 const members=profiles.length,newest=[...profiles].sort((a,b)=>a.created_at<b.created_at?1:-1)[0],tp=topics.reduce((a,t)=>a+t.posts.length,0);let d=2;
 app.innerHTML=`${heroHtml()}
 <div class="grid"><div>${G.map(g=>`<section class="card grp" style="--d:${d++}"><button class="gh" aria-expanded="true"><span class="bar2"></span><h2>${g.t}</h2>${ic('down')}</button><div class="gb"><div>${g.s.map(secRow).join('')}</div></div></section>`).join('')}</div>
 <aside><div class="card" style="--d:3"><h3>${ic('chart')}Статистика форума</h3><div class="st">${ic('file')}Темы<b data-n="${topics.length}">0</b></div><div class="st">${ic('chat')}Сообщения<b data-n="${tp}">0</b></div><div class="st">${ic('users')}Участники<b data-n="${members}">0</b></div><div class="hr"></div><div class="st">${ic('user')}Новый участник<b>${esc(newest?disp(newest.nick):'—')}</b></div></div>
 <div class="card" style="--d:4"><h3><span class="dot"></span>Сейчас на форуме<span class="cnt">${profiles.filter(isOnline).length}</span></h3>${profiles.filter(isOnline).length?profiles.filter(isOnline).slice(0,8).map(u=>`<a class="st" href="#/u/${u.nick}" data-u="${u.nick}">${av(u.nick)}<span style="color:var(--ink)">${esc(disp(u.nick))}</span></a>`).join(''):'<span class="mu">Нет активных участников</span>'}</div></aside></div>`;
 const q=$('#q'),res=$('#res');
 q.oninput=()=>{const v=q.value.trim().toLowerCase();if(!v){res.style.display='none';return}
  const a=[...ALL.filter(s=>s.t.toLowerCase().includes(v)).map(s=>`<a href="#/s/${s.id}">${esc(s.t)}<small>Раздел</small></a>`),...topics.filter(t=>t.title.toLowerCase().includes(v)||t.posts.some(p=>p.t.toLowerCase().includes(v))).slice(0,6).map(t=>`<a href="#/t/${t.id}">${esc(t.title)}<small>${esc(secOf(t.sec).t)}</small></a>`)];
  res.innerHTML=a.join('')||'<a style="color:var(--mu)">Ничего не найдено</a>';res.style.display='block'};
 q.onblur=()=>setTimeout(()=>res.style.display='none',150);
 app.querySelectorAll('.gh').forEach(b=>b.onclick=()=>{const g=b.parentElement;g.classList.toggle('c');b.setAttribute('aria-expanded',!g.classList.contains('c'))});
 countUp()
}
function countUp(){document.querySelectorAll('[data-n]').forEach(e=>{const n=+e.dataset.n;if(!n||matchMedia('(prefers-reduced-motion:reduce)').matches){e.textContent=n;return}const t0=performance.now(),f=t=>{const p=Math.min(1,(t-t0)/700);e.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)})}
const empty=(i,t)=>`<div class="empty">${ic(i)}<div>${t}</div></div>`;
function section(id){
 const s=secOf(id);if(!s)return nf();if(s.lock&&!hasAcc(id))return gate(s);const ts=[...cnt(id)].filter(t=>id!=='reports'||!staff()||repF==='all'||(t.status||'new')===repF).sort((a,b)=>(b.pinned-a.pinned)||(b.ts-a.ts));
 const chips=id==='reports'&&staff()?`<div class="bt" style="justify-content:flex-start;margin-bottom:12px">${[['all','Все']].concat(Object.keys(ST).map(k=>[k,ST[k][0]])).map(([k,x])=>`<button type="button" class="btn sm${repF===k?' pr':''}" data-f="${k}">${x}</button>`).join('')}</div>`:'';
 const subs=s.sub?`<div class="card grp" style="--d:1"><div class="gb"><div>${s.sub.map(secRow).join('')}</div></div></div><div style="height:18px"></div>`:'';
 app.innerHTML=`<div class="crumbs"><a href="#/">Форум</a>/${s.parent?`<a href="#/s/${s.parent}">${secOf(s.parent).t}</a>/`:''}<span>${s.t}</span></div><div class="ph">${tile(s)}<div><h1>${s.t}</h1><p>${s.d}</p>${s.priv?`<p class="mu" style="margin:6px 0 0;font-size:13px">🔒 ${staff()?'Вы видите все жалобы как администрация.':'Здесь только ваши жалобы: другие игроки их не видят.'}</p>`:''}${s.lock?'<p class="mu" style="margin:6px 0 0;font-size:13px">Закрытый раздел: видят только допущенные по коду и администрация.</p>':''}</div>${canPost(s)?`<a class="btn pr" href="#/new/${id}">${ic('plus')}${id==='reports'?'Подать жалобу':'Создать тему'}</a>`:`<span class="mu">${s.restr?'Темы здесь создаёт администрация проекта':S&&S.name?'Ваш аккаунт ограничен администрацией':'Войдите, чтобы создать тему'}</span>`}</div>
 ${subs}${chips}<div class="card" style="--d:1">${ts.length?ts.map(t=>`<a class="trow" href="#/t/${t.id}">${av(t.author)}<span class="rt"><b>${t.pinned?`<span class="pin">${ic('pin')}</span>`:''}${pills(t)}${esc(t.title)}</b><small>${esc(disp(t.author))}, ${fmt(t.posts[0].ts)}</small></span><span class="n"><b>${t.posts.length-1}</b><small>Ответы</small></span><span class="lt">${fmt(t.ts)}</span></a>`).join(''):empty('inbox',id==='reports'?(staff()?'Жалоб с таким статусом нет.':S&&S.name?'У вас пока нет жалоб. Нажмите «Подать жалобу», чтобы обратиться к администрации.':'Войдите, чтобы подать жалобу и видеть свои обращения.'):s.sub?'Своих тем здесь пока нет. Загляните в подразделы выше.':'Здесь пока нет тем. Станьте первым.')}</div>${id==='usb'&&staff()?accBox():''}`;
 if(s.sub)countUp();if(id==='usb'&&staff())loadAcc()}
const M=['Янв','Фев','Мар','Апр','Май','Июн','Июл','Авг','Сен','Окт','Ноя','Дек'],fdate=t=>{const d=new Date(t);return d.getDate()+' '+M[d.getMonth()]+' '+d.getFullYear()};
const RX={like:'👍',fire:'🔥',cool:'😎',love:'❤️',laugh:'😂',wow:'😮'};
async function loadReacts(){const r=await sb.from('reactions').select('post_id,user_id,kind');reacts=r.error?[]:r.data}
function rxBar(p){
 const rs=reacts.filter(r=>r.post_id===p.id),ks=Object.keys(RX),users=[...new Set(rs.map(r=>r.user_id))];
 const nm=id=>{const u=profiles.find(x=>x.id===id);return u?disp(u.nick):'?'};
 const pick=ks.map(k=>`<button class="rxb${S&&rs.some(r=>r.user_id===S.id&&r.kind===k)?' on':''}" data-r="${p.id}:${k}" aria-label="Реакция ${RX[k]}">${RX[k]}</button>`).join('');
 const sum=users.length?`<div class="rxs"><span>${ks.filter(k=>rs.some(r=>r.kind===k)).map(k=>RX[k]).join('')}</span><span>${users.slice(0,3).map(u=>esc(nm(u))).join(', ')}${users.length>3?' и ещё '+(users.length-3):''}</span></div>`:'';
 return `<div class="rx">${pick}</div>${sum}`}
const IMG_OK=/^https:\/\/(?!localhost|127\.|10\.|192\.168\.|169\.254\.|172\.(?:1[6-9]|2\d|3[01])\.)[^\s\[\]<>"'@]+$/i;
function rich(src){
 const t=esc(src).replace(/\r/g,'');
 const inl0=x=>x
  .replace(/\[img\](https:\/\/[^\s\[\]]+)\[\/img\]/g,(m,u)=>IMG_OK.test(u.replace(/&amp;/g,'&'))?`<img class="pimg" src="${u}" alt="" loading="lazy" referrerpolicy="no-referrer">`:m)
  .replace(/\[url=(https?:\/\/[^\]\s]+)\](.+?)\[\/url\]/g,'<a href="$1" target="_blank" rel="noopener noreferrer nofollow">$2</a>')
  .replace(/\[size=(1[2-9]|2\d|3[0-6])\](.+?)\[\/size\]/g,'<span style="font-size:$1px">$2</span>')
  .replace(/\[color=(#[0-9a-fA-F]{6})\](.+?)\[\/color\]/g,'<span style="color:$1">$2</span>')
  .replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\+\+(.+?)\+\+/g,'<u>$1</u>').replace(/~~(.+?)~~/g,'<s>$1</s>')
  .replace(/(^|[^*])\*(?!\s)(.+?)\*(?!\*)/g,'$1<i>$2</i>');
 const inl=x=>{let p=x.split('`');if(p.length%2===0)p=[...p.slice(0,-2),p[p.length-2]+'`'+p[p.length-1]];return p.map((q,i)=>i%2?`<code>${q}</code>`:inl0(q)).join('')};
 const out=[];let list=null,tbl=null,code=null;
 const closeList=()=>{if(list){out.push(`</${list}>`);list=null}};
 const flushTbl=()=>{if(!tbl)return;const sep=tbl.length>1&&/^\|[\s:|-]+\|$/.test(tbl[1].trim());
  const cells=r=>r.trim().replace(/^\||\|$/g,'').split('|').map(c=>inl(c.trim()));
  out.push('<div class="tw"><table class="ptbl">'+tbl.map((r,i)=>sep&&i===1?'':'<tr>'+cells(r).map(c=>sep&&i===0?`<th>${c}</th>`:`<td>${c}</td>`).join('')+'</tr>').join('')+'</table></div>');tbl=null};
 for(const raw of t.split('\n')){const l=raw.trimEnd();let m;
  if(code!==null){if(/^```/.test(l.trim())){out.push(`<pre><code>${code.join('\n')}</code></pre>`);code=null}else code.push(l);continue}
  if(/^```/.test(l.trim())){closeList();flushTbl();code=[];continue}
  if(/^\|.*\|$/.test(l.trim())){closeList();(tbl=tbl||[]).push(l);continue}
  const lm=l.match(/^-\s+(.+)/),nm=l.match(/^\d+\.\s+(.+)/);
  if(lm||nm){flushTbl();const tag=lm?'ul':'ol';if(list&&list!==tag)closeList();if(!list){out.push(`<${tag}>`);list=tag}out.push(`<li>${inl((lm||nm)[1])}</li>`);continue}
  closeList();flushTbl();
  if(!l.trim())continue;
  if(m=l.match(/^#\s+(.+)/))out.push(`<h2 class="rh">${inl(m[1])}</h2>`);
  else if(m=l.match(/^##\s+(.+)/))out.push(`<h3 class="rh2">${inl(m[1])}</h3>`);
  else if(/^---+$/.test(l.trim()))out.push('<hr>');
  else if(m=l.match(/^&gt;\s?(.+)/))out.push(`<blockquote>${inl(m[1])}</blockquote>`);
  else if(m=l.match(/^\[(center|right|left)\](.*)\[\/\1\]$/))out.push(`<p class="al-${m[1]}">${inl(m[2])}</p>`);
  else out.push(`<p>${inl(l)}</p>`)}
 closeList();flushTbl();if(code!==null)out.push(`<pre><code>${code.join('\n')}</code></pre>`);
 return out.join('')}
const EM=['😀','😂','😍','😎','🤔','😢','😡','👍','👎','👏','🙏','🔥','❤️','💯','🎉','✅','❌','⚠️','⭐','🚓','🚑','🚒','🏠','💰','🔒','📌','📢','🕓','👀','🤝','🫡','💬'];
const SZ=[12,14,16,18,22,28,32],CL=['#ffffff','#ef4444','#f97316','#eab308','#22c55e','#3b82f6','#a855f7','#ec4899','#8a95ae','#000000'];
// ---- визуальный редактор: содержимое .ce превращается в нашу разметку (**, [size=], [color=] …) при отправке ----
const BLK=new Set(['P','DIV','H1','H2','H3','H4','H5','H6','UL','OL','LI','BLOCKQUOTE','HR','PRE','TABLE','TBODY','THEAD','TR']);
function toMarkup(root){
 const hex=c=>{if(!c)return null;const m=String(c).match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);if(m)return '#'+[m[1],m[2],m[3]].map(x=>(+x).toString(16).padStart(2,'0')).join('');return /^#[0-9a-f]{6}$/i.test(c)?c.toLowerCase():null};
 const W=(s,fn)=>s.split('\n').map(l=>l.trim()?fn(l):l).join('\n');
 const mk=(m,s)=>W(s,l=>{const x=l.match(/^(\s*)([\s\S]*?)(\s*)$/);return x[1]+m+x[2]+m+x[3]});
 const inl=nodes=>{let o='';for(const c of nodes){
  if(c.nodeType===3){o+=c.nodeValue.replace(/[\u00a0\u200b]/g,' ');continue}
  if(c.nodeType!==1)continue;const t=c.tagName,st=c.style||{};
  if(t==='BR'){o+='\n';continue}
  if(t==='IMG'){const u=c.getAttribute('src')||'';if(IMG_OK.test(u))o+=`[img]${u}[/img]`;continue}
  let s=inl(c.childNodes);
  if(t==='CODE'){o+=s.trim()?'`'+s.replace(/`/g,"'").replace(/\n/g,' ')+'`':s;continue}
  if(t==='A'){const h=c.getAttribute('href')||'';o+=/^https?:\/\/[^\s\]]+$/i.test(h)&&s.trim()?W(s,l=>`[url=${h}]${l}[/url]`):s;continue}
  const fs=parseInt(st.fontSize)||0;if(fs>=12&&fs<=36&&/px$/.test(st.fontSize))s=W(s,l=>`[size=${fs}]${l}[/size]`);
  const col=hex(st.color||(c.getAttribute&&c.getAttribute('color')));if(col&&col!=='#d9deea')s=W(s,l=>`[color=${col}]${l}[/color]`);
  const fw=st.fontWeight;if(t==='B'||t==='STRONG'||fw==='bold'||+fw>=600)s=mk('**',s);
  if(t==='I'||t==='EM'||st.fontStyle==='italic')s=mk('*',s);
  const td=st.textDecorationLine||st.textDecoration||'';if(t==='U'||/underline/.test(td))s=mk('++',s);
  if(t==='S'||t==='STRIKE'||t==='DEL'||/line-through/.test(td))s=mk('~~',s);
  o+=s}return o};
 const out=[];
 const lineAl=(el,l)=>{const cl=[...(el.classList||[])].map(x=>x.replace(/^al-/,'')),a=(el.style&&el.style.textAlign)||(el.getAttribute&&el.getAttribute('align'))||cl.find(x=>x==='center'||x==='right'||x==='left')||'';return a==='center'||a==='right'||a==='left'?`[${a}]${l}[/${a}]`:l};
 const blocks=(parent,pre)=>{let buf=[];
  const flush=()=>{if(!buf.length)return;const s=inl(buf);buf=[];s.split('\n').forEach(l=>{if(l.trim())out.push(pre+l.trim())})};
  for(const c of parent.childNodes){if(c.nodeType===1&&BLK.has(c.tagName)){flush();blockEl(c,pre)}else buf.push(c)}
  flush()};
 const blockEl=(el,pre)=>{const t=el.tagName;
  if(t==='HR'){out.push(pre+'---');return}
  if(t==='UL'||t==='OL'){let n=0;for(const li of el.children){if(li.tagName!=='LI')continue;
    const own=[...li.childNodes].filter(x=>!(x.nodeType===1&&(x.tagName==='UL'||x.tagName==='OL'))),s=inl(own).replace(/\n+/g,' ').trim();n++;
    if(s)out.push(pre+(t==='UL'?'- ':n+'. ')+s);[...li.children].filter(x=>x.tagName==='UL'||x.tagName==='OL').forEach(x=>blockEl(x,pre))}return}
  if(t==='PRE'){out.push(pre+'```');el.textContent.replace(/\n$/,'').split('\n').forEach(l=>out.push(l));out.push(pre+'```');return}
  if(t==='TABLE'){[...el.rows].forEach((r,i)=>{const cells=[...r.cells].map(c=>inl(c.childNodes).replace(/\n+/g,' ').replace(/\|/g,'¦').trim()||' ');out.push(pre+'| '+cells.join(' | ')+' |');if(i===0&&[...r.cells].some(c=>c.tagName==='TH'))out.push(pre+'|'+cells.map(()=>'---').join('|')+'|')});return}
  if(/^H[1-6]$/.test(t)){const s=inl(el.childNodes).replace(/\n+/g,' ').trim();if(s)out.push(pre+(t==='H1'||t==='H2'?'# ':'## ')+s);return}
  if(t==='BLOCKQUOTE'){blocks(el,'> ');return}
  if([...el.childNodes].some(c=>c.nodeType===1&&BLK.has(c.tagName))){blocks(el,pre);return}
  inl(el.childNodes).split('\n').forEach(l=>{if(l.trim())out.push(pre+lineAl(el,l.trim()))})};
 blocks(root,'');return out.join('\n')}
const dd=(k,btn,items,t,d)=>`<span class="dd"><button type="button" class="tbb" data-dd="${k}" data-tip="${t}|${d}" aria-label="${t}" aria-haspopup="true">${btn}${ic('down','cv')}</button><div class="ddm" hidden>${items}</div></span>`;
function editor(name,scope,ph,max){
 const B=(a,i,t,d,v)=>`<button type="button" class="tbb" data-a="${a}"${v?` data-v="${v}"`:''} data-tip="${t}|${d}" aria-label="${t}">${i}</button>`;
 const L=(a,arr)=>arr.map(([v,t])=>`<button type="button" data-a="${a}" data-v="${v}">${t}</button>`).join('');
 return `<div class="ed2" data-scope="${scope}" data-max="${max||5000}"><div class="etb">`
 +B('clear',ic('eraser'),'Убрать форматирование','Сбрасывает жирный, курсив, цвет, размер и заголовок у выделенного текста')
 +B('b','<b>B</b>','Жирный','Делает выделенный текст жирным. Горячая клавиша Ctrl+B')
 +B('i','<i style="font-family:serif;font-size:16px">I</i>','Курсив','Наклоняет выделенный текст. Горячая клавиша Ctrl+I')
 +dd('size',ic('type'),L('size',SZ.map(s=>[s,s+' px'])),'Размер текста','Меняет размер букв у выделенного текста')
 +dd('color',ic('palette'),`<div class="cg">${CL.map(c=>`<button type="button" data-a="color" data-v="${c}" style="background:${c}" aria-label="Цвет ${c}"></button>`).join('')}</div>`,'Цвет текста','Красит выделенный текст в выбранный цвет')
 +dd('m1',ic('dots'),L('u',[['','Подчёркнутый']])+L('s',[['','Зачёркнутый']]),'Ещё','Подчёркивание и зачёркивание выделенного текста')
 +'<span class="sep"></span>'
 +dd('al',ic('alignl'),L('align',[['left','По левому краю'],['center','По центру'],['right','По правому краю'],['justify','По ширине']]),'Выравнивание','Расположение абзаца: слева, по центру, справа или по ширине')
 +dd('para',ic('pilcrow'),L('para',[['h1','Заголовок'],['h2','Подзаголовок'],['ul','Список'],['ol','Нумерованный список'],['q','Цитата'],['hr','Разделитель'],['pre','Блок кода']]),'Абзац','Делает из строки заголовок, список, цитату, разделитель или блок кода')
 +'<span class="sep"></span>'
 +B('link',ic('link'),'Ссылка','Превращает выделенный текст в ссылку на сайт')
 +B('img',ic('img'),'Изображение','Вставляет картинку по ссылке с любого фотохостинга')
 +dd('emo',ic('smile'),`<div class="eg">${EM.map(e=>`<button type="button" data-a="emo" data-v="${e}">${e}</button>`).join('')}</div>`,'Смайлики','Вставляет эмодзи в текст')
 +B('para',ic('quote'),'Цитата','Оформляет абзац как цитату (повторное нажатие снимает)','q')
 +B('table',ic('table'),'Таблица','Вставляет таблицу 2×2, ячейки можно редактировать')
 +'<span class="sep"></span>'
 +B('undo',ic('undo'),'Отменить','Отменяет последнее действие. Горячая клавиша Ctrl+Z')
 +B('redo',ic('redo'),'Вернуть','Возвращает отменённое действие. Горячая клавиша Ctrl+Y')
 +B('code',ic('code'),'Код','Оформляет выделенный текст как код')
 +dd('draft',ic('save'),L('dr',[['save','Сохранить черновик'],['load','Вставить черновик'],['del','Удалить черновик']]),'Черновик','Сохраняет текст на этом устройстве, чтобы вернуться к нему позже')
 +`<button type="button" class="tbb pv" data-pv data-tip="Предварительный просмотр|Показывает, как сообщение будет выглядеть после публикации">${ic('pview')}<span>Предварительный просмотр</span></button></div>`
 +`<div class="ce rich" contenteditable="true" role="textbox" aria-multiline="true" aria-label="${ph||'Текст'}" data-ph="${ph||'Напишите ответ…'}"></div><textarea name="${name}" hidden></textarea><div class="pvw rich" hidden></div></div>`}
document.addEventListener('click',e=>{if(!e.target.closest('.dd'))document.querySelectorAll('.ddm').forEach(x=>x.hidden=true)});
document.addEventListener('selectionchange',()=>{const s=getSelection();if(!s||!s.rangeCount)return;const n=s.anchorNode,el=n&&(n.nodeType===1?n:n.parentElement),ce=el&&el.closest&&el.closest('.ce');if(!ce)return;const ed=ce.closest('.ed2');
 [['b','bold'],['i','italic']].forEach(([a,c])=>{const b=ed.querySelector(`[data-a="${a}"]`);if(b)b.classList.toggle('on',document.queryCommandState(c))})});
// подсказка с названием и описанием кнопки: появляется, если держать курсор на кнопке 5 секунд (или сразу при фокусе с клавиатуры)
const TIP_MS=5000,tipEl=document.createElement('div');tipEl.className='tip';tipEl.hidden=true;tipEl.setAttribute('role','tooltip');document.body.append(tipEl);
let tipT=0;
const hideTip=()=>{clearTimeout(tipT);tipEl.hidden=true};
const showTip=el=>{const [t,d]=el.dataset.tip.split('|');tipEl.innerHTML=`<b>${esc(t)}</b>${esc(d||'')}`;tipEl.hidden=false;const r=el.getBoundingClientRect();tipEl.style.left=Math.max(8,Math.min(r.left,innerWidth-tipEl.offsetWidth-8))+'px';tipEl.style.top=(r.bottom+8)+'px'};
document.addEventListener('mouseover',e=>{const b=e.target.closest&&e.target.closest('[data-tip]');hideTip();if(b)tipT=setTimeout(()=>showTip(b),TIP_MS)});
document.addEventListener('mouseout',e=>{const r=e.relatedTarget;if(!r||!r.closest||!r.closest('[data-tip]'))hideTip()});
document.addEventListener('mousedown',hideTip);document.addEventListener('scroll',hideTip,true);
document.addEventListener('focusin',e=>{const b=e.target.closest&&e.target.closest('[data-tip]');hideTip();if(b&&e.target.matches(':focus-visible'))showTip(b)});
function wireEditor(f){
 const ed=f.querySelector('.ed2'),ce=ed.querySelector('.ce'),ta=ed.querySelector('textarea'),pv=ed.querySelector('.pvw'),key='rb_draft_'+ed.dataset.scope,max=+ed.dataset.max;
 const sync=()=>{if(!ce.textContent.trim()&&!ce.querySelector('img,table,hr'))ce.innerHTML='';ta.value=toMarkup(ce)};
 const cmd=(c,v)=>{ce.focus();document.execCommand(c,false,v)},css=on=>document.execCommand('styleWithCSS',false,on);
 let saved=null;const keep=()=>{const s=getSelection();saved=s.rangeCount?s.getRangeAt(0).cloneRange():null},back=()=>{ce.focus();if(saved){const s=getSelection();s.removeAllRanges();s.addRange(saved)}};
 const LS={get:()=>{try{return localStorage.getItem(key)}catch(x){return null}},set:v=>{try{localStorage.setItem(key,v);return true}catch(x){return false}},del:()=>{try{localStorage.removeItem(key)}catch(x){}}};
 const act=async(a,v)=>{ce.focus();
  if(a==='b'){css(false);cmd('bold')}else if(a==='i'){css(false);cmd('italic')}else if(a==='u'){css(false);cmd('underline')}else if(a==='s'){css(false);cmd('strikeThrough')}
  else if(a==='size'){css(false);cmd('fontSize','7');const sp=[];ce.querySelectorAll('font[size="7"]').forEach(x=>{const n=document.createElement('span');n.style.fontSize=v+'px';while(x.firstChild)n.appendChild(x.firstChild);x.replaceWith(n);n.querySelectorAll('span').forEach(q=>{q.style.fontSize=''});sp.push(n)});
   if(sp.length){const r=document.createRange();r.setStartBefore(sp[0]);r.setEndAfter(sp[sp.length-1]);const s=getSelection();s.removeAllRanges();s.addRange(r)}}
  else if(a==='color'){css(true);cmd('foreColor',v);css(false)}
  else if(a==='clear'){css(false);cmd('removeFormat');cmd('unlink');cmd('formatBlock','<p>')}
  else if(a==='align')cmd({left:'justifyLeft',center:'justifyCenter',right:'justifyRight',justify:'justifyFull'}[v]);
  else if(a==='para'){
   if(v==='h1')cmd('formatBlock','<h2>');else if(v==='h2')cmd('formatBlock','<h3>');
   else if(v==='ul')cmd('insertUnorderedList');else if(v==='ol')cmd('insertOrderedList');
   else if(v==='q'){const n=getSelection().anchorNode,el=n&&(n.nodeType===1?n:n.parentElement);cmd('formatBlock',el&&el.closest('blockquote')?'<p>':'<blockquote>')}
   else if(v==='hr')cmd('insertHorizontalRule');else if(v==='pre')cmd('formatBlock','<pre>')}
  else if(a==='link'){keep();const v=await uiAsk({title:'Вставить ссылку',text:'Выделенный текст станет ссылкой. Если ничего не выделено, вставится сам адрес.',fields:[{name:'u',label:'Адрес ссылки',type:'url',ph:'https://…',req:1}],ok:'Вставить',check:v=>/^https?:\/\/[^\s\]]+$/i.test(v.u.trim())?'':'Ссылка должна начинаться с https:// и не содержать пробелов'});if(!v)return;const u=v.u.trim();back();if(getSelection().isCollapsed)cmd('insertHTML',`<a href="${esc(u)}">${esc(u)}</a>`);else cmd('createLink',u)}
  else if(a==='img'){keep();const v=await uiAsk({title:'Вставить изображение',text:'Подойдёт ссылка на картинку с любого фотохостинга (начинается с https://).',fields:[{name:'u',label:'Адрес изображения',type:'url',ph:'https://i.imgur.com/…',req:1}],ok:'Вставить',check:v=>IMG_OK.test(v.u.trim())?'':'Нужна ссылка вида https://… на изображение'});if(!v)return;back();cmd('insertImage',v.u.trim())}
  else if(a==='emo')cmd('insertText',v);
  else if(a==='table')cmd('insertHTML','<table class="ptbl"><tr><th>Заголовок</th><th>Заголовок</th></tr><tr><td>Текст</td><td>Текст</td></tr></table><p><br></p>');
  else if(a==='undo')cmd('undo');else if(a==='redo')cmd('redo');
  else if(a==='code'){const t=String(getSelection());if(t.includes('\n'))cmd('formatBlock','<pre>');else cmd('insertHTML',`<code>${esc(t||'код')}</code>`)}
  else if(a==='dr'){if(v==='save'){const m=toMarkup(ce);if(!m.trim())return toast('Нечего сохранять',1);const ok=LS.set(m);toast(ok?'Черновик сохранён на этом устройстве':'Не удалось сохранить черновик',!ok)}
   else if(v==='load'){const d=LS.get();if(!d)return toast('Черновика нет',1);cmd('insertHTML',rich(d));toast('Черновик вставлен')}else{LS.del();toast('Черновик удалён')}}
  sync()};
 try{document.execCommand('defaultParagraphSeparator',false,'p')}catch(x){}
 ce.addEventListener('input',sync);
 ce.addEventListener('paste',e=>{e.preventDefault();cmd('insertText',(e.clipboardData||window.clipboardData).getData('text/plain'));sync()});
 ce.addEventListener('drop',e=>e.preventDefault());
 ed.querySelector('.etb').addEventListener('mousedown',e=>{if(e.target.closest('button'))e.preventDefault()});
 ed.querySelectorAll('[data-dd]').forEach(b=>b.onclick=e=>{e.stopPropagation();const m=b.nextElementSibling,open=m.hidden;document.querySelectorAll('.ddm').forEach(x=>x.hidden=true);m.hidden=!open});
 ed.querySelector('.etb').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;document.querySelectorAll('.ddm').forEach(x=>x.hidden=true);act(b.dataset.a,b.dataset.v)});
 ed.querySelector('[data-pv]').onclick=e=>{sync();const on=pv.hidden;pv.hidden=!on;ce.hidden=on;if(on)pv.innerHTML=ta.value.trim()?rich(ta.value):'<span class="mu">Пока пусто</span>';e.currentTarget.querySelector('span').textContent=on?'Редактировать':'Предварительный просмотр'};
 f.addEventListener('submit',e=>{sync();if(ta.value.length>max){e.preventDefault();e.stopImmediatePropagation();toast(`Слишком длинный текст: ${ta.value.length} из ${max} символов`,1)}},true)}
function topic(id){
 const t=topics.find(x=>x.id==id);if(!t)return nf();
 const s=secOf(t.sec),md=mod(),dv=devOn(),lim=restricted(),me=!!(S&&S.name)&&!lim,mine=n=>!!S&&S.name===n;
 const menu=md?`<span class="dd"><button type="button" class="btn sm" data-dd="mt">${ic('gear')}Модерация${ic('down','cv')}</button><div class="ddm" hidden><button type="button" data-m="pin">${t.pinned?'Открепить тему':'Закрепить тему'}</button><button type="button" data-m="lock">${t.locked?'Открыть тему':'Закрыть тему'}</button><button type="button" data-m="label">Изменить статус темы…</button><button type="button" data-m="move">Переместить…</button></div></span>`:'';
 const stBtn=dv&&t.sec==='reports'?`<button type="button" class="btn sm pr" data-m="status">${ic('shield')}Выдать статус…</button>`:'';
 const delBtn=!lim&&(md||(mine(t.author)&&t.posts.length<=1))?`<button type="button" class="btn sm dg" data-m="del">${ic('trash')}Удалить тему</button>`:'';
 const post=(p,i)=>{
  if(S&&isIgnore(p.a)&&!shown.has(p.id))return `<article class="card post ign"><div class="pb" style="grid-column:1/-1">Сообщение скрыто: ${esc(disp(p.a))} в вашем игноре. <button class="btn sm" data-sh="${p.id}">Показать</button></div></article>`;
  const own=mine(p.a),canDel=i>0&&((own&&!lim)||md);
  return `<article class="card post" style="--d:${Math.min(i,5)}"><div class="who" style="--rc:${rc(p.a)}"><a href="#/u/${p.a}" data-u="${p.a}">${av(p.a,'xl ring')}</a><a class="wn" href="#/u/${p.a}"><b>${esc(disp(p.a))}</b></a><span class="wt">${rtitle(p.a)}</span>${role(p.a)}</div><div class="pb"><div class="ptop"><span title="${fmt(p.ts)}">${fdate(p.ts)}${p.ed?` · изменено ${ago(p.ed)}`:''}</span><span class="pr">${S&&S.name&&!own?`<button data-rp="${p.id}" aria-label="Пожаловаться на сообщение" title="Пожаловаться">${ic('flag')}</button>`:''}${own&&me?`<button data-ed="${p.id}" aria-label="Редактировать" title="Редактировать">${ic('pen')}</button>`:''}${canDel?`<button data-p="${p.id}" aria-label="Удалить сообщение" title="Удалить">${ic('trash')}</button>`:''}<button data-cp="1" aria-label="Скопировать ссылку на тему" title="Скопировать ссылку">${ic('bm')}</button><span>#${i+1}</span></span></div><div class="rich">${rich(p.t)}</div>${rxBar(p)}</div></article>`};
 const foot=t.locked&&!md?`<div class="card empty">${ic('lock')}<div>Тема закрыта. Отвечать нельзя.</div></div>`:me?`<form class="rform" id="rf"><div class="rav">${av(S.name,'xl')}</div><div class="rbody">${editor('t','t'+t.id,'Напишите ответ…')}<div class="ract"><button class="btn pr">${ic('reply')}Ответ</button></div></div></form>`:S&&S.name?`<div class="card empty">Ваш аккаунт ограничен администрацией: писать нельзя.</div>`:`<div class="card empty">Чтобы ответить, <a href="#" id="l2" style="color:var(--ac2);font-weight:600">войдите</a> на форум.</div>`;
 app.innerHTML=`<div class="crumbs"><a href="#/">Форум</a>/${s.parent?`<a href="#/s/${s.parent}">${secOf(s.parent).t}</a>/`:''}<a href="#/s/${s.id}">${s.t}</a>/<span>${esc(t.title)}</span></div><div class="ph"><div style="flex:1"><h1>${pills(t)}${esc(t.title)}</h1>${t.sec==='reports'?'<p class="mu" style="margin:6px 0 0;font-size:13px">🔒 Эту жалобу видят только автор и администрация.</p>':''}</div>${stBtn}${delBtn}${menu}</div>${t.posts.map(post).join('')}${foot}`;
 const rf=$('#rf');
 if(rf){wireEditor(rf);rf.onsubmit=async e=>{e.preventDefault();const body=new FormData(e.target).get('t').trim();if(!body)return toast('Напишите текст ответа',1);const r=await sb.from('posts').insert({topic_id:t.id,author_id:S.id,body});if(r.error)return toast(em(r.error),1);await refresh();topic(id);toast('Ответ опубликован')}}
 const l2=$('#l2');if(l2)l2.onclick=e=>{e.preventDefault();modal('login')};
 app.querySelectorAll('[data-r]').forEach(b=>b.onclick=async()=>{if(!me)return toast('Войдите, чтобы ставить реакции',1);const [pid,k]=b.dataset.r.split(':'),has=reacts.some(r=>String(r.post_id)===pid&&r.user_id===S.id&&r.kind===k);
  const r=has?await sb.from('reactions').delete().eq('post_id',pid).eq('user_id',S.id).eq('kind',k):await sb.from('reactions').insert({post_id:+pid,user_id:S.id,kind:k});
  if(r.error)return toast('Реакции не включены: выполните reactions.sql в Supabase',1);await loadReacts();topic(id)});
 app.querySelectorAll('[data-sh]').forEach(b=>b.onclick=()=>{shown.add(+b.dataset.sh);topic(id)});
 app.querySelectorAll('[data-cp]').forEach(b=>b.onclick=()=>{const u=location.href.split('#')[0]+'#/t/'+t.id;navigator.clipboard?navigator.clipboard.writeText(u).then(()=>toast('Ссылка на тему скопирована'),()=>toast('Не удалось скопировать',1)):toast('Не удалось скопировать',1)});
 app.querySelectorAll('[data-p]').forEach(b=>b.onclick=async()=>{if(!await uiConfirm('Удалить сообщение?','Это действие нельзя отменить.','Удалить',true))return;const r=await sb.rpc('delete_post',{p_post:+b.dataset.p});if(r.error)return toast(modErr(r.error),1);await refresh();topic(id)});
 app.querySelectorAll('[data-ed]').forEach(b=>b.onclick=()=>{const pid=+b.dataset.ed,p=t.posts.find(x=>x.id===pid),box=b.closest('.pb').querySelector('.rich');if(!p||!box)return;
  const f=document.createElement('form');f.innerHTML=editor('t','edit'+pid,'Текст сообщения',5000)+'<div class="bt" style="justify-content:flex-end;margin-top:10px"><button type="button" class="btn sm" data-x>Отмена</button><button class="btn pr sm">Сохранить</button></div>';
  box.replaceWith(f);wireEditor(f);const ce=f.querySelector('.ce');ce.innerHTML=rich(p.t);ce.dispatchEvent(new Event('input'));ce.focus();
  f.querySelector('[data-x]').onclick=()=>topic(id);
  f.onsubmit=async e=>{e.preventDefault();const body=new FormData(f).get('t').trim();if(!body)return toast('Сообщение не может быть пустым',1);const r=await sb.from('posts').update({body}).eq('id',pid).select('id');if(r.error||!r.data.length)return toast(em(r.error),1);await refresh();topic(id);toast('Сообщение изменено')}});
 app.querySelectorAll('[data-rp]').forEach(b=>b.onclick=async()=>{if(!S||!S.name)return toast('Войдите, чтобы пожаловаться',1);
  const v=await uiAsk({title:'Пожаловаться на сообщение',text:'Опишите, что нарушает правила. Жалобу увидят только модераторы.',fields:[{name:'r',label:'Причина',type:'textarea',ph:'Например: оскорбления, реклама, обман…',req:1,max:500}],ok:'Отправить',check:v=>v.r.trim().length<3?'Опишите причину подробнее':''});if(!v)return;
  const r=await sb.from('post_reports').insert({post_id:+b.dataset.rp,reporter:S.id,reason:v.r.trim()});if(r.error)return toast(r.error.code==='23505'?'Вы уже жаловались на это сообщение':modErr(r.error),1);toast('Жалоба отправлена модераторам')});
 const modAct=async k=>{const fail=m=>toast(m||'Недостаточно прав для этого действия.',1);
  if(k==='pin'||k==='lock'){const r=await sb.rpc('set_topic_flags',{p_topic:t.id,p_pinned:k==='pin'?!t.pinned:null,p_locked:k==='lock'?!t.locked:null});if(r.error)return fail(modErr(r.error))}
  else if(k==='del'){if(!await uiConfirm('Удалить тему?','Тема и все ответы будут удалены без возможности восстановления.','Удалить',true))return;const r=await sb.rpc('delete_topic',{p_topic:t.id});if(r.error)return fail(modErr(r.error));await refresh();location.hash='#/s/'+t.sec;toast('Тема удалена');return}
  else if(k==='label'){const v=await uiAsk({title:'Статус темы',fields:[{name:'l',label:'Статус',type:'select',options:[['','Без статуса']].concat(Object.keys(LB).map(x=>[x,LB[x][0]])),value:t.label||''}],ok:'Применить'});if(!v)return;const r=await sb.rpc('set_label',{p_topic:t.id,p_label:v.l||null});if(r.error)return fail(modErr(r.error))}
  else if(k==='move'){const v=await uiAsk({title:'Переместить тему',fields:[{name:'s',label:'Раздел',type:'select',options:ALL.filter(x=>x.id!==t.sec).map(x=>[x.id,x.t])}],ok:'Переместить'});if(!v)return;const r=await sb.rpc('move_topic',{p_topic:t.id,p_sec:v.s});if(r.error)return fail(modErr(r.error))}
  else if(k==='status'){const v=await uiAsk({title:'Статус жалобы',text:'Автор жалобы получит уведомление.',fields:[{name:'s',label:'Статус',type:'select',options:Object.keys(ST).map(x=>[x,ST[x][0]]),value:t.status||'new'}],ok:'Выдать статус'});if(!v)return;const r=await sb.rpc('set_report_status',{p_topic:t.id,p_status:v.s});if(r.error)return fail(modErr(r.error))}
  await refresh();topic(id);toast('Готово')};
 app.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{document.querySelectorAll('.ddm').forEach(x=>x.hidden=true);modAct(b.dataset.m)});
 bindDD(app)}
function newTopic(id){
 const s=secOf(id);if(!s)return nf();if(!canPost(s)){location.hash='#/s/'+id;return}
 const crumbs=`<div class="crumbs"><a href="#/">Форум</a>/${s.parent?`<a href="#/s/${s.parent}">${secOf(s.parent).t}</a>/`:''}<a href="#/s/${id}">${s.t}</a>/<span>Новая тема</span></div>`;
 const done=async(tid,title,body)=>{await refresh();
  if(!topics.some(x=>x.id==tid)){await new Promise(z=>setTimeout(z,700));await refresh()}
  if(!topics.some(x=>x.id==tid)){const n=Date.now();topics.unshift({id:tid,sec:id,title,author:S.name,ts:n,pinned:false,locked:false,label:null,status:id==='reports'?'new':null,posts:[{id:0,a:S.name,t:body,ts:n,ed:0}]})}
  location.hash='#/t/'+tid;toast(id==='reports'?'Жалоба отправлена':'Тема опубликована')};
 if(id==='reports'){
  app.innerHTML=crumbs+`<form class="card box" id="nf"><h2 style="margin:0">Жалоба</h2><p class="mu" style="margin:0">🔒 Жалобу увидите только вы и администрация проекта. Заполните все поля.</p><div class="two"><label>Ник нарушителя<input name="who" maxlength="60" required></label><label>Дата и время нарушения<input name="when" maxlength="60" required placeholder="Например: 21.12.2026, около 18:30"></label></div><label>Суть нарушения<textarea name="what" maxlength="2000" required style="min-height:120px"></textarea></label><label>Доказательства (ссылки на видео или скриншоты)<textarea name="proof" maxlength="1500" required style="min-height:90px" placeholder="Каждая ссылка с новой строки"></textarea></label><div><button class="btn pr">Отправить жалобу</button></div></form>`;
  $('#nf').onsubmit=async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target)),who=d.who.trim(),
   links=t=>t.replace(/https?:\/\/[^\s\]]+/g,u=>/\.(png|jpe?g|gif|webp)(\?.*)?$/i.test(u)&&IMG_OK.test(u)?`[img]${u}[/img]`:`[url=${u}]${u}[/url]`),
   body=`# Жалоба на ${who}\n**Нарушитель:** ${who}\n**Дата и время:** ${d.when.trim()}\n**Суть нарушения:** ${d.what.trim()}\n**Доказательства:** ${links(d.proof.trim())}`,title='Жалоба на '+who;
   if(body.length>5000)return toast('Слишком длинный текст жалобы',1);
   const r=await sb.rpc('create_topic',{p_sec:id,p_title:title,p_body:body,p_label:null});if(r.error)return toast(modErr(r.error),1);await done(r.data,title,body)};
  return}
 const lbs=(staff()?STAFF_LB:[]).concat(USER_LB);
 app.innerHTML=crumbs+`<form class="card box" id="nf"><div class="two"><label>Заголовок<input name="h" minlength="3" maxlength="120" required></label><label>Статус темы<select name="lb"><option value="">Без статуса</option>${lbs.map(k=>`<option value="${k}">${LB[k][0]}</option>`).join('')}</select></label></div><div class="fld"><span class="lbl">Текст</span>${editor('t','new-'+id,'Текст темы…')}</div><div><button class="btn pr">Опубликовать</button></div></form>`;
 wireEditor($('#nf'));
 $('#nf').onsubmit=async e=>{e.preventDefault();const d=new FormData(e.target),title=d.get('h').trim(),body=d.get('t').trim();
  if(!body)return toast('Напишите текст темы',1);
  const r=await sb.rpc('create_topic',{p_sec:id,p_title:title,p_body:body,p_label:d.get('lb')||null});if(r.error)return toast(modErr(r.error),1);await done(r.data,title,body)}}
const shown=new Set();let repF='all';
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-f]');if(b){repF=b.dataset.f;route(true)}});
document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('[data-sec]');if(c){e.preventDefault();e.stopPropagation();location.hash='#/s/'+c.dataset.sec}});
const isOnline=p=>!!(p&&p.last_seen&&Date.now()-new Date(p.last_seen)<5*60000);
const ago=t=>{const m=Math.floor((Date.now()-t)/60000);return m<2?'Только что':m<60?m+' мин назад':m<1440?Math.floor(m/60)+' ч назад':fdate(t)};
const touch=()=>{if(S&&S.name)sb.rpc('touch_seen').then(()=>{},()=>{})};
let extraP=null,extraAt=0;
const ensureExtra=()=>(extraP&&Date.now()-extraAt<30000)?extraP:loadExtra();
function loadExtra(){extraAt=Date.now();return extraP=loadExtra0()}
async function loadExtra0(){
 const r=await Promise.all([sb.from('wall').select('id,profile_id,author_id,parent_id,body,created_at').order('created_at',{ascending:true}).limit(800),sb.from('wall_likes').select('wall_id,user_id'),sb.from('follows').select('follower,target'),S?sb.from('ignores').select('user_id,target'):Promise.resolve({data:[]})]);
 [wall,wlikes,follows,ignores]=r.map(x=>x.error||!x.data?[]:x.data)}
const isFollow=n=>!!S&&follows.some(f=>f.follower===S.id&&f.target===prof(n).id),isIgnore=n=>!!S&&ignores.some(x=>x.user_id===S.id&&x.target===prof(n).id);
const socErr=e=>/relation|does not exist|schema cache/i.test(e.message||'')?'Эта функция не включена: выполните profile_social.sql в Supabase.':em(e);
async function toggleFollow(n){if(!S||!S.name)return toast('Войдите, чтобы подписаться',1);const id=prof(n).id,has=isFollow(n);
 const r=has?await sb.from('follows').delete().eq('follower',S.id).eq('target',id):await sb.from('follows').insert({follower:S.id,target:id});
 if(r.error)return toast(socErr(r.error),1);await loadExtra();toast(has?'Вы отписались':'Вы подписались')}
async function toggleIgnore(n){if(!S||!S.name)return toast('Войдите, чтобы добавить в игнор',1);const id=prof(n).id,has=isIgnore(n);
 const r=has?await sb.from('ignores').delete().eq('user_id',S.id).eq('target',id):await sb.from('ignores').insert({user_id:S.id,target:id});
 if(r.error)return toast(socErr(r.error),1);await loadExtra();toast(has?'Игнор снят':'Пользователь в игноре: его сообщения скрыты')}
function ustat(n){const id=prof(n).id,mine=new Set();let ps=0;topics.forEach(t=>t.posts.forEach(p=>{if(p.a===n){ps++;mine.add(p.id)}}));
 const rx=reacts.filter(r=>mine.has(r.post_id)&&r.user_id!==id).length,tc=topics.filter(t=>t.author===n).length;
 return{ps,rx,tc,pts:ps+tc*3+rx*2,fl:follows.filter(f=>f.target===id).length}}
function lastAct(n){const p=prof(n);let lp=null;topics.forEach(t=>t.posts.forEach(x=>{if(x.a===n&&(!lp||x.ts>lp.ts))lp={ts:x.ts,t:t.title}}));
 const seen=p.last_seen?+new Date(p.last_seen):0,best=Math.max(lp?lp.ts:0,seen);if(!best)return 'нет данных';
 return ago(best)+(lp&&lp.ts>=seen-120000?` · писал(а) в теме «${esc(lp.t.slice(0,40))}»`:'')}
let popEl=null;
function hidePop(){const d=$('#pop');if(d)d.remove()}
function showPop(n,el){hidePop();const p=prof(n);if(!p.id)return;const st=ustat(n),me=S&&S.id===p.id;
 const d=document.createElement('div');d.className='pop';d.id='pop';d.style.setProperty('--rc',rc(n));
 d.innerHTML=`<div class="pt"><button class="pav" data-go="${n}" aria-label="Открыть профиль">${av(n,'xl')}</button><div><b class="pn">${esc(disp(n))}</b>${role(n)}<div class="pi">${esc(rtitle(n))}</div><div class="pi mu">Регистрация: <b>${fdate(p.created_at)}</b></div><div class="pi mu">Последняя активность: <b>${lastAct(n)}</b></div></div></div><div class="pb2"><div class="pst"><div><span>Сообщения</span><b>${st.ps}</b></div><div><span>Реакции</span><b>${st.rx}</b></div><div><span>Баллы</span><b>${st.pts}</b></div></div>${me?'':`<div class="bt2"><button class="btn sm" data-fl="${n}">${isFollow(n)?'Отписаться':'Подписаться'}</button><button class="btn sm" data-ig="${n}">${isIgnore(n)?'Убрать из игнора':'+ В игнор'}</button></div>`}</div>`;
 document.body.append(d);
 if(el&&el.isConnected){const r=el.getBoundingClientRect();let x=Math.max(12,Math.min(r.left,innerWidth-d.offsetWidth-12)),y=r.bottom+8;if(y+d.offsetHeight>innerHeight-12)y=Math.max(12,r.top-d.offsetHeight-8);d.style.left=x+'px';d.style.top=y+'px'}else{d.style.left='12px';d.style.top='80px'}}
document.addEventListener('click',async e=>{
 const g=e.target.closest('[data-go]');if(g){const n=g.dataset.go;hidePop();location.hash='#/u/'+n;return}
 const f=e.target.closest('[data-fl]');if(f){const n=f.dataset.fl;await toggleFollow(n);showPop(n,popEl);route(true);return}
 const i=e.target.closest('[data-ig]');if(i){const n=i.dataset.ig;await toggleIgnore(n);showPop(n,popEl);route(true);return}
 const u=e.target.closest('[data-u]');if(u){e.preventDefault();popEl=u;ensureExtra().then(()=>showPop(u.dataset.u,u));return}
 if(!e.target.closest('#pop'))hidePop()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')hidePop()});
function members(){
 const ord={dev:0,admin:1,user:2},all=[...profiles].sort((a,b)=>ord[a.role]-ord[b.role]||(a.created_at<b.created_at?1:-1)),ps=n=>topics.reduce((a,t)=>a+t.posts.filter(p=>p.a===n).length,0);
 app.innerHTML=`<div class="crumbs"><a href="#/">Форум</a>/<span>Участники</span></div><div class="ph"><div><h1>Участники</h1><p>Все зарегистрированные игроки</p></div></div><div class="mg">${all.map((u,i)=>`<a class="card mc" href="#/u/${u.nick}" style="--d:${Math.min(i,8)}"><span style="--rc:${rc(u.nick)}">${av(u.nick,'l ring')}</span><b>${esc(disp(u.nick))}</b>${role(u.nick)}<span class="mu">@${esc(u.nick)}</span><span class="mu">${ps(u.nick)} сообщ. · с ${new Date(u.created_at).toLocaleDateString('ru-RU')}</span></a>`).join('')||'<div class="card empty">Пока никого нет.</div>'}</div>`}
function userPage(n,tab){
 tab=tab||'wall';const p=prof(n);if(!p.id)return nf();
 const st=ustat(n),me=S&&S.id===p.id,on=isOnline(p),tabs=[['wall','Сообщения профиля'],['activity','Недавняя активность'],['content','Контент'],['info','Информация']];
 app.innerHTML=`<div class="crumbs"><a href="#/">Форум</a>/<a href="#/members">Участники</a>/<span>${esc(disp(n))}</span></div>
 <section class="card prof" style="--rc:${rc(n)};--d:1"><div class="ph1"><div class="pavw">${av(n,'huge')}<span class="odot${on?' on':''}" title="${on?'Сейчас на форуме':'Не в сети'}"></span></div><div class="pinfo"><h1>${esc(disp(n))}</h1>${role(n)}<div class="pl">${esc(rtitle(n))} · @${esc(n)}</div><div class="pl mu">Регистрация: <b>${fdate(p.created_at)}</b></div><div class="pl mu">Последняя активность: <b>${lastAct(n)}</b></div>${stLine(p)}</div></div>
 <div class="ph2"><div class="pst"><div><span>Сообщения</span><b>${st.ps}</b></div><div><span>Реакции</span><b>${st.rx}</b></div><div><span>Баллы</span><b>${st.pts}</b></div><div><span>Подписчики</span><b>${st.fl}</b></div></div><div class="bt2">${me?`<a class="btn sm" href="#/profile">${ic('user')}Редактировать профиль</a>`:`<button class="btn sm" id="fl">${isFollow(n)?'Отписаться':'Подписаться'}</button><button class="btn sm" id="ig">${isIgnore(n)?'Убрать из игнора':'+ В игнор'}</button>`}<a class="btn sm" href="#/u/${n}/activity">Найти</a>${mgMenu(p,me)}</div></div>
 <nav class="ptabs">${tabs.map(([k,t])=>`<a href="#/u/${n}/${k}" class="${k===tab?'on':''}">${t}</a>`).join('')}</nav></section><div id="tabc"></div>`;
 const tc=$('#tabc'),fl=$('#fl'),ig=$('#ig'),ra=$('#ra');
 if(fl)fl.onclick=async()=>{await toggleFollow(n);userPage(n,tab)};
 if(ig)ig.onclick=async()=>{await toggleIgnore(n);userPage(n,tab)};
 bindDD(app);
 app.querySelectorAll('[data-mg]').forEach(b=>b.onclick=async()=>{document.querySelectorAll('.ddm').forEach(x=>x.hidden=true);const k=b.dataset.mg;let r;
  if(k==='role'){const v=await uiAsk({title:'Роль участника',text:'Роль определяет права на форуме. Права администрации работают после входа с кодом 2FA.',fields:[{name:'r',label:'Роль',type:'select',options:['user','helper','moderator','curator','staff','admin'].map(x=>[x,RT[x]]),value:p.role}],ok:'Назначить'});if(!v)return;r=await adminRpc('set_role',{target:p.id,new_role:v.r})}
  else if(k==='ban'){const v=await uiAsk({title:'Блокировка аккаунта',text:'Игрок не сможет входить и писать. Все его сессии будут завершены.',fields:[{name:'h',label:'Срок',type:'select',options:[['1','1 час'],['24','1 день'],['168','7 дней'],['720','30 дней'],['0','Навсегда']],value:'24'},{name:'r',label:'Причина',type:'textarea',req:1,max:300,ph:'Что нарушил игрок'},{name:'n',label:'Для подтверждения введите ник: '+p.nick,type:'text',req:1}],ok:'Заблокировать',danger:true,check:v=>v.n.trim().toLowerCase()===p.nick.toLowerCase()?'':'Ник введён неверно'});if(!v)return;r=await adminRpc('ban_user',{target:p.id,p_hours:+v.h,reason:v.r.trim()})}
  else if(k==='unban'){if(!await uiConfirm('Снять блокировку?','Игрок снова сможет входить и писать.','Снять'))return;r=await adminRpc('unban_user',{target:p.id})}
  else if(k==='deact'){const v=await uiAsk({title:'Деактивировать аккаунт?',text:'Игрок не сможет входить. Его темы и сообщения останутся на форуме.',fields:[{name:'n',label:'Для подтверждения введите ник: '+p.nick,type:'text',req:1}],ok:'Деактивировать',danger:true,check:v=>v.n.trim().toLowerCase()===p.nick.toLowerCase()?'':'Ник введён неверно'});if(!v)return;r=await adminRpc('set_active',{target:p.id,active:false})}
  else if(k==='act'){r=await adminRpc('set_active',{target:p.id,active:true})}
  if(r&&r.cancelled)return;if(r&&r.error)return toast(modErr(r.error),1);await refresh();userPage(n,tab);toast('Готово')});
 if(tab==='activity'){
  const rows=topics.flatMap(t=>t.posts.map((x,i)=>({t,x,i}))).filter(o=>o.x.a===n).sort((a,b)=>b.x.ts-a.x.ts).slice(0,25);
  tc.innerHTML=`<div class="card" style="margin-top:22px">${rows.length?rows.map(o=>`<a class="trow" href="#/t/${o.t.id}" style="grid-template-columns:1fr 150px"><span class="rt"><b>${o.i?'Ответил(а) в теме':'Создал(а) тему'} «${esc(o.t.title)}»</b><small>${esc(o.x.t.replace(/\s+/g,' ').slice(0,140))}</small></span><span class="lt">${fdate(o.x.ts)}</span></a>`).join(''):'<div class="empty">Активности пока нет.</div>'}</div>`}
 else if(tab==='content'){
  const rows=topics.filter(t=>t.author===n).sort((a,b)=>b.ts-a.ts);
  tc.innerHTML=`<div class="card" style="margin-top:22px">${rows.length?rows.map(t=>`<a class="trow" href="#/t/${t.id}" style="grid-template-columns:1fr 90px 150px"><span class="rt"><b>${esc(t.title)}</b><small>${esc(secOf(t.sec).t)}</small></span><span class="n"><b>${t.posts.length-1}</b><small>Ответы</small></span><span class="lt">${fdate(t.posts[0].ts)}</span></a>`).join(''):'<div class="empty">Тем пока нет.</div>'}</div>`}
 else if(tab==='info'){
  tc.innerHTML=`<div class="card box" style="margin-top:22px"><div class="two"><div><span class="lbl">Никнейм</span><div>@${esc(n)}</div></div><div><span class="lbl">Роль</span><div>${role(n)}</div></div><div><span class="lbl">Регистрация</span><div>${fdate(p.created_at)}</div></div><div><span class="lbl">Подписчики</span><div>${st.fl}</div></div></div><div><span class="lbl">О себе</span>${p.bio?`<p class="bio">${esc(p.bio)}</p>`:'<p class="mu" style="margin:6px 0 0">Описание не добавлено</p>'}</div></div>`}
 else{
  const au=id=>{const u=profiles.find(x=>x.id===id);return u?u.nick:'?'},ign=id=>!!S&&ignores.some(x=>x.user_id===S.id&&x.target===id),can=w=>!!S&&(w.author_id===S.id||w.profile_id===S.id||devOn());
  const like=w=>{const L=wlikes.filter(l=>l.wall_id===w.id);return `<button class="lk${S&&L.some(l=>l.user_id===S.id)?' on':''}" data-wl="${w.id}">👍 Нравится${L.length?' · '+L.length:''}</button>`};
  const rows=wall.filter(w=>w.profile_id===p.id&&!w.parent_id&&!ign(w.author_id)).sort((a,b)=>a.created_at<b.created_at?1:-1);
  const composer=S&&S.name?`<form class="card wc" id="wf"><a href="#/u/${S.name}" data-u="${S.name}">${av(S.name)}</a><div class="wbox" id="wb"><button type="button" class="fake" id="fk">${ic('pen')}${me?'Напишите что-нибудь…':'Напишите '+esc(disp(n))+'…'}</button></div></form>`:`<div class="card empty" style="margin-top:22px">Войдите, чтобы писать на стене.</div>`;
  tc.innerHTML=composer+(rows.length?rows.map(w=>{const a=au(w.author_id),cs=wall.filter(c=>c.parent_id===w.id&&!ign(c.author_id));
   return `<article class="card wp"><a href="#/u/${a}" data-u="${a}">${av(a)}</a><div class="wpb"><div class="wh"><a href="#/u/${a}"><b>${esc(disp(a))}</b></a><span class="mu">· ${fdate(w.created_at)}</span>${can(w)?`<button class="ico" data-wd="${w.id}" aria-label="Удалить">${ic('trash')}</button>`:''}</div><div class="rich">${rich(w.body)}</div><div class="wl">${like(w)}</div>${cs.map(c=>{const ca=au(c.author_id);return `<div class="wcm"><a href="#/u/${ca}" data-u="${ca}">${av(ca)}</a><div style="flex:1;min-width:0"><div class="wh"><b>${esc(disp(ca))}</b><span class="mu">· ${fdate(c.created_at)}</span>${can(c)?`<button class="ico" data-wd="${c.id}" aria-label="Удалить">${ic('trash')}</button>`:''}</div><div class="rich">${rich(c.body)}</div></div></div>`}).join('')}${S&&S.name?`<form class="cf" data-wc="${w.id}"><input name="t" placeholder="Напишите комментарий…" maxlength="1000" required></form>`:''}</div></article>`}).join(''):`<div class="card empty">${ic('inbox')}<div>На стене пока ничего нет.</div></div>`);
  const reload=async()=>{await loadExtra();userPage(n,'wall')};
  const wf=$('#wf'),fk=$('#fk');if(fk)fk.onclick=()=>{$('#wb').innerHTML=editor('t','wall'+p.id,'Напишите что-нибудь…',1000)+'<div class="eact"><button class="btn pr sm">Отправить</button></div>';wireEditor(wf);wf.querySelector('.ce').focus()};
  if(wf)wf.onsubmit=async e=>{e.preventDefault();const t=new FormData(e.target).get('t').trim();if(!t)return;const r=await sb.from('wall').insert({profile_id:p.id,author_id:S.id,body:t});if(r.error)return toast(socErr(r.error),1);await reload();toast('Опубликовано')};
  tc.querySelectorAll('[data-wc]').forEach(f=>f.onsubmit=async e=>{e.preventDefault();const t=new FormData(e.target).get('t').trim();if(!t)return;const r=await sb.from('wall').insert({profile_id:p.id,author_id:S.id,parent_id:+f.dataset.wc,body:t});if(r.error)return toast(socErr(r.error),1);await reload()});
  tc.querySelectorAll('[data-wl]').forEach(b=>b.onclick=async()=>{if(!S||!S.name)return toast('Войдите, чтобы поставить отметку',1);const id=+b.dataset.wl,has=wlikes.some(l=>l.wall_id===id&&l.user_id===S.id);const r=has?await sb.from('wall_likes').delete().eq('wall_id',id).eq('user_id',S.id):await sb.from('wall_likes').insert({wall_id:id,user_id:S.id});if(r.error)return toast(socErr(r.error),1);await reload()});
  tc.querySelectorAll('[data-wd]').forEach(b=>b.onclick=async()=>{if(!await uiConfirm('Удалить сообщение?','Это действие нельзя отменить.','Удалить',true))return;const r=await sb.from('wall').delete().eq('id',b.dataset.wd).select('id');if(r.error||!r.data.length)return toast('Недостаточно прав для этого действия.',1);await reload()})}
}
function profile(){
 if(!S||!S.name){location.hash='#/';modal('login');return}
 const n=S.name,p=prof(n);
 app.innerHTML=`<div class="crumbs"><a href="#/">Форум</a>/<span>Мой профиль</span></div><div class="ph"><div><h1>Мой профиль</h1><p>${esc(S.email||'')}</p></div><a class="btn" href="#/u/${n}">Как видят другие</a></div>
 <div class="pf"><div class="card ed" style="--d:1"><h3 style="margin:0;font-size:18px">Фото профиля</h3><canvas id="cv" width="256" height="256" aria-label="Предпросмотр фото"></canvas>
 <div class="ctl"><label>Размер<input type="range" id="zm" min="1" max="3" step=".01" value="1"></label><label>Сдвиг по горизонтали<input type="range" id="ox" min="-128" max="128" value="0"></label><label>Сдвиг по вертикали<input type="range" id="oy" min="-128" max="128" value="0"></label></div>
 <div class="bt"><button type="button" class="btn sm" id="rl">${ic('rl')}Повернуть влево</button><button type="button" class="btn sm" id="rr">${ic('rr')}Вправо</button></div>
 <div class="bt"><label class="btn sm" style="cursor:pointer;color:var(--ink)">${ic('img')}Выбрать фото<input type="file" id="fi" accept="image/jpeg,image/png,image/webp,image/gif" hidden></label><button type="button" class="btn pr sm" id="sp">Сохранить фото</button><button type="button" class="btn sm dg" id="dp">Удалить</button></div>
 <span class="mu" style="font-size:13px;text-align:center">Двигайте фото мышью или пальцем прямо на превью</span></div>
 <div class="fl"><form class="card box" id="f1" style="--d:2"><h3 style="margin:0;font-size:18px">Основное</h3><div class="two"><label>Отображаемое имя<input name="dn" maxlength="32" value="${esc(p.dn||'')}" placeholder="${esc(n)}"><span style="font-weight:400;font-size:12px;color:var(--mu)">${ADMINS.includes(S.role)?'Можно использовать пробелы.':'Без пробелов, например Иван_Петров. Пробелы доступны администрации.'}</span></label><label>Никнейм<input name="nick" pattern="[A-Za-z0-9_]{3,24}" value="${esc(n)}" required></label></div><label>Описание<textarea name="bio" maxlength="300" style="min-height:110px" placeholder="Расскажите о себе">${esc(p.bio||'')}</textarea></label><div><button class="btn pr">Сохранить</button></div></form>
 <form class="card box" id="f2" style="--d:3"><h3 style="margin:0;font-size:18px">Смена пароля</h3><div class="two"><label>Новый пароль (от 12 символов)<input name="n1" type="password" minlength="12" autocomplete="new-password" required></label><label>Повторите пароль<input name="n2" type="password" minlength="12" autocomplete="new-password" required></label></div><div class="err" id="e2" role="alert"></div><div><button class="btn pr">Сменить пароль</button></div></form>
 <div class="card box" id="mf" style="--d:4"><span class="mu">Загрузка…</span></div></div></div>`;
 $('#f1').onsubmit=async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target)),dn=d.dn.replace(/\s+/g,' ').trim(),nick=d.nick.trim();
  if(dn&&dn.length<2)return toast('Отображаемое имя — от 2 символов',1);
  if(/\s/.test(dn)&&!ADMINS.includes(S.role))return toast('Пробелы в отображаемом имени доступны только администрации. Используйте _, например Иван_Петров',1);
  if(!/^[A-Za-z0-9_]{3,24}$/.test(nick))return toast('Никнейм: 3–24 символа, латиница, цифры, _',1);
  const r=await sb.from('profiles').update({nick,dn:dn||null,bio:d.bio.trim()||null}).eq('id',S.id).select('id');
  if(r.error)return toast(profErr(r.error),1);
  if(!r.data.length)return toast('Не удалось сохранить',1);
  await refresh();toast('Профиль сохранён');route()};
 $('#f2').onsubmit=async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target)),er=$('#e2');
  if(d.n1!==d.n2)return er.textContent='Пароли не совпадают.';
  if(d.n1.toLowerCase().includes(n.toLowerCase()))return er.textContent='Пароль не должен содержать никнейм.';
  const {error}=await sb.auth.updateUser({password:d.n1});
  if(error)return er.textContent='Не удалось сменить пароль. Выйдите, войдите снова и повторите.';
  e.target.reset();er.textContent='';toast('Пароль изменён')};
 const mf=$('#mf'),h3=`<h3 style="margin:0;font-size:18px;display:flex;gap:10px;align-items:center">${ic('shield')}Двухфакторная защита</h3>`;
 (async()=>{const {data}=await sb.auth.mfa.listFactors(),fa=data&&data.totp&&data.totp[0];
  if(fa){mf.innerHTML=`${h3}<p class="mu" style="margin:0">Включена. При входе нужен код из приложения-аутентификатора.</p><div><button class="btn sm dg" id="mo">Отключить</button></div>`;
   $('#mo').onclick=async()=>{if(!await uiConfirm('Отключить двухфакторную защиту?','Вход в аккаунт будет защищён только паролем.','Отключить',true))return;const r=await sb.auth.mfa.unenroll({factorId:fa.id});if(r.error)return toast('Не удалось отключить. Войдите заново с кодом и повторите.',1);await loadSession();await refresh();route();toast('Защита отключена')}}
  else{mf.innerHTML=`${h3}<p class="mu" style="margin:0">Даже если пароль украдут, без кода из приложения в аккаунт не войти. Для администрации она обязательна: без неё админские права не действуют.</p><div><button class="btn pr" id="me">Включить</button></div>`;
   $('#me').onclick=async()=>{const r=await sb.auth.mfa.enroll({factorType:'totp',friendlyName:'Roblazing '+Date.now()});if(r.error)return toast('Не удалось начать настройку',1);
    const q=r.data.totp;mf.innerHTML=`${h3}<p class="mu" style="margin:0">Отсканируйте QR-код в приложении (Google Authenticator, Aegis, 1Password) и введите 6-значный код.</p><div class="ed"><div id="qr"></div><code style="font-size:12px;word-break:break-all;color:var(--mu)">${esc(q.secret)}</code></div><form id="mv" class="fl"><label>Код<input name="c" inputmode="numeric" pattern="[0-9]{6}" maxlength="6" required></label><button class="btn pr">Подтвердить</button></form>`;
    const im=new Image();im.width=180;im.height=180;im.alt='QR-код';im.style.cssText='background:#fff;border-radius:12px;padding:8px';im.src=q.qr_code;$('#qr').append(im);
    $('#mv').onsubmit=async e=>{e.preventDefault();const c=new FormData(e.target).get('c').trim(),ch=await sb.auth.mfa.challenge({factorId:r.data.id});if(ch.error)return toast('Ошибка проверки',1);const v=await sb.auth.mfa.verify({factorId:r.data.id,challengeId:ch.data.id,code:c});if(v.error)return toast('Неверный код',1);await loadSession();await refresh();route();toast('Двухфакторная защита включена')}}}})();
 const cv=$('#cv'),cx=cv.getContext('2d'),zmI=$('#zm'),oxI=$('#ox'),oyI=$('#oy');let im=null,rot=0,ox=0,oy=0,zm=1;
 const draw=()=>{cx.fillStyle='#0d1221';cx.fillRect(0,0,256,256);if(!im){cx.fillStyle='#3a4766';cx.font='800 96px Onest,sans-serif';cx.textAlign='center';cx.fillText(disp(n)[0].toUpperCase(),128,160);return}
  const w=im.naturalWidth,h=im.naturalHeight,s=256/Math.min(w,h)*zm;cx.save();cx.translate(128+ox,128+oy);cx.rotate(rot*Math.PI/2);cx.scale(s,s);cx.drawImage(im,-w/2,-h/2);cx.restore()};
 const sync=()=>{zmI.value=zm;oxI.value=ox;oyI.value=oy;draw()};
 if(imgOk(p.av)){im=new Image();im.onload=draw;im.src=p.av}
 draw();
 zmI.oninput=()=>{zm=+zmI.value;draw()};oxI.oninput=()=>{ox=+oxI.value;draw()};oyI.oninput=()=>{oy=+oyI.value;draw()};
 $('#rl').onclick=()=>{rot=(rot+3)%4;draw()};$('#rr').onclick=()=>{rot=(rot+1)%4;draw()};
 let drag=false;const cl=v=>Math.max(-128,Math.min(128,v));
 cv.onpointerdown=e=>{drag=true;cv.setPointerCapture(e.pointerId)};cv.onpointerup=cv.onpointercancel=()=>{drag=false};
 cv.onpointermove=e=>{if(!drag||!im)return;const k=256/cv.getBoundingClientRect().width;ox=cl(ox+e.movementX*k);oy=cl(oy+e.movementY*k);sync()};
 $('#fi').onchange=e=>{const f=e.target.files[0];if(!f)return;if(!['image/jpeg','image/png','image/webp','image/gif'].includes(f.type))return toast('Подойдут только JPG, PNG, WebP или GIF',1);if(f.size>5e6)return toast('Файл больше 5 МБ',1);
  const u=URL.createObjectURL(f),i=new Image();i.onload=()=>{URL.revokeObjectURL(u);im=i;rot=0;ox=0;oy=0;zm=1;sync()};i.onerror=()=>toast('Не удалось открыть изображение',1);i.src=u};
 $('#sp').onclick=async()=>{if(!im)return toast('Сначала выберите фото',1);const o=document.createElement('canvas');o.width=o.height=160;o.getContext('2d').drawImage(cv,0,0,160,160);let u=o.toDataURL('image/jpeg',.82);if(u.length>28000)u=o.toDataURL('image/jpeg',.55);
  const r=await sb.from('profiles').update({av:u}).eq('id',S.id).select('id');if(r.error||!r.data.length)return toast('Не удалось сохранить фото',1);AVC[S.id]=u;saveAV();await refresh();chrome();toast('Фото сохранено')};
 $('#dp').onclick=async()=>{const r=await sb.from('profiles').update({av:null}).eq('id',S.id).select('id');if(r.error||!r.data.length)return toast('Не удалось удалить фото',1);AVC[S.id]='';saveAV();im=null;rot=0;ox=0;oy=0;zm=1;sync();await refresh();chrome();toast('Фото удалено')};
}
function rules(){app.innerHTML=`<div class="crumbs"><a href="#/">Форум</a>/<span>Правила</span></div><div class="ph"><span class="tile" style="--c:#8b5cf6">${ic('book')}</span><div><h1>Правила форума</h1><p>Прочитайте перед тем, как писать</p></div></div><ol class="rl">${RULES.map((r,i)=>`<li class="card" style="--d:${i}"><div><b>${r[0]}</b><span>${r[1]}</span></div></li>`).join('')}</ol>`}
function nf(){app.innerHTML=`<div class="card nf" style="margin-top:40px"><div class="big">404</div><h2>Страница не найдена</h2><p>Такой страницы нет, либо тема или профиль были удалены. Вернитесь на главную форума.</p><div class="bt"><a class="btn pr" href="#/">На главную</a><a class="btn" href="#/members">Участники</a></div></div>`}
function confirmedPage(bad){
 app.innerHTML=bad?`<div class="card wait"><div class="env" style="background:rgba(245,158,11,.15);color:#f59e0b">${ic('warn')}</div><h1 style="margin:0;font-size:26px">Ссылка недействительна</h1><p class="mu" style="margin:0">Она устарела или уже использована. Если почта подтверждена, просто войдите. Если нет, зарегистрируйтесь заново или запросите письмо повторно.</p><div class="bt"><button class="btn pr" id="cl">Войти</button><a class="btn" href="#/">На форум</a></div></div>`:`<div class="card wait"><div class="env" style="background:rgba(34,197,94,.15);color:#22c55e">${ic('ok')}</div><h1 style="margin:0;font-size:26px">Почта подтверждена</h1><p class="mu" style="margin:0">${S&&S.name?'Вы вошли как '+esc(disp(S.name))+'.':'Аккаунт активирован. Войдите, используя свою почту и пароль.'}</p><div class="bt">${S&&S.name?'':'<button class="btn pr" id="cl">Войти</button>'}<a class="btn" href="#/">На форум</a></div></div>`;
 const c=$('#cl');if(c)c.onclick=()=>modal('login')}
function verifyPage(){
 const email=(wait&&wait.e)||sessionStorage.getItem('rb_wait');
 if(!email){location.hash='#/';return}
 app.innerHTML=`<div class="card wait"><div class="env">${ic('mail')}</div><h1 style="margin:0;font-size:26px">Подтвердите почту</h1><p class="mu" style="margin:0">Мы отправили письмо на <b style="color:var(--ink)">${esc(email)}</b>. Откройте его и нажмите на ссылку. Это можно сделать и с телефона.</p><div class="mu" style="display:flex;gap:10px;align-items:center"><span class="spin"></span>Ожидаем подтверждение…</div><div class="bt"><button class="btn pr" id="rs">Отправить письмо ещё раз</button><button class="btn" id="vl">Я подтвердил(а), войти</button></div><span class="mu" style="font-size:13px">Письмо не пришло? Проверьте папку «Спам».</span></div>`;
 $('#vl').onclick=()=>modal('login');
 const rs=$('#rs');let left=0;const tick=()=>{rs.disabled=left>0;rs.textContent=left>0?`Отправить ещё раз (${left})`:'Отправить письмо ещё раз'};
 rs.onclick=async()=>{const {error}=await sb.auth.resend({type:'signup',email,options:{emailRedirectTo:BASE}});if(error)return toast('Не удалось отправить. Подождите минуту.',1);toast('Письмо отправлено повторно');left=60;tick();const iv=setInterval(()=>{left--;tick();if(left<=0)clearInterval(iv)},1000)};
 clearInterval(wt);
 if(wait&&wait.p)wt=setInterval(async()=>{
  if(location.hash!=='#/verify'){clearInterval(wt);return}
  const {error}=await sb.auth.signInWithPassword({email:wait.e,password:wait.p});
  if(!error){clearInterval(wt);wait=null;sessionStorage.removeItem('rb_wait');await loadSession();if(pend){modal('mfa');return}await refresh();location.hash='#/confirmed'}
  else if(error.code!=='email_not_confirmed'&&!/confirm/i.test(error.message||''))clearInterval(wt)},12000)
}
const profErr=e=>{const m=(e&&e.message)||'';
 return e&&e.code==='23505'?'Этот никнейм занят':/dn spaces/i.test(m)?'Пробелы в отображаемом имени доступны только администрации. Используйте _, например Иван_Петров':/reserved nick/i.test(m)?'Этот никнейм зарезервирован':/profiles_dn_check/i.test(m)?'Отображаемое имя: от 2 до 32 символов':/profiles_nick_check/i.test(m)?'Никнейм: 3–24 символа, латиница, цифры, _':/profiles_bio_check/i.test(m)?'Описание: не длиннее 300 символов':'Не удалось сохранить профиль'};
const modErr=e=>{const m=(e&&e.message)||'';
 if(/relation|does not exist|schema cache|Could not find the function/i.test(m))return 'Эта функция не включена: выполните moderation.sql, security_hardening.sql, gov_sections.sql и security_hardening2.sql в Supabase.';
 if(/reauth/i.test(m))return 'Нужно подтвердить действие кодом из приложения.';
 if(/has replies/i.test(m))return 'В теме есть ответы других участников: удалить её может только модерация.';
 if(/first post/i.test(m))return 'Первое сообщение удалить нельзя, удалите тему целиком.';
 if(/not found/i.test(m))return 'Тема или сообщение не найдены (возможно, уже удалены).';
 if(/forbidden/i.test(m))return 'Недостаточно прав. Проверьте, что вы вошли с кодом 2FA.';
 if(/rate limit/i.test(m))return 'Слишком много действий за короткое время. Подождите немного.';
 if(/weak code/i.test(m))return 'Код слишком короткий: нужно минимум 8 символов без пробелов.';
 return m&&!/row-level|permission|denied/i.test(m)?'Ошибка: '+m.slice(0,140):em(e)};
async function stepUp(){
 const f=await sb.auth.mfa.listFactors(),fa=f.data&&f.data.totp&&f.data.totp[0];
 if(!fa){toast('Включите двухфакторную защиту в профиле',1);return false}
 for(let i=0;i<3;i++){
  const v=await uiAsk({title:'Подтвердите действие кодом',text:'Это опасное действие. Введите 6-значный код из приложения-аутентификатора.',fields:[{name:'c',label:'Код',type:'text',ph:'123456',req:1}],ok:'Подтвердить',check:v=>/^\d{6}$/.test(v.c.trim())?'':'Код состоит из 6 цифр'});
  if(!v)return false;
  const ch=await sb.auth.mfa.challenge({factorId:fa.id});if(ch.error){toast('Не удалось начать проверку',1);return false}
  const r=await sb.auth.mfa.verify({factorId:fa.id,challengeId:ch.data.id,code:v.c.trim()});
  if(!r.error){await loadSession();return true}
  toast('Неверный код',1)}
 return false}
async function adminRpc(fn,args){let r=await sb.rpc(fn,args);
 if(r.error&&/reauth/i.test(r.error.message||'')){if(!await stepUp())return{error:{message:'cancelled'},cancelled:true};r=await sb.rpc(fn,args)}
 return r}
function mgMenu(p,me){if(!devOn()||p.role==='dev'||me)return '';
 return `<span class="dd"><button type="button" class="btn sm" data-dd="mg">${ic('gear')}Управление${ic('down','cv')}</button><div class="ddm" hidden><button type="button" data-mg="role">Изменить роль…</button>${isBanned(p)?'<button type="button" data-mg="unban">Снять блокировку</button>':'<button type="button" data-mg="ban">Заблокировать…</button>'}${p.state==='deactivated'?'<button type="button" data-mg="act">Активировать аккаунт</button>':'<button type="button" data-mg="deact">Деактивировать аккаунт</button>'}</div></span>`}
async function modPage(tab){
 if(!mod())return nf();
 tab=tab||'reports';
 const tabs=[['reports','Жалобы на сообщения']].concat(staff()?[['log','Журнал действий']]:[]).concat(devOn()?[['security','Безопасность']]:[]);
 const head=`<div class="crumbs"><a href="#/">Форум</a>/<span>Модерация</span></div><div class="ph"><span class="tile" style="--c:#a855f7">${ic('shield')}</span><div><h1>Модерация</h1><p>Жалобы на сообщения и действия администрации</p></div></div><nav class="ptabs card" style="margin-bottom:18px">${tabs.map(([k,x])=>`<a href="#/mod/${k}" class="${k===tab?'on':''}">${x}</a>`).join('')}</nav>`;
 app.innerHTML=head+'<div class="card empty"><span class="mu">Загрузка…</span></div>';
 const nm=id=>{const u=profiles.find(x=>x.id===id);return u?u.nick:'—'},here=()=>location.hash.split('/')[1]==='mod';
 if(tab==='security'&&devOn()){
  const r=await sb.rpc('security_events',{p_limit:100});if(!here())return;
  const FL={new_ip:['Новый IP','#f59e0b'],many_accounts_ip:['Много аккаунтов с одного IP','#ef4444'],burst:['Серия входов','#ef4444']};
  const dev=u=>{u=u||'';const b=/Edg\//.test(u)?'Edge':/OPR\//.test(u)?'Opera':/Firefox\//.test(u)?'Firefox':/Chrome\//.test(u)?'Chrome':/Safari\//.test(u)?'Safari':'?',o=/Windows/.test(u)?'Windows':/Android/.test(u)?'Android':/iPhone|iPad/.test(u)?'iOS':/Mac OS/.test(u)?'macOS':/Linux/.test(u)?'Linux':'';return b+(o?' · '+o:'')};
  app.innerHTML=head+`<div class="card box" style="margin-bottom:16px"><span class="mu" style="font-size:13px">Входы в аккаунты: IP, устройство и пометки подозрительных. Неудачные попытки входа Supabase хранит в своей панели: Logs → Auth.</span></div><div class="card">${r.error?`<div class="empty">${esc(modErr(r.error))}</div>`:r.data.length?r.data.map(x=>`<div class="mrow"><div class="rt" style="min-width:0;flex:1"><b>${esc(x.nick||'—')} <span class="mu">${esc(RT[x.role]||'')}</span></b><small>${esc(x.ip||'IP неизвестен')} · ${esc(dev(x.ua))} · ${x.aal==='aal2'?'с кодом 2FA':'без кода'}</small>${(x.flags||[]).map(f=>FL[f]?pill(FL[f][0],FL[f][1]):'').join('')}</div><span class="mu">${fdate(x.created_at)}</span></div>`).join(''):'<div class="empty">Записей пока нет. Журнал заполняется с момента выполнения security_hardening2.sql.</div>'}</div>`;return}
 if(tab==='log'&&staff()){
  const r=await sb.from('mod_log').select('id,actor,action,target,ref,details,created_at').order('created_at',{ascending:false}).limit(100);if(!here())return;
  const AC={delete_topic:'удалил(а) тему',delete_post:'удалил(а) сообщение',ban:'заблокировал(а)',unban:'снял(а) блокировку с',deactivate:'деактивировал(а)',activate:'активировал(а)',role:'изменил(а) роль у',report_status:'изменил(а) статус жалобы от',move:'переместил(а) тему'};
  app.innerHTML=head+`<div class="card">${r.error?`<div class="empty">${esc(modErr(r.error))}</div>`:r.data.length?r.data.map(x=>`<div class="trow" style="grid-template-columns:1fr 150px"><span class="rt"><b>${esc(nm(x.actor))} ${AC[x.action]||esc(x.action)}${x.target?' '+esc(nm(x.target)):''}</b><small>${esc(x.details||'')}</small></span><span class="lt">${fdate(x.created_at)}</span></div>`).join(''):'<div class="empty">Записей пока нет.</div>'}</div>`;return}
 const r=await sb.from('post_reports').select('id,post_id,reporter,reason,status,created_at').order('created_at',{ascending:false}).limit(100);if(!here())return;
 const find=pid=>{for(const t of topics){const p=t.posts.find(x=>x.id===pid);if(p)return{t,p}}return null};
 app.innerHTML=head+`<div class="card">${r.error?`<div class="empty">${esc(modErr(r.error))}</div>`:r.data.length?r.data.map(x=>{const f=find(x.post_id);return `<div class="mrow"><div class="rt" style="min-width:0;flex:1"><b>${esc(nm(x.reporter))} пожаловался(ась)${f?' на '+esc(disp(f.p.a)):''}</b><small>${esc(x.reason)}</small>${f?`<div class="mq">${esc(f.p.t.replace(/\s+/g,' ').slice(0,200))}</div><a href="#/t/${f.t.id}" style="color:var(--ac2)">Открыть тему «${esc(f.t.title)}»</a>`:'<small>Сообщение недоступно или удалено</small>'}</div><div class="bt2" style="margin:0">${x.status==='open'?`<button class="btn sm pr" data-hr="${x.id}">Обработано</button>`:'<span class="mu">Обработано</span>'}<span class="mu">${fdate(x.created_at)}</span></div></div>`}).join(''):'<div class="empty">Жалоб на сообщения нет.</div>'}</div>`;
 app.querySelectorAll('[data-hr]').forEach(b=>b.onclick=async()=>{const q=await sb.rpc('handle_post_report',{p_id:+b.dataset.hr});if(q.error)return toast(modErr(q.error),1);modPage(tab);toast('Отмечено как обработанное')})}
const banner=()=>{let h='';
 if(S&&S.name){const p=prof(S.name);
  if(p.state==='deactivated')h+=`<div class="card box" style="margin-top:24px;border-color:#ef4444"><b>Ваш аккаунт деактивирован</b><span class="mu">Читать форум можно, писать нельзя. Если это ошибка, обратитесь к администрации.</span></div>`;
  else if(isBanned(p))h+=`<div class="card box" style="margin-top:24px;border-color:#ef4444"><b>Ваш аккаунт заблокирован ${new Date(p.banned_until).getFullYear()>2100?'навсегда':'до '+fdate(p.banned_until)}</b><span class="mu">${S.ban&&S.ban.reason?'Причина: '+esc(S.ban.reason):'Писать на форуме нельзя.'}</span></div>`;
  if(MODS.includes(S.role)&&S.aal!=='aal2')h+=`<div class="card box" style="margin-top:24px;border-color:#f59e0b"><b>Права администрации не действуют</b><span class="mu">Включите двухфакторную защиту в <a href="#/profile" style="color:var(--ac2)">профиле</a>, затем войдите заново с кодом.</span></div>`}
 return h};
function route(keep){const [,k,a,b]=location.hash.split('/');if(!keep)hidePop();chrome();
 if(loadErr){app.innerHTML=`<div class="card empty" style="margin-top:40px">${ic('warn')}<h2>Не удалось загрузить форум</h2><button class="btn pr" id="rt">Повторить</button></div>`;$('#rt').onclick=async()=>{await refresh();route()};return}
 if(!k)home();else if(k==='s')section(a);else if(k==='t')topic(a);else if(k==='new')newTopic(a);else if(k==='members')members();else if(k==='rules')rules();else if(k==='profile')profile();else if(k==='verify')verifyPage();else if(k==='confirmed')confirmedPage(false);else if(k==='linkbad')confirmedPage(true);else if(k==='u'){const h0=location.hash;if(!(extraP&&Date.now()-extraAt<30000))app.innerHTML=skelHtml();ensureExtra().then(()=>{if(location.hash===h0){userPage(a,b);const bn2=banner();if(bn2)app.insertAdjacentHTML('afterbegin',bn2)}})}else if(k==='mod')modPage(a);else nf();
 const bn=banner();if(bn)app.insertAdjacentHTML('afterbegin',bn);if(!keep)window.scrollTo(0,0)}
async function init(){
 if(!sb){app.innerHTML=`<div class="card box" style="margin-top:40px"><h2 style="margin:0">Форум не настроен</h2><p class="mu" style="margin:0">Впишите адрес проекта и публичный ключ Supabase в начале app.js. Подробности в README.md.</p></div>`;return}
 sb.auth.onAuthStateChange(ev=>{if(ev==='PASSWORD_RECOVERY')setTimeout(()=>modal('newpw'),0)});
 const T0=performance.now();chrome();
 if(!location.hash||location.hash==='#/')app.innerHTML=heroHtml().replace(' id="q"','').replace('<input','<input disabled')+skelHtml();else app.innerHTML=skelHtml();
 await loadSession();authReady=true;chrome();
 await refresh();console.info('Форум: данные загружены за '+Math.round(performance.now()-T0)+' мс');
 if(/[?&]code=|error_code=|[#&]error=/.test(LAND)&&!/index\.html$/.test(LOCP))history.replaceState(null,'',LOCP+(/error/.test(LAND)?'#/linkbad':'#/confirmed'));
 route();if(pend)modal('mfa');touch();setInterval(touch,120000);setInterval(pollNotes,60000);
 addEventListener('hashchange',async()=>{const age=Date.now()-lastLoad;
  if(age>60000){await refresh();route();return}
  route();
  if(age>5000)refresh().then(()=>{const busy=document.querySelector('dialog[open]')||[...document.querySelectorAll('.ce')].some(c=>c.textContent.trim())||(document.activeElement&&/INPUT|TEXTAREA/.test(document.activeElement.tagName));if(!busy)route(true)})})}
init();
