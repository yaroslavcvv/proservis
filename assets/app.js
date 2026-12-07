(function(){
const $=id=>document.getElementById(id);
const WA='79062378360',TG='https://t.me/+79062378360';
const waURL=t=>'https://wa.me/'+WA+'?text='+encodeURIComponent(t);

/* always start at the top (messengers / in-app browsers restore old scroll or cached pages) */
const toTop=()=>{if(!location.hash)window.scrollTo(0,0)};
addEventListener('load',toTop);
addEventListener('pageshow',e=>{if(e.persisted){if($('pl'))location.reload();else toTop()}});
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a)return;try{const u=new URL(a.href,location.href);if(u.origin===location.origin&&!a.target)sessionStorage.setItem('ml-in','1')}catch(_){}});

/* copy text synchronously (works inside the click, before a new tab opens) */
function copyNow(t){let ok=false;try{const ta=document.createElement('textarea');ta.value=t;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.appendChild(ta);ta.select();ta.setSelectionRange(0,t.length);ok=document.execCommand('copy');ta.remove()}catch(_){}
 try{navigator.clipboard&&navigator.clipboard.writeText(t).catch(()=>{})}catch(_){}return ok}

/* menu */
const menu=$('menu');let mLast=null;
function openMenu(){mLast=document.activeElement;menu.classList.add('on');document.body.style.overflow='hidden';$('menuX').focus()}
function closeMenu(){if(!menu.classList.contains('on'))return;menu.classList.remove('on');document.body.style.overflow='';mLast&&mLast.focus()}
$('burger').onclick=openMenu;$('menuX').onclick=closeMenu;menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));

/* open / closed — Kaliningrad UTC+2: Mon–Fri 10–19, Sat 10–17, Sun closed */
const HR=d=>d>=1&&d<=5?[600,1140]:d===6?[600,1020]:null;
const kNow=()=>{const k=new Date(Date.now()+2*36e5);return{d:k.getUTCDay(),m:k.getUTCHours()*60+k.getUTCMinutes()}};
(function(){const els=document.querySelectorAll('[data-oc]');
 const f=m=>Math.floor(m/60)+':'+String(m%60).padStart(2,'0');
 const WD=['в воскресенье','в понедельник','во вторник','в среду','в четверг','в пятницу','в субботу'];
 function upd(){const{d,m}=kNow(),h=HR(d);const on=!!h&&m>=h[0]&&m<h[1];let t;
  if(on)t='Открыто до '+f(h[1]);
  else if(h&&m<h[0])t='Откроемся сегодня в '+f(h[0]);
  else{let n=(d+1)%7,i=1;while(!HR(n)){n=(n+1)%7;i++}t='Откроемся '+(i===1?'завтра':WD[n])+' в '+f(HR(n)[0])}
  els.forEach(e=>{e.hidden=false;e.classList.toggle('on',on);e.textContent=t});
  const hr=$('hrs');if(hr)[...hr.children].forEach(x=>x.classList.toggle('td',+x.dataset.d===d))}
 upd();setInterval(upd,60000)})();

/* maps: Yandex or 2GIS, loaded only on click */
(function(){const mp=$('map');if(!mp)return;let cur='ya';
 const src={ya:()=>'https://yandex.ru/map-widget/v1/?oid=1745503607&ol=biz&z=17',
  dg:()=>'https://widgets.2gis.com/widget?type=firmsonmap&options='+encodeURIComponent(JSON.stringify({pos:{lat:54.717411,lon:20.498193,zoom:17},opt:{city:'kaliningrad'},org:'70000001022726529'}))};
 const show=()=>{mp.innerHTML=`<iframe src="${src[cur]()}" title="MobiLife, Театральная, 33 — ${cur==='ya'?'Яндекс Карты':'2ГИС'}" loading="lazy" allowfullscreen></iframe>`};
 $('mapBtn').onclick=show;
 document.querySelectorAll('.mtabs button').forEach(b=>b.onclick=()=>{cur=b.dataset.m;document.querySelectorAll('.mtabs button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-selected',x===b)});show()})})();

/* phone mask */
document.querySelectorAll('input[type=tel]').forEach(i=>i.addEventListener('input',e=>{let v=e.target.value.replace(/\D/g,'');if(!v){e.target.value='';return}if(v.startsWith('8'))v='7'+v.slice(1);if(!v.startsWith('7'))v='7'+v;v=v.slice(0,11);const p=v.slice(1);let o='+7';if(p.length)o+=' ('+p.slice(0,3);if(p.length>=3)o+=') '+p.slice(3,6);if(p.length>=6)o+='-'+p.slice(6,8);if(p.length>=8)o+='-'+p.slice(8,10);e.target.value=o}));
const digits=v=>v.replace(/\D/g,'');

/* modal helpers */
let mStack=[];
function openOv(ov,focusEl){mStack.push({ov,last:document.activeElement});ov.hidden=false;document.body.style.overflow='hidden';setTimeout(()=>(focusEl||ov.querySelector('.x')).focus(),30)}
function closeOv(ov){if(!ov||ov.hidden)return;ov.hidden=true;const i=mStack.findIndex(s=>s.ov===ov);const s=i>=0?mStack.splice(i,1)[0]:null;if(!mStack.length)document.body.style.overflow='';s&&s.last&&s.last.focus()}
document.querySelectorAll('.ov').forEach(ov=>{ov.addEventListener('click',e=>{if(e.target===ov)closeOv(ov)});const x=ov.querySelector('.x');if(x)x.onclick=()=>closeOv(ov)});
document.addEventListener('keydown',e=>{const top=mStack.length?mStack[mStack.length-1].ov:null;
 if(e.key==='Escape'){if(top)closeOv(top);closeMenu()}
 if(e.key==='Tab'&&top){const f=[...top.querySelectorAll('button,input,textarea,a')].filter(x=>x.offsetParent&&!x.disabled&&x.style.visibility!=='hidden');if(!f.length)return;if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&document.activeElement===f[f.length-1]){e.preventDefault();f[0].focus()}}});

/* ---------- repair request: device → problem → day → contacts → WhatsApp / Telegram ---------- */
const DEV=['Телефон Android','iPhone','Планшет','Ноутбук','Компьютер','Телевизор','Игровая приставка','Яндекс Станция','Смарт-часы','Эхолот','VR-очки','Слуховой аппарат','Интернет 4G для дома','Другое'];
const PRB=['Разбит экран или стекло','Не работает дисплей или сенсор','Быстро садится батарея','Не заряжается','Не включается','Попала вода','Нет звука или микрофона','Не ловит сеть','Чистка и замена термопасты','Восстановить данные','Прошивка, программы','Замена SSD','Сборка ПК','Монтаж и настройка 4G','Не знаю — нужна диагностика'];
const ov=$('ov');
if(ov){
 $('dev').innerHTML=DEV.map(n=>`<label><input type="radio" name="dv" value="${n}"><span>${n}</span></label>`).join('');
 $('prb').innerHTML=PRB.map(n=>`<label><input type="checkbox" value="${n}"><span>${n}</span></label>`).join('');
 const WD=['Вс','Пн','Вт','Ср','Чт','Пт','Сб'],MN=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
 const days=[];for(let i=0;i<14;i++){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()+i);days.push(d)}
 const late=(()=>{const{d,m}=kNow(),h=HR(d);return !h||m>=h[1]-30})();
 const off=(d,i)=>d.getDay()===0||(i===0&&late);
 $('days').innerHTML=days.map((d,i)=>`<button type="button" class="day" data-i="${i}" ${off(d,i)?`disabled aria-label="${d.getDate()} ${MN[d.getMonth()]} — ${d.getDay()===0?'выходной':'уже закрыто'}"`:`aria-label="${d.getDate()} ${MN[d.getMonth()]}"`}><small>${i===0?'Сег':i===1?'Зав':WD[d.getDay()]}</small><b>${d.getDate()}</b></button>`).join('');
 const fmtD=d=>`${d.getDate()} ${MN[d.getMonth()]}, ${['воскресенье','понедельник','вторник','среда','четверг','пятница','суббота'][d.getDay()]}`;
 let step=0,day=null;
 $('days').onclick=e=>{const b=e.target.closest('.day');if(!b||b.disabled)return;day=+b.dataset.i;[...$('days').children].forEach(x=>x.classList.toggle('on',x===b));$('mon').textContent=fmtD(days[day])+' · '+(days[day].getDay()===6?'10:00–17:00':'10:00–19:00');$('err').textContent=''};
 const dev=()=>{const r=$('dev').querySelector('input:checked');return r?r.value:''};
 const devTxt=()=>{const d=dev(),m=$('mdl').value.trim();if(!m)return d;return m.toLowerCase().includes(d.toLowerCase())?m:d+', '+m};
 const prb=()=>[...$('prb').querySelectorAll('input:checked')].map(x=>x.value);
 const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;');
 function msg(){const c=$('cmt').value.trim();return ['Здравствуйте! Хочу отдать технику в ремонт в MobiLife (Театральная, 33).','Устройство: '+devTxt(),'Что случилось: '+(prb().join(', ')||'опишу при встрече'),c?'Комментарий: '+c:'','Когда удобно принести: '+fmtD(days[day]),'Имя: '+$('nm').value.trim(),'Телефон: '+$('tl').value.trim()].filter(Boolean).join('\n')}
 function go(n){step=n;ov.querySelectorAll('.pane').forEach(p=>p.classList.toggle('on',+p.dataset.p===n));[...$('prog').children].forEach((x,i)=>x.classList.toggle('on',i<=n));
  $('back').style.visibility=n>0&&n<4?'visible':'hidden';$('next').textContent=n===3?'Готово':'Далее';$('err').textContent='';$('bkB').scrollTop=0;$('bkF').style.display=n===4?'none':''}
 $('next').onclick=()=>{
  if(step===0&&!dev())return $('err').textContent='Выберите, что ремонтируем';
  if(step===1&&!prb().length&&!$('cmt').value.trim())return $('err').textContent='Отметьте проблему или опишите её';
  if(step===2&&day===null)return $('err').textContent='Выберите день';
  if(step===3){const nm=$('nm').value.trim(),tl=digits($('tl').value);
   if(nm.length<2)return $('err').textContent='Укажите имя';
   if(tl.length<11)return $('err').textContent='Укажите телефон полностью';
   if(!$('cs').checked)return $('err').textContent='Нужно согласие на обработку данных';
   $('sum').innerHTML=`<div><span>Устройство</span><b>${esc(devTxt())}</b></div><div><span>Проблема</span><b>${esc(prb().join(', ')||'—')}</b></div><div><span>День</span><b>${fmtD(days[day])}</b></div><div><span>Имя</span><b>${esc(nm)}</b></div>`;
   $('waB').href=waURL(msg());$('copied').textContent=''}
  go(step+1)};
 $('back').onclick=()=>go(step-1);
 $('tgB').addEventListener('click',()=>{const ok=copyNow(msg());$('copied').textContent=ok?'Текст заявки скопирован — вставьте его в чат Telegram':'Откроется чат Telegram — коротко опишите поломку'});
 function openB(dv,pr){$('copied').textContent='';$('dev').querySelectorAll('input').forEach(i=>i.checked=i.value===dv);
  $('prb').querySelectorAll('input').forEach(i=>i.checked=!!pr&&pr.split('|').includes(i.value));
  go(dv?1:0);openOv(ov)}
 document.addEventListener('click',e=>{const b=e.target.closest('[data-book]');if(b){e.preventDefault();closeMenu();if(mStack.length)closeOv(mStack[mStack.length-1].ov);openB(b.dataset.dev||'',b.dataset.pr||'')}});
}

/* ---------- "is my repair ready?" — message to the master ---------- */
function stMsg(f){const g=n=>f.querySelector(`[name=${n}]`).value.trim();return ['Здравствуйте! Подскажите, пожалуйста, готов ли мой ремонт?',g('nm')?'Имя: '+g('nm'):'','Телефон, на который оформлен ремонт: '+g('tl'),g('dv')?'Устройство: '+g('dv'):''].filter(Boolean).join('\n')}
document.querySelectorAll('form.sform').forEach(f=>{const er=f.querySelector('.err'),info=f.querySelector('.copied');
 f.addEventListener('submit',e=>e.preventDefault());
 const ok=()=>{if(digits(f.querySelector('[name=tl]').value).length<11){er.textContent='Укажите телефон, на который оформлен ремонт';return false}er.textContent='';return true};
 f.querySelector('.st-wa').addEventListener('click',e=>{if(!ok()){e.preventDefault();return}e.currentTarget.href=waURL(stMsg(f))});
 f.querySelector('.st-tg').addEventListener('click',e=>{if(!ok()){e.preventDefault();return}const c=copyNow(stMsg(f));info.textContent=c?'Текст скопирован — вставьте его в чат Telegram':'Откроется чат Telegram — напишите имя и телефон'})});
const sov=$('sov');
if(sov)document.addEventListener('click',e=>{const b=e.target.closest('[data-status]');if(b){e.preventDefault();closeMenu();openOv(sov,sov.querySelector('[name=tl]'))}});

/* ---------- price groups ---------- */
(function(){const t=document.querySelector('.stabs[data-for]');if(!t)return;const gs=document.querySelectorAll('.pgr');
 t.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;t.querySelectorAll('button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});
  gs.forEach(g=>g.hidden=b.dataset.g!=='all'&&g.dataset.g!==b.dataset.g)})})();

/* ---------- gallery: filter + viewer ---------- */
(function(){const gal=$('gal');if(!gal)return;const figs=[...gal.querySelectorAll('figure')];
 const gf=document.querySelector('.gf[data-for=gal]');
 if(gf)gf.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;gf.querySelectorAll('button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});figs.forEach(f=>f.hidden=b.dataset.c!=='all'&&f.dataset.c!==b.dataset.c)});
 const vb=document.createElement('div');vb.className='vbox';vb.hidden=true;vb.setAttribute('role','dialog');vb.setAttribute('aria-modal','true');vb.setAttribute('aria-label','Просмотр фото');
 vb.innerHTML='<button class="vb-x" aria-label="Закрыть">✕</button><button class="vb-p" aria-label="Предыдущее фото">‹</button><figure><img alt=""><figcaption></figcaption></figure><button class="vb-n" aria-label="Следующее фото">›</button>';
 document.body.appendChild(vb);let list=[],vi=0,vf=null;const vimg=vb.querySelector('img'),vcap=vb.querySelector('figcaption');
 const vshow=i=>{vi=(i+list.length)%list.length;const im=list[vi].querySelector('img');vimg.src=im.src;vimg.alt=im.alt;vcap.textContent=`${im.alt} · ${vi+1} / ${list.length}`};
 const vopen=f=>{list=figs.filter(x=>!x.hidden);vf=document.activeElement;vb.hidden=false;document.body.style.overflow='hidden';vshow(list.indexOf(f));vb.querySelector('.vb-x').focus()};
 const vclose=()=>{if(vb.hidden)return;vb.hidden=true;document.body.style.overflow='';vf&&vf.focus()};
 gal.addEventListener('click',e=>{const b=e.target.closest('.gz');if(b)vopen(b.closest('figure'))});
 vb.querySelector('.vb-x').onclick=vclose;vb.querySelector('.vb-p').onclick=()=>vshow(vi-1);vb.querySelector('.vb-n').onclick=()=>vshow(vi+1);
 vb.addEventListener('click',e=>{if(e.target===vb||e.target.tagName==='FIGURE')vclose()});
 document.addEventListener('keydown',e=>{if(vb.hidden)return;if(e.key==='Escape')vclose();if(e.key==='ArrowLeft')vshow(vi-1);if(e.key==='ArrowRight')vshow(vi+1)});
 let tx=0,ty=0;vb.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
 vb.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy))vshow(vi+(dx<0?1:-1));else if(dy>90)vclose()},{passive:true})})();

/* ---------- videos: preview on hover, player on click ---------- */
(function(){const cards=document.querySelectorAll('.vc[data-v]');if(!cards.length)return;
 const hover=matchMedia('(hover:hover)').matches;
 cards.forEach(c=>{if(!hover)return;let v=null;
  c.addEventListener('mouseenter',()=>{v=document.createElement('video');v.src=c.dataset.v;v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute('playsinline','');v.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover';c.prepend(v);v.play().catch(()=>{})});
  c.addEventListener('mouseleave',()=>{if(v){v.remove();v=null}})});
 const pl=document.createElement('div');pl.className='vplay';pl.hidden=true;pl.setAttribute('role','dialog');pl.setAttribute('aria-modal','true');pl.setAttribute('aria-label','Видео');
 pl.innerHTML='<button aria-label="Закрыть видео">✕</button><figure><video controls playsinline muted loop></video><p></p></figure>';document.body.appendChild(pl);
 const pv=pl.querySelector('video');let pf=null;
 const close=()=>{if(pl.hidden)return;pv.pause();pv.removeAttribute('src');pv.load();pl.hidden=true;document.body.style.overflow='';pf&&pf.focus()};
 cards.forEach(c=>c.addEventListener('click',()=>{pf=c;pv.src=c.dataset.v;pl.querySelector('p').textContent=c.dataset.t||'';pl.hidden=false;document.body.style.overflow='hidden';pv.play().catch(()=>{});pl.querySelector('button').focus()}));
 pl.querySelector('button').onclick=close;pl.addEventListener('click',e=>{if(e.target===pl)close()});document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});
 document.querySelectorAll('.arr').forEach(a=>{const g=$(a.dataset.for);a.querySelectorAll('button').forEach(b=>b.onclick=()=>g.scrollBy({left:(+b.dataset.d)*Math.min(g.clientWidth*.8,600),behavior:'smooth'}))})})();

/* ---------- reviews: filters + show more ---------- */
(function(){const rl=$('rlist');if(!rl)return;const cs=[...rl.children],more=$('rmore');let cat='all',n=12;
 const draw=()=>{let k=0;cs.forEach(c=>{const m=cat==='all'||c.dataset.t.split(' ').includes(cat);c.hidden=!m||(cat==='all'&&k>=n);if(m)k++});more.hidden=cat!=='all'||n>=cs.length};
 more.onclick=()=>{n+=12;draw()};
 const gf=document.querySelector('.gf[data-for=rlist]');gf.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;gf.querySelectorAll('button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});cat=b.dataset.c;draw()});draw()})();

/* ---------- intro: a cracked screen gets repaired by a scan beam, then the name appears ---------- */
(function(){const H=document.documentElement,pl=$('pl');if(!pl)return;
 if(!H.classList.contains('ld')){pl.remove();return}
 let done=false,leaving=false,tL=0;
 const fin=()=>{if(done)return;done=true;H.classList.remove('ld');pl.remove();toTop()};
 const leave=()=>{if(leaving)return;leaving=true;tL=performance.now();requestAnimationFrame(out)};
 function out(now){const k=Math.min((now-tL)/520,1),e=k*k*(3-2*k);pl.style.clipPath=`inset(0 0 ${(e*100).toFixed(2)}% 0)`;if(k<1)requestAnimationFrame(out);else fin()}
 $('plSkip').onclick=leave;document.addEventListener('keydown',e=>{if(e.key==='Escape')leave()});setTimeout(fin,7000);
 const cv=$('plC'),cx=cv.getContext('2d'),W=$('plW'),T=$('plT');let w=0,h=0,dpr=1;
 const size=()=>{dpr=Math.min(devicePixelRatio||1,2);w=innerWidth;h=innerHeight;cv.width=w*dpr;cv.height=h*dpr};size();addEventListener('resize',size);
 const cl=x=>x<0?0:x>1?1:x,eo=x=>1-Math.pow(1-cl(x),3),ei=x=>{x=cl(x);return x*x*(3-2*x)};
 /* crack pattern in unit coords of the screen (0..1), from an impact point */
 let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646};
 const IX=.68,IY=.3,CR=[];
 for(let i=0;i<11;i++){const a=i/11*Math.PI*2+rnd()*.4;(function grow(x,y,a,len,d){const pts=[[x,y]];let L=0;while(L<len){const s=.02+rnd()*.03;a+=(rnd()-.5)*.6;x+=Math.cos(a)*s;y+=Math.sin(a)*s*.55;L+=s;pts.push([x,y]);if(x<-.05||x>1.05||y<-.05||y>1.05)break;if(d<2&&rnd()<.1)grow(x,y,a+(rnd()<.5?-1:1)*(.5+rnd()*.6),len*.45,d+1)}CR.push({pts,d})})(IX,IY,a,.35+rnd()*.6,0)}
 const P=[];let t0=0,last=0;
 function rr(x,y,w2,h2,r){cx.beginPath();cx.moveTo(x+r,y);cx.arcTo(x+w2,y,x+w2,y+h2,r);cx.arcTo(x+w2,y+h2,x,y+h2,r);cx.arcTo(x,y+h2,x,y,r);cx.arcTo(x,y,x+w2,y,r);cx.closePath()}
 function f(now){if(done)return;if(!t0){t0=now;last=now}const t=(now-t0)/1000,dt=Math.min((now-last)/1000,.05);last=now;
  cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,w,h);
  const PHh=Math.min(h*.5,430),PHw=PHh/2.05,X=w/2,Y=h*.42,x0=X-PHw/2,y0=Y-PHh/2,bz=PHw*.06,sx=x0+bz,sy=y0+bz*1.6,sw=PHw-bz*2,sh=PHh-bz*3.2;
  const a0=eo(t/.45);
  /* glow */
  const g=cx.createRadialGradient(X,Y,0,X,Y,PHh*.9);g.addColorStop(0,`rgba(0,152,224,${.28*a0})`);g.addColorStop(1,'rgba(0,152,224,0)');cx.fillStyle=g;cx.fillRect(0,0,w,h);
  cx.save();cx.globalAlpha=a0;cx.translate(0,(1-a0)*24);
  /* phone body */
  rr(x0,y0,PHw,PHh,PHw*.16);cx.fillStyle='#0B1424';cx.fill();cx.lineWidth=2;cx.strokeStyle='rgba(158,216,255,.55)';cx.stroke();
  rr(x0+PHw*.38,y0+bz*.55,PHw*.24,bz*.5,bz*.25);cx.fillStyle='#1D2C44';cx.fill();
  /* screen */
  const scan=ei((t-1.15)/.95),sY=sy+sh*scan;
  rr(sx,sy,sw,sh,PHw*.08);cx.save();cx.clip();
  cx.fillStyle='#08101C';cx.fillRect(sx,sy,sw,sh);
  /* repaired (lit) part above the beam */
  if(scan>0){const lg=cx.createLinearGradient(0,sy,0,sy+sh);lg.addColorStop(0,'#36B4F0');lg.addColorStop(1,'#185088');cx.fillStyle=lg;cx.fillRect(sx,sy,sw,sY-sy);
   cx.fillStyle='rgba(255,255,255,.22)';for(let i=0;i<4;i++)for(let j=0;j<5;j++){const ix=sx+sw*(.14+i*.2),iy=sy+sh*(.12+j*.13);if(iy+sw*.12<sY){rr(ix,iy,sw*.12,sw*.12,sw*.035);cx.fill()}}}
  /* cracks (only below the beam) */
  const cg=eo((t-.4)/.55);
  if(cg>0){cx.save();cx.beginPath();cx.rect(sx,sY,sw,sy+sh-sY);cx.clip();cx.strokeStyle='rgba(235,245,255,.85)';cx.lineCap='round';cx.lineJoin='round';
   CR.forEach(c=>{const n=Math.max(2,Math.floor(c.pts.length*cg));cx.lineWidth=c.d?1:1.6;cx.beginPath();for(let i=0;i<n;i++){const p=c.pts[i];const px=sx+p[0]*sw,py=sy+p[1]*sh;i?cx.lineTo(px,py):cx.moveTo(px,py)}cx.stroke()});
   cx.fillStyle='rgba(235,245,255,.9)';cx.beginPath();cx.arc(sx+IX*sw,sy+IY*sh,3,0,7);cx.fill();cx.restore()}
  /* scan beam */
  if(scan>0&&scan<1){const bg=cx.createLinearGradient(0,sY-26,0,sY+6);bg.addColorStop(0,'rgba(127,211,255,0)');bg.addColorStop(.8,'rgba(127,211,255,.55)');bg.addColorStop(1,'rgba(255,255,255,1)');cx.fillStyle=bg;cx.fillRect(sx,sY-26,sw,30);
   const n=Math.round(5*(dt*60));for(let i=0;i<n;i++)P.push({x:sx+Math.random()*sw,y:sY,vx:(Math.random()-.5)*90,vy:-40-Math.random()*120,l:0,m:.4+Math.random()*.5})}
  /* check mark when done */
  const ck=eo((t-2.12)/.4);
  if(ck>0){cx.strokeStyle='#fff';cx.lineWidth=Math.max(4,sw*.05);cx.lineCap='round';cx.lineJoin='round';const cx0=sx+sw/2,cy0=sy+sh*.47,s=sw*.22;
   const pts=[[cx0-s,cy0],[cx0-s*.3,cy0+s*.68],[cx0+s,cy0-s*.62]];const L1=Math.hypot(pts[1][0]-pts[0][0],pts[1][1]-pts[0][1]),L2=Math.hypot(pts[2][0]-pts[1][0],pts[2][1]-pts[1][1]),Lk=(L1+L2)*ck;
   cx.beginPath();cx.moveTo(pts[0][0],pts[0][1]);if(Lk<=L1){const k=Lk/L1;cx.lineTo(pts[0][0]+(pts[1][0]-pts[0][0])*k,pts[0][1]+(pts[1][1]-pts[0][1])*k)}else{cx.lineTo(pts[1][0],pts[1][1]);const k=(Lk-L1)/L2;cx.lineTo(pts[1][0]+(pts[2][0]-pts[1][0])*k,pts[1][1]+(pts[2][1]-pts[1][1])*k)}cx.stroke()}
  cx.restore();cx.restore();
  /* particles */
  for(let i=P.length-1;i>=0;i--){const p=P[i];p.l+=dt;if(p.l>p.m){P.splice(i,1);continue}p.x+=p.vx*dt;p.y+=p.vy*dt;const k=p.l/p.m;cx.fillStyle=`rgba(${k<.4?'255,255,255':'127,211,255'},${1-k})`;cx.fillRect(p.x,p.y,2,2)}
  /* wordmark */
  const wk=eo((t-2.35)/.5);W.style.opacity=wk;W.style.transform=`translateY(${(1-wk)*16}px)`;
  T.style.opacity=ei((t-2.7)/.4);
  if(t>=3.55){leave();return}
  requestAnimationFrame(f)}
 const go=()=>requestAnimationFrame(f);
 try{Promise.race([document.fonts.load("800 60px Manrope"),new Promise(r=>setTimeout(r,600))]).then(go)}catch(e){go()}
})();
})();
