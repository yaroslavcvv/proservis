(function(){
const $=id=>document.getElementById(id);
const WA='79013909757',TG='https://t.me/+79013909757';
const waURL=t=>'https://wa.me/'+WA+'?text='+encodeURIComponent(t);

const toTop=()=>{if(!location.hash)window.scrollTo(0,0)};
addEventListener('load',toTop);
addEventListener('pageshow',e=>{if(e.persisted){if($('pl'))location.reload();else toTop()}});
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a)return;try{const u=new URL(a.href,location.href);if(u.origin===location.origin&&!a.target)sessionStorage.setItem('ps-in','1')}catch(_){}});

function copyNow(t){let ok=false;try{const ta=document.createElement('textarea');ta.value=t;ta.setAttribute('readonly','');ta.style.cssText='position:fixed;top:0;left:0;opacity:0';document.body.appendChild(ta);ta.select();ta.setSelectionRange(0,t.length);ok=document.execCommand('copy');ta.remove()}catch(_){}
 try{navigator.clipboard&&navigator.clipboard.writeText(t).catch(()=>{})}catch(_){}return ok}
const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;');

/* menu */
const menu=$('menu');let mLast=null;
function openMenu(){mLast=document.activeElement;menu.classList.add('on');document.body.style.overflow='hidden';$('menuX').focus()}
function closeMenu(){if(!menu.classList.contains('on'))return;menu.classList.remove('on');document.body.style.overflow='';mLast&&mLast.focus()}
$('burger').onclick=openMenu;$('menuX').onclick=closeMenu;menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));

/* open / closed — Kaliningrad UTC+2: Mon–Fri 10–17 */
const HR=d=>d>=1&&d<=5?[600,1020]:null;
const kNow=()=>{const k=new Date(Date.now()+2*36e5);return{d:k.getUTCDay(),m:k.getUTCHours()*60+k.getUTCMinutes()}};
(function(){const els=document.querySelectorAll('[data-oc]');
 const f=m=>Math.floor(m/60)+':'+String(m%60).padStart(2,'0');
 const WD=['в воскресенье','в понедельник','во вторник','в среду','в четверг','в пятницу','в субботу'];
 function upd(){const{d,m}=kNow(),h=HR(d);const on=!!h&&m>=h[0]&&m<h[1];let t;
  if(on)t='Офис открыт до '+f(h[1]);
  else if(h&&m<h[0])t='Откроемся сегодня в '+f(h[0]);
  else{let n=(d+1)%7,i=1;while(!HR(n)){n=(n+1)%7;i++}t='Откроемся '+(i===1?'завтра':WD[n])+' в '+f(HR(n)[0])}
  els.forEach(e=>{e.hidden=false;e.classList.toggle('on',on);e.textContent=t});
  const hr=$('hrs');if(hr)[...hr.children].forEach(x=>x.classList.toggle('td',+x.dataset.d===d))}
 upd();setInterval(upd,60000)})();

/* maps: loaded only on click */
(function(){const mp=$('map');if(!mp)return;let cur='ya';
 const src={ya:()=>'https://yandex.ru/map-widget/v1/?oid=194898335751&ol=biz&z=17',
  dg:()=>'https://widgets.2gis.com/widget?type=firmsonmap&options='+encodeURIComponent(JSON.stringify({pos:{lat:54.750525,lon:20.504199,zoom:17},opt:{city:'kaliningrad'},org:'70000001052517075'}))};
 const show=()=>{mp.innerHTML=`<iframe src="${src[cur]()}" title="ПроСервис, ул. Горького, 168 — ${cur==='ya'?'Яндекс Карты':'2ГИС'}" loading="lazy" allowfullscreen></iframe>`};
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
const topClose=()=>{closeMenu();if(mStack.length)closeOv(mStack[mStack.length-1].ov)};

/* ---------- measurer request: what → object → day → contacts → WhatsApp / Telegram ---------- */
const SV=['Остекление балкона или лоджии','Пластиковые окна','Отделка балкона под ключ','Утепление и обшивка снаружи','Ремонт и регулировка окон','Замена стеклопакета','Откосы, подоконники, отливы','Москитные сетки и шторы','Двери','Другое'];
const OB=['Квартира','Частный дом','Дача','Офис или подъезд'];
const ov=$('ov');
if(ov){
 $('sv').innerHTML=SV.map(n=>`<label><input type="checkbox" value="${n}"><span>${n}</span></label>`).join('');
 $('ob').innerHTML=OB.map(n=>`<label><input type="radio" name="ob" value="${n}"><span>${n}</span></label>`).join('');
 const WD=['Вс','Пн','Вт','Ср','Чт','Пт','Сб'],MN=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
 const days=[];for(let i=0;i<14;i++){const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()+i);days.push(d)}
 const late=(()=>{const{d,m}=kNow(),h=HR(d);return !h||m>=h[1]-60})();
 const wk=d=>d.getDay()===0||d.getDay()===6;
 const off=(d,i)=>wk(d)||(i===0&&late);
 $('days').innerHTML=days.map((d,i)=>`<button type="button" class="day" data-i="${i}" ${off(d,i)?`disabled aria-label="${d.getDate()} ${MN[d.getMonth()]} — ${wk(d)?'выходной':'уже поздно'}"`:`aria-label="${d.getDate()} ${MN[d.getMonth()]}"`}><small>${i===0?'Сег':i===1?'Зав':WD[d.getDay()]}</small><b>${d.getDate()}</b></button>`).join('');
 const fmtD=d=>`${d.getDate()} ${MN[d.getMonth()]}, ${['воскресенье','понедельник','вторник','среда','четверг','пятница','суббота'][d.getDay()]}`;
 let step=0,day=null;
 $('days').onclick=e=>{const b=e.target.closest('.day');if(!b||b.disabled)return;day=+b.dataset.i;[...$('days').children].forEach(x=>x.classList.toggle('on',x===b));$('mon').textContent=fmtD(days[day])+' · время согласуем в чате';$('err').textContent=''};
 const sv=()=>[...$('sv').querySelectorAll('input:checked')].map(x=>x.value);
 const ob=()=>{const r=$('ob').querySelector('input:checked');return r?r.value:''};
 const obTxt=()=>{const a=$('adr').value.trim();return a?ob()+', '+a:ob()};
 function msg(){const c=$('cmt').value.trim();return ['Здравствуйте! Хочу вызвать замерщика ПроСервис.','Что нужно: '+(sv().join(', ')||'расскажу в чате'),c?'Комментарий: '+c:'','Объект: '+obTxt(),'Удобный день для замера: '+fmtD(days[day]),'Имя: '+$('nm').value.trim(),'Телефон: '+$('tl').value.trim()].filter(Boolean).join('\n')}
 function go(n){step=n;ov.querySelectorAll('.pane').forEach(p=>p.classList.toggle('on',+p.dataset.p===n));[...$('prog').children].forEach((x,i)=>x.classList.toggle('on',i<=n));
  $('back').style.display=n>0&&n<4?'':'none';$('next').textContent=n===3?'Готово':'Далее';$('err').textContent='';$('bkB').scrollTop=0;$('bkF').style.display=n===4?'none':''}
 $('next').onclick=()=>{
  if(step===0&&!sv().length&&!$('cmt').value.trim())return $('err').textContent='Отметьте, что нужно сделать, или опишите своими словами';
  if(step===1&&!ob())return $('err').textContent='Выберите, где объект';
  if(step===2&&day===null)return $('err').textContent='Выберите день';
  if(step===3){const nm=$('nm').value.trim(),tl=digits($('tl').value);
   if(nm.length<2)return $('err').textContent='Укажите имя';
   if(tl.length<11)return $('err').textContent='Укажите телефон полностью';
   if(!$('cs').checked)return $('err').textContent='Нужно согласие на обработку данных';
   $('sum').innerHTML=`<div><span>Что нужно</span><b>${esc(sv().join(', ')||'—')}</b></div><div><span>Объект</span><b>${esc(obTxt())}</b></div><div><span>День замера</span><b>${fmtD(days[day])}</b></div><div><span>Имя</span><b>${esc(nm)}</b></div>`;
   $('waB').href=waURL(msg());$('copied').textContent=''}
  go(step+1)};
 $('back').onclick=()=>go(step-1);
 $('tgB').addEventListener('click',()=>{const ok=copyNow(msg());$('copied').textContent=ok?'Текст заявки скопирован — вставьте его в чат Telegram':'Откроется чат Telegram — коротко опишите задачу'});
 function openB(s){$('copied').textContent='';$('sv').querySelectorAll('input').forEach(i=>i.checked=!!s&&s.split('|').includes(i.value));go(0);openOv(ov)}
 document.addEventListener('click',e=>{const b=e.target.closest('[data-book]');if(b){e.preventDefault();topClose();openB(b.dataset.sv||'')}});
}

/* ---------- small message forms: order status and price by photo ---------- */
function fmsg(f){const g=n=>{const x=f.querySelector(`[name=${n}]`);return x?x.value.trim():''};
 if(f.classList.contains('pform')){const w=[...f.querySelectorAll('input[name=w]:checked')].map(x=>x.value);
  return ['Здравствуйте! Хочу узнать примерную стоимость.','Что нужно: '+(w.join(', ')||'расскажу в чате'),g('sz')?'Размеры: '+g('sz'):'','Фото пришлю следующим сообщением.'].filter(Boolean).join('\n')}
 return ['Здравствуйте! Подскажите, пожалуйста, на какой стадии мой заказ?',g('nm')?'Имя: '+g('nm'):'','Телефон, указанный в договоре: '+g('tl'),g('ad')?'Адрес объекта: '+g('ad'):''].filter(Boolean).join('\n')}
document.querySelectorAll('form.sform').forEach(f=>{const er=f.querySelector('.err'),info=f.querySelector('.copied');
 f.addEventListener('submit',e=>e.preventDefault());
 const ok=()=>{const t=f.querySelector('[name=tl]');if(t&&digits(t.value).length<11){er.textContent='Укажите телефон, указанный в договоре';return false}er.textContent='';return true};
 f.querySelector('.f-wa').addEventListener('click',e=>{if(!ok()){e.preventDefault();return}e.currentTarget.href=waURL(fmsg(f))});
 f.querySelector('.f-tg').addEventListener('click',e=>{if(!ok()){e.preventDefault();return}const c=copyNow(fmsg(f));info.textContent=c?'Текст скопирован — вставьте его в чат Telegram и прикрепите фото':'Откроется чат Telegram — напишите, что нужно'})});
[['sov','[data-status]','[name=tl]'],['pov','[data-photo]','input']].forEach(([id,sel,fc])=>{const o=$(id);if(o)document.addEventListener('click',e=>{const b=e.target.closest(sel);if(b){e.preventDefault();topClose();openOv(o,o.querySelector(fc))}})});

/* ---------- price list: tabs + search ---------- */
(function(){const t=document.querySelector('.stabs[data-for]');if(!t)return;const gs=[...document.querySelectorAll('.pgr[data-g]')],q=$('q'),nr=$('nores');let tab='all';
 const norm=s=>s.toLowerCase().replace(/ё/g,'е');
 function draw(){const s=norm(q.value.trim());let any=false;
  gs.forEach(g=>{let n=0;g.querySelectorAll('.pr-r').forEach(r=>{const m=!s||norm(r.textContent).includes(s);r.hidden=!m;if(m)n++});const vis=(tab==='all'||g.dataset.g===tab)&&n>0;g.hidden=!vis;if(vis)any=true});
  nr.hidden=any}
 t.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;t.querySelectorAll('button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});tab=b.dataset.g;draw()});
 q.addEventListener('input',draw)})();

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

/* ---------- reviews: filters + show more ---------- */
(function(){const rl=$('rlist');if(!rl)return;const cs=[...rl.children],more=$('rmore');let cat='all',n=12;
 const draw=()=>{let k=0;cs.forEach(c=>{const m=cat==='all'||c.dataset.t.split(' ').includes(cat);c.hidden=!m||(cat==='all'&&k>=n);if(m)k++});more.hidden=cat!=='all'||n>=cs.length};
 more.onclick=()=>{n+=12;draw()};
 const gf=document.querySelector('.gf[data-for=rlist]');gf.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;gf.querySelectorAll('button').forEach(x=>{x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});cat=b.dataset.c;draw()});draw()})();

/* ---------- intro: snow blows through an empty balcony frame, glass slides in, the room warms up ---------- */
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
 const N=3,SN=[];let t0=0,last=0,acc=0;
 function frame(){const fw=Math.min(w*.8,600),fh=Math.min(fw*.62,h*.42);return{x:(w-fw)/2,y:h*.4-fh/2,w:fw,h:fh}}
 const paneT=i=>.95+i*.28;
 function f(now){if(done)return;if(!t0){t0=now;last=now}const t=(now-t0)/1000,dt=Math.min((now-last)/1000,.05);last=now;
  cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,w,h);
  const F=frame(),sw=F.w/N,a0=eo(t/.5),warm=ei((t-1.85)/.8);
  /* warm light behind the glass */
  if(warm>0){const g=cx.createRadialGradient(w/2,F.y+F.h*.55,0,w/2,F.y+F.h*.55,F.w*.85);g.addColorStop(0,`rgba(255,184,72,${.5*warm})`);g.addColorStop(.55,`rgba(246,140,35,${.16*warm})`);g.addColorStop(1,'rgba(246,140,35,0)');cx.fillStyle=g;cx.fillRect(0,0,w,h)}
  /* snow */
  acc+=dt*(t<1.9?150:40);while(acc>1){acc--;SN.push({x:-20-Math.random()*w*.3,y:Math.random()*h*1.1-h*.2,vx:260+Math.random()*220,vy:70+Math.random()*90,r:1+Math.random()*2.2,st:0})}
  for(let i=SN.length-1;i>=0;i--){const s=SN[i];
   if(s.st){s.st-=dt;if(s.st<=0){SN.splice(i,1);continue}}
   else{const nx=s.x+s.vx*dt,ny=s.y+s.vy*dt;
    if(nx>=F.x&&s.x<F.x+F.w&&ny>F.y&&ny<F.y+F.h){const k=Math.floor((Math.max(nx,F.x)-F.x)/sw);if(k>=0&&k<N&&t>paneT(k)+.32&&s.x<F.x+k*sw+2){s.x=F.x+k*sw;s.y=ny;s.st=.6;continue}}
    s.x=nx;s.y=ny;if(s.x>w+20||s.y>h+20){SN.splice(i,1);continue}}
   cx.globalAlpha=(s.st?s.st/.6:1)*.85*a0;cx.fillStyle=warm>.5&&s.st?'#FFE3B0':'#EAF0FF';cx.beginPath();cx.arc(s.x,s.y,s.r,0,7);cx.fill()}
  cx.globalAlpha=1;
  cx.save();cx.globalAlpha=a0;
  /* glass panes slide down one by one */
  for(let i=0;i<N;i++){const k=eo((t-paneT(i))/.42);if(k<=0)continue;const px=F.x+i*sw+5,ph=F.h-10,py=F.y+5-(1-k)*ph*1.1;
   cx.save();cx.beginPath();cx.rect(F.x,F.y,F.w,F.h);cx.clip();
   const gg=cx.createLinearGradient(px,py,px+sw,py+ph);gg.addColorStop(0,`rgba(${warm>0?'255,214,150':'170,190,255'},${.16+.14*warm})`);gg.addColorStop(1,`rgba(120,140,255,${.08+.1*warm})`);cx.fillStyle=gg;cx.fillRect(px,py,sw-10,ph);
   /* sheen */
   const sh=cl((t-paneT(i)-.35)/.5);if(sh>0&&sh<1){const sx=px+(sw+ph*.4)*sh-ph*.4;cx.beginPath();cx.moveTo(sx,py+ph);cx.lineTo(sx+ph*.4,py);cx.lineTo(sx+ph*.4+16,py);cx.lineTo(sx+16,py+ph);cx.closePath();cx.fillStyle='rgba(255,255,255,.35)';cx.fill()}
   cx.restore()}
  /* frame */
  cx.lineWidth=Math.max(3,F.w*.012);cx.strokeStyle='rgba(255,255,255,.92)';cx.lineJoin='round';
  const draw=ei(t/.8);cx.setLineDash([2*(F.w+F.h)*draw,9999]);cx.strokeRect(F.x,F.y,F.w,F.h);cx.setLineDash([]);
  for(let i=1;i<N;i++){const k=ei((t-.3-i*.12)/.5);if(k>0){cx.beginPath();cx.moveTo(F.x+i*sw,F.y);cx.lineTo(F.x+i*sw,F.y+F.h*k);cx.stroke()}}
  /* sill + parapet */
  const pk=ei((t-.2)/.6);cx.fillStyle=`rgba(255,255,255,${.9*pk})`;cx.fillRect(F.x-12,F.y+F.h,(F.w+24)*pk,Math.max(5,F.w*.016));
  cx.fillStyle=`rgba(255,255,255,${.08*pk})`;cx.fillRect(F.x-12,F.y+F.h+F.w*.016,F.w+24,F.h*.38);
  /* sun inside the middle pane */
  if(warm>0){const cx0=F.x+F.w/2,cy0=F.y+F.h*.5,r=Math.min(sw,F.h)*.16*eo((t-1.9)/.6);cx.fillStyle='#FFC24A';cx.beginPath();cx.arc(cx0,cy0,r,0,7);cx.fill();
   cx.strokeStyle='rgba(255,194,74,.9)';cx.lineWidth=2.5;cx.lineCap='round';for(let i=0;i<8;i++){const a=i/8*Math.PI*2+t*.4,r1=r*1.45,r2=r*(1.45+.5*warm);cx.beginPath();cx.moveTo(cx0+Math.cos(a)*r1,cy0+Math.sin(a)*r1);cx.lineTo(cx0+Math.cos(a)*r2,cy0+Math.sin(a)*r2);cx.stroke()}}
  cx.restore();
  const wk=eo((t-2.3)/.5);W.style.opacity=wk;W.style.transform=`translateY(${(1-wk)*16}px)`;
  T.style.opacity=ei((t-2.65)/.4);
  if(t>=3.7){leave();return}
  requestAnimationFrame(f)}
 const go=()=>requestAnimationFrame(f);
 try{Promise.race([document.fonts.load("600 14px 'JetBrains Mono'"),new Promise(r=>setTimeout(r,600))]).then(go)}catch(e){go()}
})();
})();
