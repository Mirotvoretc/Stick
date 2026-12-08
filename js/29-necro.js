/* ===================================================================
   v3.1 — НЕКРОМАНТ (души), КОНТРПИК БАРДА, ТРЕНИРОВКА,
   удары падающих предметов в полёте
   =================================================================== */
const zmMode=()=>G.mode=='zomb'||!!G.surv;
const NC={cap:60};
const necroCost=m=>zmMode()?(m?50:20):(m?25:10);
const necroHeal=m=>(m?40:15)+(zmMode()?20:0);
CH.push({n:'Некромант',hp:290,sp:1,dm:1,necro:1,d:'290 HP. Поглощает души: умерший рядом зомби или враг — +1 душа (мини-босс +5), плюс 1 душа каждые 6–7 с. Способность: 10 душ — 2–3 призванных зомби (они преследуют и бьют ближайших врагов). Зажми «вниз» + способность: 25 душ — призвать мини-босса. Гибель призванного лечит некроманта на +15 (мини-босс +40). В зомби-режимах цены 20 / 50 душ, лечение +35 / +60.'});
const NECRO_CH=CH.length-1;
Object.assign(EVN,{nSoul:'душ от каждого убийства',nCap:'лимит призванных',nLife:'время жизни призванных'});
EVO[NECRO_CH]=mkEvo(
 EV('Жнец','+1 душа с каждого убийства, HP +15%',{hp:1.15,nSoul:1}),
 EV('Повелитель мертвецов','призванные живут на 50% дольше, урон +10%',{dm:1.1,nLife:1.5}),
 EV('Костяной двор','способность на 20% чаще, призванных до 12',{kcm:1.2,nCap:4}));
LEG_DATA[NECRO_CH]=[['Жатва душ','aura'],['Легион мёртвых','orbit'],['Вторая смерть','timestop']];
{const D=EVO[NECRO_CH],ld=LEG_DATA[NECRO_CH];LEG_KIND.forEach((k,i)=>{const [n,rid]=ld[i];D.subs[k.th].push({id:'L'+i,tier:5,cost:10,n:'★ '+n,up:k.t+' '+LEG_RIDER[rid],dn:'',m:{leg:k.id,rid}})})}

/* ---------- души ---------- */
let SW=[];
const necros=()=>ents.filter(e=>e.hp>0&&CH[e.ch].necro&&!e.cl);
function necroMinions(e,mini){return ents.filter(o=>o.hp>0&&o.nmin&&o.nown===e&&(mini==null||(mini?o.nmin==2:o.nmin==1)))}
function soulTo(n,x,y,v){SW.push({x,y,to:n,v,t:0,ph:R()*6,tr:[]})}
function necroTick(e,dt){
 e.sou=e.sou||0;e.snT=(e.snT==null?4+R()*2:e.snT)-dt;
 if(e.snT<=0){e.snT=zmMode()?6+R():(e.hp<e.mh*.5?4+R():5+R());if(e.sou<NC.cap){e.sou++;TX.push({x:e.x,y:e.y-e.h-24,t:'+1 душа',l:.7,c:'#9bffd0',s:15});animeT('ring',e.x,e.y-e.h*.5,'#9bffd0',{r:50,d:.3})}}
 if(e.pi==null&&e.kc<=0&&e.hp>0&&ents.some(o=>o.hp>0&&o.tm!=e.tm&&!o.cl&&Math.abs(o.x-e.x)<520)){
  const m=e.sou>=necroCost(1)&&R()<.35&&!necroMinions(e,1).length;if(e.sou>=necroCost(m))necroCast(e,m)}}
function necroPress(e){if(e.kc>0)return;necroCast(e,!!(e.in&&e.in.d&&e.pi!=null))}
function necroCast(e,mini){
 const cost=necroCost(mini),v=e.ev||{},cap=8+(v.nCap||0);e.sou=e.sou||0;
 if(e.sou<cost){TX.push({x:e.x,y:e.y-e.h-18,t:'НУЖНО '+cost+' ДУШ ('+e.sou+')',l:.8,c:'#9aa4b8',s:16});e.kc=.6;e.kcMax=.6;return false}
 if(mini&&necroMinions(e,1).concat(necroMinions(e,0)).length&&necroMinions(e,true).length){TX.push({x:e.x,y:e.y-e.h-18,t:'МИНИ-БОСС УЖЕ ПРИЗВАН',l:.8,c:'#9aa4b8'});e.kc=.6;e.kcMax=.6;return false}
 if(!mini&&necroMinions(e).length>=cap){TX.push({x:e.x,y:e.y-e.h-18,t:'ЛИМИТ ПРИЗВАННЫХ',l:.8,c:'#9aa4b8'});e.kc=.6;e.kcMax=.6;return false}
 e.sou-=cost;const life=(mini?60:40)*(v.nLife||1);
 animeT('ring',e.x,e.y-e.h*.5,'#9bffd0',{r:mini?220:130,d:.5});animeT('lines',e.x,e.y-e.h*.5,'#7fe0c0',{r:mini?200:110,d:.4,n:mini?26:14});G.sh=Math.max(G.sh,mini?14:5);
 if(mini){const z=spawnMini(5*(1+(R()*3|0)));z.tm=e.tm;z.ownerSlime=e;z.nmin=2;z.nown=e;z.life=life;z.dropped=1;z.x=cl(e.x+e.f*80,40,W-40);z.y=e.y;z.vy=-200;z.hp=z.mh=Math.round(z.mh*.85);
  TX.push({x:z.x,y:z.y-z.h-26,t:'МИНИ-БОСС ПРИЗВАН',l:1.2,c:'#9bffd0',s:20});cutIn('ВОССТАНЬ!','НЕКРОМАНТ · '+cost+' ДУШ','#7fe0c0');e.kc=18;e.kcMax=18}
 else{const n=2+(R()<.5?1:0),w=Math.max(3,G.wv||3);for(let i=0;i<n;i++){const z=spawnZ(w,cl(e.x+e.f*(46+i*34)+(R()-.5)*14,30,W-30),e.y,'n',e.tm,e);z.c='#7fe0c0';z.nmin=1;z.nown=e;z.life=life;z.vy=-260;z.dm=(z.dm||1);for(let k=0;k<6;k++)PT.push({x:z.x+(R()-.5)*24,y:z.y,vx:(R()-.5)*80,vy:-80-R()*100,g:-20,l:.8,c:'#9bffd0',r:2.5})}
  TX.push({x:e.x,y:e.y-e.h-20,t:'ВОССТАНЬТЕ! −'+cost,l:.9,c:'#9bffd0',s:18});e.kc=8;e.kcMax=8}
 if(typeof coopTrigger=='function')coopTrigger(e);if(typeof odTrigger=='function')odTrigger(e);return true}
const _die29=die;
die=function(o){
 if(o.nmin){const n=o.nown,first=!o.souled;
  if(first&&!o.nexp&&n&&n.hp>0){const h=necroHeal(o.nmin==2);n.hp=Math.min(n.mh,n.hp+h);TX.push({x:n.x,y:n.y-n.h-12,t:'+'+h,l:1,c:'#7ee08a',s:18});fx(n.x,n.y-n.h/2,10,'#7ee08a',200);animeT('ring',n.x,n.y-n.h*.5,'#7ee08a',{r:60,d:.3})}
  o.souled=1;_die29(o);return}
 const first=!o.souled;_die29(o);
 if(!first||o.cl)return;
 for(const n of necros()){if(n.tm==o.tm&&!o.z)continue;if(o.tm==n.tm&&o.z)continue;
  const cr=typeof credOf=='function'?credOf(o.lastHitSource):o.lastHitSource;
  if(cr===n||Math.hypot(o.x-n.x,o.y-n.y)<340){const v=(n.ev&&n.ev.nSoul||0),amt=(o.mini?5:o.elite?2:o.B?5:o.pi!=null||!o.z?2:1)+v;
   const k=Math.min(amt,5);for(let i=0;i<k;i++)soulTo(n,o.x+(R()-.5)*20,o.y-o.h*.6-i*6,amt/k)}}}
function soulsUpd(dt){
 for(const s of SW){s.t+=dt;const n=s.to;if(!n||n.hp<=0){s.dead=1;continue}
  const tx=n.x,ty=n.y-n.h*.6,dx=tx-s.x,dy=ty-s.y,d=Math.hypot(dx,dy)||1,sp=(160+s.t*520);
  s.x+=dx/d*sp*dt+Math.sin(s.t*9+s.ph)*30*dt;s.y+=dy/d*sp*dt-(s.t<.25?140*dt:0);s.tr.push([s.x,s.y]);if(s.tr.length>9)s.tr.shift();
  if(d<16){s.dead=1;n.sou=Math.min(NC.cap,(n.sou||0)+s.v);fx(tx,ty,4,'#9bffd0',140)}}
 SW=SW.filter(s=>!s.dead)}
function drawNecro(){
 cx.save();for(const s of SW){cx.globalCompositeOperation='lighter';for(let i=0;i<s.tr.length;i++){cx.globalAlpha=i/s.tr.length*.5;cx.fillStyle='#7fe0c0';cx.beginPath();cx.arc(s.tr[i][0],s.tr[i][1],2+i*.3,0,7);cx.fill()}cx.globalAlpha=.95;cx.fillStyle='#d6fff0';cx.beginPath();cx.arc(s.x,s.y,4,0,7);cx.fill();cx.globalAlpha=.3;cx.fillStyle='#7fe0c0';cx.beginPath();cx.arc(s.x,s.y,10,0,7);cx.fill()}cx.restore();
 for(const e of necros()){const n=Math.min(e.sou||0,14),T=G.t*1.6,ct=necroCost(0);cx.save();
  cx.globalAlpha=.16+.06*Math.sin(G.t*3);cx.fillStyle='#7fe0c0';cx.beginPath();cx.ellipse(e.x,e.y-2,34,8,0,0,7);cx.fill();cx.globalAlpha=1;
  for(let i=0;i<n;i++){const a=T+i*6.283/Math.max(6,n),r=24+(i%2)*6;cx.globalCompositeOperation='lighter';cx.fillStyle=i<ct?'#9bffd0':'#5fb8ff';cx.globalAlpha=.85;cx.beginPath();cx.arc(e.x+Math.cos(a)*r,e.y-e.h*.55+Math.sin(a)*r*.45,3.4,0,7);cx.fill()}
  cx.globalCompositeOperation='source-over';cx.globalAlpha=.95;cx.font='bold 13px system-ui,sans-serif';cx.textAlign='center';cx.fillStyle='#0b0d17';cx.fillText('☠ '+(e.sou|0),e.x+1,e.y-e.h-9);cx.fillStyle=(e.sou||0)>=necroCost(0)?'#9bffd0':'#9aa4b8';cx.fillText('☠ '+(e.sou|0),e.x,e.y-e.h-10);cx.restore()}
 for(const o of ents){if(!o.nmin||o.hp<=0)continue;cx.save();cx.globalCompositeOperation='lighter';cx.globalAlpha=.25+.1*Math.sin(G.t*6+o.x);cx.fillStyle='#7fe0c0';cx.beginPath();cx.ellipse(o.x,o.y-o.h*.5,o.w*.9,o.h*.62,0,0,7);cx.fill();cx.restore();
  if(o.life<5&&Math.sin(G.t*18)>0){cx.save();cx.globalAlpha=.5;cx.fillStyle='#fff';cx.fillRect(o.x-o.w/2,o.y-o.h,o.w,o.h);cx.restore()}}}

/* ---------- контрпик Барда: удары сбивают ноты, оглушение срывает ритм ---------- */
function bardDisrupt(o,n,why){const B=o.bd;if(!B)return;let k=0;for(let i=0;i<4&&k<n;i++){if(B.res[i])continue;B.res[i]=-1;B.jud[i]=0;k++}
 if(k){TX.push({x:o.x,y:o.y-o.h-20,t:why||'СБИТ РИТМ!',l:.8,c:'#ff7a7a',s:19});fx(o.x,o.y-o.h-10,6,'#ffd166',220);animeT('lines',o.x,o.y-o.h-10,'#ff7a7a',{r:60,d:.25,n:10})}}
const _hit29=hit;
hit=function(o,d,...r){const b=o&&o.bd&&o.hp>0,h0=o?o.hp:0,res=_hit29(o,d,...r);
 if(b&&o.bd&&o.hp>0&&h0-o.hp>=1&&d>=14)bardDisrupt(o,d>=34?2:1);return res};
/* ---------- удары падающих предметов в полёте ---------- */
function fallHitTick(dt){
 const L=[],ev=G.ev;
 try{if(ev&&ev.active>0&&ev.list&&(ev.type=='meteor'||ev.type=='rockfall'))for(const m of ev.list)if(!m.done&&!(m.d>0)&&m.vy>150)L.push({o:m,x:m.x,y:m.y,r:ev.type=='meteor'?40:30,dm:ev.type=='meteor'?30:18,tm:-1,src:null,aid:null,c:ev.type=='meteor'?'#ffb36a':'#c9b79a'})}catch(x){}
 for(const h of HZ)if(h.k=='rock'&&!h.dead&&h.t>=h.wt&&h.vy>120)L.push({o:h,x:h.x,y:h.fy,r:30,dm:h.dm*.8,tm:h.tm,src:h.src,aid:h.aid,c:h.c||'#c9b79a'});
 for(const f of L){const seen=f.o.fh||(f.o.fh=new Set());
  for(const e of ents){if(e.hp<=0||e.tm==f.tm||seen.has(e)||e.bat>0)continue;
   if(Math.abs(e.x-f.x)<e.w/2+f.r*.85&&f.y>e.y-e.h-f.r*.6&&f.y<e.y+8){seen.add(e);hit(e,f.dm,f.src,(Math.sign(e.x-f.x)||1)*220,0,1,f.aid);e.vy=Math.max(e.vy,260);fx(f.x,f.y,12,f.c,320);RG.push({x:f.x,y:f.y,l:.25});TX.push({x:e.x,y:e.y-e.h-12,t:'НА ЛЕТУ!',l:.6,c:f.c,s:16});G.sh=Math.max(G.sh,5)}}
  for(const t of TUR){if(t.hp<=0||t.tm==f.tm||seen.has(t))continue;if(Math.abs(t.x-f.x)<(t.w||30)/2+f.r*.8&&f.y>t.y-(t.h||40)-f.r*.5&&f.y<t.y+6){seen.add(t);hitTur(t,f.dm*1.3,f.src);fx(f.x,f.y,8,f.c,260)}}}}

/* ---------- ТРЕНИРОВКА ---------- */
const TR={cls:0,wp:'fist',map:0,kind:'dummy',inf:1,bot:0};
const TR_KINDS=[['dummy','Манекен'],['zomb','Зомби'],['bot','Бот-противник'],['boss','Мини-босс']];
function trainScreen(){let el=document.getElementById('trn');if(!el){el=document.createElement('div');el.className='sc';el.id='trn';el.innerHTML='<div class="box" id="tb"></div>';document.body.appendChild(el)}
 const opt=(a,v)=>a.map(x=>`<button class="ch s ${x[0]==v?'on':''}" onclick="TR.${a.k}=${typeof x[0]=='number'?x[0]:"'"+x[0]+"'"};trainScreen()">${x[1]}</button>`).join('');
 const cls=CH.map((c,i)=>[i,c.n]);cls.k='cls';const kinds=TR_KINDS.map(x=>x);kinds.k='kind';
 const wps=[['fist','Кулаки'],...Object.keys(WP).filter(k=>!['fist','gravity','rain','time','mirror'].includes(k)).map(k=>[k,WP[k].n])];wps.k='wp';
 const maps=MP.map((m,i)=>[i,m.n]);maps.k='map';const bots=CH.map((c,i)=>[i,c.n]);bots.k='bot';
 $('tb').innerHTML=`<h1>ТРЕНИРОВКА</h1><p>Пробуй классы, оружие и способности без риска. Смерть не страшна, урон считается в углу экрана. Esc — пауза и выход.</p>
 <h2>Класс</h2><div class="row" style="flex-wrap:wrap">${opt(cls,TR.cls)}</div>
 <h2>Оружие</h2><div class="row" style="flex-wrap:wrap">${opt(wps,TR.wp)}</div>
 <h2>Цель</h2><div class="row" style="flex-wrap:wrap">${opt(kinds,TR.kind)}</div>
 ${TR.kind=='bot'?`<h2>Класс бота</h2><div class="row" style="flex-wrap:wrap">${opt(bots,TR.bot)}</div>`:''}
 <h2>Карта</h2><div class="row" style="flex-wrap:wrap">${opt(maps,TR.map)}</div>
 <p><label><input type="checkbox" ${TR.inf?'checked':''} onchange="TR.inf=this.checked?1:0"> Бесконечные патроны и быстрая перезарядка способности</label></p>
 <div class="row" style="justify-content:center"><button class="bt big" onclick="startTrain()">Начать</button><button class="bt" onclick="menu()">Назад</button></div>`;show('trn')}
function startTrain(){const sv=[S.mode,S.p[0].ch,S.maps.slice()];S.mode='train';S.p[0].ch=TR.cls;S.maps=[TR.map];show('');startMatch(0);S.mode=sv[0];S.p[0].ch=sv[1];S.maps=sv[2]}
function trSpawn(){const pl=ents.find(e=>e.pi==0),x=cl((pl?pl.x:W/2-420)+280,60,W-60);
 if(TR.kind=='dummy')ents.push(mk({tm:1,dum:1,x,f:-1,c:'#9aa4b8',hp:900,dm:0,ch:0}));
 else if(TR.kind=='zomb'){for(let i=0;i<3;i++)spawnZ(4,cl(x-80+i*90,30,W-30),GY,'n',1)}
 else if(TR.kind=='bot')ents.push(mk({tm:1,x,f:-1,c:'#e86a6a',ch:TR.bot,dm:.8,hp:CH[TR.bot].hp,ai:'aggressive'}));
 else if(TR.kind=='boss'){const z=spawnMini(5*(1+(R()*3|0)));z.x=x;z.y=GY}}
const _nr29=nextRound;
nextRound=function(){_nr29();if(G.mode=='train'){G.train=1;G.tr={log:[],tot:0,max:0,rs:0};G.cd=.3;G.bn='ТРЕНИРОВКА';G.bt=1.4;const p=ents.find(e=>e.pi==0);if(p&&TR.wp!='fist'&&WP[TR.wp]){p.wp=TR.wp;p.am=WP[TR.wp].am||60}trSpawn()}};
const _bot29=bot;
bot=function(e,dt){if(e.dum){e.in={};e.vx*=.9;return}_bot29(e,dt)};
function trainTick(dt){const T=G.tr;if(!T||G.cd>0)return;
 const p=ents.find(e=>e.pi==0);
 if(p){if(p.hp<=0&&!(p.dd>.1)||(p.hp<=0&&p.dd<=0)){p.hp=p.mh;p.dd=0;p.invuln=1.5;p.x=W/2-300;p.y=GY;p.vy=0;TX.push({x:p.x,y:p.y-80,t:'ВОЗВРАТ',l:.8,c:'#9bffd0'})}
  if(TR.inf){if(p.wp!='fist'&&p.am<5)p.am=WP[p.wp].am||60;if(p.kc>1.5&&!CH[p.ch].bard)p.kc=Math.max(0,p.kc-dt*3)}}
 const foes=ents.filter(e=>e.tm==1&&!e.cl);
 for(const e of foes){if(e.th==null)e.th=e.hp;const d=e.th-e.hp;if(d>0&&e.hp>0){T.log.push({t:G.t,d});T.tot+=d;T.max=Math.max(T.max,d)}e.th=e.hp;
  if(e.dum||e.ch!=null&&!e.z&&!e.mini){e.rgT=(e.rgT||0)+dt;if(d>0)e.rgT=0;if(e.hp>0&&e.hp<e.mh&&e.rgT>2.5){e.hp=Math.min(e.mh,e.hp+e.mh*dt*.5);e.th=e.hp}}}
 T.log=T.log.filter(x=>G.t-x.t<5);
 T.rs-=dt;if(T.rs<=0){T.rs=1;if(!foes.some(e=>e.hp>0)){T.rs=1.8;trSpawn()}}
 if(K['KeyR']&&!T.rk){T.rk=1;for(const e of ents)if(e.tm==1)e.hp=0,e.dd=.3;ents=ents.filter(e=>e.tm!=1);trSpawn()}if(!K['KeyR'])T.rk=0}
function drawTrainHud(){const T=G.tr;if(!G.train||!T)return;const dps=T.log.reduce((a,x)=>a+x.d,0)/5;
 cx.save();cx.fillStyle='#0a0c15d8';cx.fillRect(VW-212,96,200,78);cx.strokeStyle='#ffd166';cx.lineWidth=2;cx.strokeRect(VW-212,96,200,78);cx.fillStyle='#ffd166';cx.font='bold 14px system-ui,sans-serif';cx.textAlign='left';cx.fillText('ТРЕНИРОВКА',VW-202,114);
 cx.fillStyle='#fff';cx.font='13px system-ui,sans-serif';cx.fillText('Урон/с: '+dps.toFixed(1),VW-202,134);cx.fillText('Всего: '+Math.round(T.tot)+' · макс. удар: '+Math.round(T.max),VW-202,152);cx.fillStyle='#9aa4b8';cx.fillText('R — новые цели',VW-202,168);cx.restore()}
const _step29=step;
step=function(dt){if(G.train&&!G.end)trainTick(dt);_step29(dt)};

/* ---------- общий тик ---------- */
const _ut29=updTurrets;
updTurrets=function(dt){_ut29(dt);
 soulsUpd(dt);
 for(const o of ents){if(o.nmin&&o.hp>0){o.life-=dt;if(o.life<=0){o.nexp=1;o.hp=0;o.dd=.9;fx(o.x,o.y-o.h/2,12,'#7fe0c0',200)}}
  if(o.bd&&o.hp>0&&(o.stun>0||o.fz>0)){o.bd=null;o.bdLock=.25;o.kc=6;o.kcMax=6;TX.push({x:o.x,y:o.y-o.h-20,t:'РИТМ СОРВАН!',l:.9,c:'#ff7a7a',s:20});animeT('ring',o.x,o.y-o.h*.5,'#ff7a7a',{r:90,d:.3})}}
 fallHitTick(dt)};
const _dk29=drawKiller;
drawKiller=function(){_dk29();drawNecro()};
const _dkb29=drawKillerBar;
drawKillerBar=function(){_dkb29();drawTrainHud()};
/* кнопка в меню */
(function(){const mn=document.querySelector('#menu .mn');if(mn){const b=document.createElement('button');b.className='bt';b.textContent='Тренировка';b.onclick=()=>trainScreen();mn.appendChild(b)}})();
