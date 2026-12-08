/* ===================================================================
   v3.3 — СИГНАТУРНЫЕ ЭВОЛЮЦИИ (ярус 5): новая способность вместо обычной.
   «Дуэль-прицел» у Дуэлянта, ограничение дальности у Киллера.
   1 «метр» в игре ≈ 76 px: 5 м = 380 px, 7 м = 532 px.
   =================================================================== */
const METER=76,DUEL_R=5*METER,KILL_R=7*METER;
const XD={};
const xfoes=(e,r)=>ents.filter(o=>o.hp>0&&o.tm!=e.tm&&!o.cl&&!(o.bat>0)&&Math.hypot(o.x-e.x,(o.y-o.h/2)-(e.y-e.h/2))<r);
const xnear=(e,r)=>{let t=null,b=1e9;for(const o of xfoes(e,r)){const d=Math.hypot(o.x-e.x,o.y-e.y);if(d<b){b=d;t=o}}return t};
const xdmg=(e,b)=>Math.round(b*(CH[e.ch].dm||1)*(e.dm||1));
const xdone=(e,cd,txt,col)=>{e.kc=cd;e.kcMax=cd;TX.push({x:e.x,y:e.y-e.h-20,t:txt,l:1,c:col||'#ffd166',s:20});if(typeof coopTrigger=='function')coopTrigger(e);if(typeof odTrigger=='function')odTrigger(e)};
const xdeny=(e,txt)=>{e.kc=.6;e.kcMax=.6;TX.push({x:e.x,y:e.y-e.h-16,t:txt,l:.8,c:'#9aa4b8',s:16});return false};
const xhit=(o,d,e,kx,st)=>{hit(o,d,e,kx||0,0,1,typeof slimeNextAttackId=='function'?slimeNextAttackId():null);if(st&&o.hp>0&&!o.B)o.stun=Math.max(o.stun||0,st)};
function xdPress(e){const X=XD[e.ev.xd];if(X&&X.press&&e.kc<=0)X.press(e);else if(X&&X.press2)X.press2(e)}
function xdTick(e,dt){const X=XD[e.ev.xd];if(X&&X.tick)X.tick(e,dt)}

/* ---------- Дуэлянт: «Дуэль-прицел» ---------- */
const DZ={T:1.5,R0:180,tol:30};
XD.duel={n:'Дуэль-прицел',cd:10,
 press(e){if(e.dz)return;const t=xnear(e,DUEL_R*1.0);
  if(!t){const far=xnear(e,1400);return xdeny(e,far?'ДАЛЕКО (до 5 м)':'НЕТ ЦЕЛИ')}
  e.dz={tg:t,t:0,ang:R()*6.28,sd:R()*6};animeT('ring',t.x,t.y-t.h*.5,'#9be8ff',{r:54,d:.4});TX.push({x:t.x,y:t.y-t.h-34,t:'ЦЕЛЬ ЗАХВАЧЕНА',l:.7,c:'#9be8ff',s:17})},
 press2(e){const Z=e.dz;if(!Z||Z.t<.1)return;const t=Z.tg,d=Math.hypot(e.x-t.x,e.y-t.y);
  if(d>DUEL_R){e.dz=null;xdone(e,3,'ДАЛЕКО — ВЫСТРЕЛА НЕТ','#9aa4b8');return}
  const p=duelPos(Z),off=Math.hypot(p.x-t.x,p.y-(t.y-t.h/2));
  if(off<=DZ.tol+t.h*.12)duelFire(e,Z);else{e.dz=null;e.kc=XD.duel.cd;e.kcMax=e.kc;TX.push({x:e.x,y:e.y-e.h-20,t:'МИМО!',l:.9,c:'#ff7a7a',s:22});fx(e.x,e.y-e.h,8,'#ffd166',160)}}};
const XD_PRESS_DUEL=XD.duel.press;
XD.duel.press=function(e){if(e.dz)return XD.duel.press2(e);return XD_PRESS_DUEL(e)};
function duelPos(Z){const t=Z.tg,u=Z.t/DZ.T,s=DZ.R0*(1-2*u);return{x:t.x+Math.cos(Z.ang)*s,y:t.y-t.h/2+Math.sin(Z.ang)*s*.7}}
function duelFire(e,Z){const t=Z.tg;e.dz=null;const dmg=xdmg(e,78);
 XB.push({x1:e.x+e.f*14,y1:e.y-e.h*.6,x2:t.x,y2:t.y-t.h*.5,t:0,l:.28,c:'#9be8ff'});
 xhit(t,dmg,e,(Math.sign(t.x-e.x)||1)*380,.4);animeT('slash',t.x,t.y-t.h*.5,'#9be8ff',{a:-.5,r:100,d:.35});animeT('star',t.x,t.y-t.h*.5,'#fff',{r:48,d:.3});
 G.sh=Math.max(G.sh,8);G.hs=Math.max(G.hs||0,.07);e.kc=0;e.kcMax=1;
 TX.push({x:e.x,y:e.y-e.h-20,t:'СКВОЗЬ СТЕНЫ · '+dmg,l:1.1,c:'#9be8ff',s:22});TX.push({x:e.x,y:e.y-e.h-46,t:'ПЕРЕЗАРЯДКА СБРОШЕНА',l:1,c:'#7dff9a',s:15})}
XD.duel.tick=function(e,dt){const Z=e.dz;if(!Z)return;if(!Z.tg||Z.tg.hp<=0){e.dz=null;e.kc=1;e.kcMax=1;return}
 Z.t+=dt;if(Z.t>=DZ.T){e.dz=null;e.kc=XD.duel.cd;e.kcMax=e.kc;TX.push({x:e.x,y:e.y-e.h-20,t:'ВРЕМЯ ВЫШЛО',l:.9,c:'#ff7a7a',s:20})}};
XD.duel.press2=XD.duel.press2;

/* ---------- Киллер: дальность 7 м ---------- */
const _kp32=killerPress;
killerPress=function(e){if(!e.kl&&e.kc<=0&&!(e.klLock>0)){const t=killerTarget(e);if(t&&Math.hypot(t.x-e.x,t.y-e.y)>KILL_R){e.kc=1.2;e.kcMax=1.2;TX.push({x:e.x,y:e.y-e.h-14,t:'ДАЛЕКО (до 7 м)',l:.8,c:'#9aa4b8',s:18});return}}_kp32(e)};
const _kr32=killerResolve;
killerResolve=function(e,ok,silent){const K=e.kl;if(K&&K.tg&&K.tg.hp>0&&!silent&&Math.hypot(K.tg.x-e.x,K.tg.y-e.y)>KILL_R){e.kl=null;e.kc=2;e.kcMax=2;TX.push({x:e.x,y:e.y-e.h-18,t:'СЛИШКОМ ДАЛЕКО — УДАР СБРОШЕН',l:1,c:'#ff7a7a',s:18});return}_kr32(e,ok,silent)};
const _kt32=killerTick;
killerTick=function(e,dt){const K=e.kl;if(K&&K.tg&&K.tg.hp>0&&Math.hypot(K.tg.x-e.x,K.tg.y-e.y)>KILL_R*1.04){e.kl=null;e.kc=2;e.kcMax=2;TX.push({x:e.x,y:e.y-e.h-18,t:'ЦЕЛЬ УШЛА — МЕТКА СБРОШЕНА',l:1,c:'#ff7a7a',s:18});animeT('ring',e.x,e.y-e.h*.5,'#9aa4b8',{r:60,d:.3});return}_kt32(e,dt)};

/* ---------- остальные сигнатурные навыки ---------- */
XD.dawn={n:'Клинок рассвета',cd:7,press(e){const x0=e.x,dir=e.f,len=320;e.invuln=Math.max(e.invuln||0,.3);
 for(const o of xfoes(e,len+60)){if((o.x-x0)*dir>-20&&(o.x-x0)*dir<len+30&&Math.abs(o.y-e.y)<90)xhit(o,xdmg(e,38),e,dir*380,.3)}
 e.x=cl(e.x+dir*len,30,W-30);for(let i=0;i<12;i++){const k=i/12;f2({k:'streak',x:x0+dir*len*k,y:e.y-e.h*(.2+R()*.6),vx:-dir*(80+R()*160),vy:(R()-.5)*60,g:0,life:.25+R()*.15,c:i%2?'#ffe9a8':'#ffffff',w:3})}
 f2({k:'slash',x:e.x,y:e.y-e.h*.55,ang:dir>0?0:Math.PI,r:70,life:.2,w:12,c:'#ffe9a8'});xdone(e,7,'КЛИНОК РАССВЕТА','#ffe9a8')}};
XD.quake={n:'Сейсмический удар',cd:11,press(e){for(const o of xfoes(e,430))if(o.og||Math.abs(o.y-e.y)<30){xhit(o,xdmg(e,36),e,(Math.sign(o.x-e.x)||1)*300,.8);o.vy=-260}
 f2({k:'ring',x:e.x,y:e.y-2,r0:10,r1:430,life:.55,c:'#cbbfa8',w:6,flat:1});for(let i=0;i<10;i++)smokePuff(e.x+(R()-.5)*300,e.y-2,5,.5,(R()-.5)*100,-20,20,.6);G.sh=Math.max(G.sh,14);xdone(e,11,'СЕЙСМИЧЕСКИЙ УДАР','#cbbfa8')}};
XD.bloodpact={n:'Кровавый обмен',cd:14,press(e){if(e.hp<=e.mh*.35)return xdeny(e,'МАЛО HP');e.hp-=e.mh*.2;e.od=6;e.odKc=1;e.xls=6;fx(e.x,e.y-e.h/2,18,'#ff3b4b',320);animeT('lines',e.x,e.y-e.h*.5,'#ff3b4b',{r:120,d:.5,n:24});xdone(e,14,'КРОВАВЫЙ ОБМЕН: −20% HP','#ff6a7a')}};
XD.phase={n:'Фазовый шаг',cd:9,press(e){const t=xnear(e,650);if(!t)return xdeny(e,'НЕТ ЦЕЛИ');animeT('ring',e.x,e.y-e.h*.5,'#bfeaff',{r:60,d:.3});
 e.x=cl(t.x-(t.f||1)*56,30,W-30);e.y=t.y;e.f=t.f||1;e.vx=e.vy=0;e.invuln=Math.max(e.invuln||0,.8);xhit(t,xdmg(e,30),e,e.f*320,.3);
 animeT('slash',t.x,t.y-t.h*.5,'#bfeaff',{a:-.6,r:90,d:.3});xdone(e,9,'ФАЗОВЫЙ ШАГ','#bfeaff')}};
XD.swarm={n:'Рой двойников',cd:18,press(e){for(let i=0;i<2;i++){const c=mk({cl:1,own:e,tm:e.tm,x:e.x+(i?1:-1)*42,y:e.y,f:e.f,c:e.c,hp:Math.round(e.mh/1.75),sz:.9,dm:.67});c.xlife=9;ents.push(c);animeT('ring',c.x,c.y-30,'#bfeaff',{r:40,d:.3})}xdone(e,18,'РОЙ ДВОЙНИКОВ','#bfeaff')}};
XD.revive={n:'Реанимация',cd:16,press(e){let n=0;for(const o of ents){if(o.hp<=0||o.tm!=e.tm||Math.hypot(o.x-e.x,o.y-e.y)>450)continue;const h=o.mh*(o===e?.15:.3);o.hp=Math.min(o.mh,o.hp+h);n++;TX.push({x:o.x,y:o.y-o.h-10,t:'+'+Math.round(h),l:.9,c:'#7ee08a',s:18});animeT('ring',o.x,o.y-o.h*.5,'#7ee08a',{r:56,d:.4})}
 f2({k:'ring',x:e.x,y:e.y-2,r0:10,r1:450,life:.6,c:'#7ee08a',w:4,flat:1});xdone(e,16,'РЕАНИМАЦИЯ','#7ee08a')}};
XD.bloodmoon={n:'Кровавая луна',cd:20,press(e){e.xbm=6;e.xbmT=0;animeT('ring',e.x,e.y-e.h*.5,'#b0182c',{r:200,d:.6});xdone(e,20,'КРОВАВАЯ ЛУНА','#ff4a5a')},
 tick(e,dt){if(!(e.xbm>0))return;e.xbm-=dt;e.xbmT-=dt;if(e.xbmT<=0){e.xbmT=.5;for(const o of xfoes(e,390)){xhit(o,xdmg(e,10),e,0);e.hp=Math.min(e.mh,e.hp+4)}for(let i=0;i<6;i++)f2({k:'ember',x:e.x+(R()-.5)*600,y:e.y-R()*80,vx:0,vy:-30,s:5,sd:R()*6,life:.9,c:'#ff4a5a'})}}};
XD.orbital={n:'Орбитальный удар',cd:14,press(e){const t=xnear(e,900);if(!t)return xdeny(e,'НЕТ ЦЕЛИ');e.xo={x:t.x,y:t.y,tg:t,t:0};xdone(e,14,'ЦЕЛЬ ОТМЕЧЕНА','#ffb35c')},
 tick(e,dt){const O=e.xo;if(!O)return;O.t+=dt;if(O.tg&&O.tg.hp>0){O.x+=(O.tg.x-O.x)*Math.min(1,dt*3);O.y=O.tg.y}
  if(O.t>=1.2){e.xo=null;blastArea(O.x,O.y-20,150,xdmg(e,70),e,e.tm,null,380);f2({k:'streak',x:O.x,y:0,vx:0,vy:4200,g:0,life:.12,c:'#ffe9a8',w:9});G.sh=Math.max(G.sh,12)}}};
XD.ram={n:'Таран',cd:9,press(e){e.xram=.55;e.xrh=new Set;e.invuln=Math.max(e.invuln||0,.2);xdone(e,9,'ТАРАН','#cbbfa8')},
 tick(e,dt){if(!(e.xram>0))return;e.xram-=dt;e.x=cl(e.x+e.f*820*dt,30,W-30);e.vx=e.f*300;if(R()<.6)fxStep(e);for(const o of xfoes(e,70)){if(e.xrh.has(o))continue;e.xrh.add(o);xhit(o,xdmg(e,32),e,e.f*560,.6)}}};
XD.starfall={n:'Падающая звезда',cd:10,press(e){e.vy=-1250;e.og=0;e.xs=1;e.xsT=0;xdone(e,10,'ПАДАЮЩАЯ ЗВЕЗДА','#ffe9a8')},
 tick(e,dt){if(!e.xs)return;e.xsT+=dt;if(e.xsT>.25&&e.vy>0)e.vy=Math.max(e.vy,900);if(e.xsT>.3&&e.og){e.xs=0;blastArea(e.x,e.y-10,170,xdmg(e,55),e,e.tm,null,360);f2({k:'ring',x:e.x,y:e.y-2,r0:10,r1:200,life:.45,c:'#ffe9a8',w:5,flat:1})}}};
XD.flurry={n:'Шквал',cd:11,press(e){e.xf=1.2;e.xfT=0;xdone(e,11,'ШКВАЛ','#ffd166')},
 tick(e,dt){if(!(e.xf>0))return;e.xf-=dt;e.xfT-=dt;e.vx*=.3;if(e.xfT<=0){e.xfT=.15;const t=xnear(e,200);if(t){e.f=Math.sign(t.x-e.x)||e.f;xhit(t,xdmg(e,15),e,e.f*140);f2({k:'slash',x:t.x,y:t.y-t.h*(.3+R()*.5),ang:R()*6.28,r:34,life:.12,w:7,c:'#fff'})}}}};
XD.acid={n:'Кислотный всплеск',cd:12,press(e){for(const o of xfoes(e,290)){xhit(o,xdmg(e,22),e,(Math.sign(o.x-e.x)||1)*160);o.sl=Math.max(o.sl||0,2.2)}
 f2({k:'ring',x:e.x,y:e.y-e.h/2,r0:10,r1:290,life:.5,c:'#7dff6a',w:5});for(let i=0;i<14;i++){const a=R()*6.28,v=150+R()*300;f2({k:'streak',x:e.x,y:e.y-e.h/2,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:500,life:.4,c:'#7dff6a',w:3})}xdone(e,12,'КИСЛОТНЫЙ ВСПЛЕСК','#7dff6a')}};
XD.thunder={n:'Гнев небес',cd:10,press(e){const L=xfoes(e,750).sort((a,b)=>Math.abs(a.x-e.x)-Math.abs(b.x-e.x)).slice(0,3);if(!L.length)return xdeny(e,'НЕТ ЦЕЛЕЙ');
 for(const o of L){f2({k:'streak',x:o.x,y:0,vx:0,vy:5200,g:0,life:.14,c:'#cfe8ff',w:8});f2({k:'flash',x:o.x,y:o.y-o.h/2,r:90,life:.2,c:'#cfe8ff'});xhit(o,xdmg(e,30),e,0,.35)}G.sh=Math.max(G.sh,9);xdone(e,10,'ГНЕВ НЕБЕС','#cfe8ff')}};
const _hit32=hit;
hit=function(o,d,s,...r){const h0=o?o.hp:0;_hit32(o,d,s,...r);if(s&&s.xls>0&&o&&o.hp<h0&&s.hp>0)s.hp=Math.min(s.mh,s.hp+(h0-o.hp)*.25)};

/* ---------- ввод в эволюции ---------- */
const XDN=[[0,'dawn','Клинок рассвета','рывок вперёд на 4 м с уроном по пути, неуязвимость на 0,3 с.'],
 [1,'quake','Сейсмический удар','волна по земле: урон, оглушение и подброс всех врагов рядом.'],
 [2,'bloodpact','Кровавый обмен','жертвуешь 20% HP: 6 с «Предел» и лечение 25% от урона.'],
 [3,'phase','Фазовый шаг','телепорт за спину ближайшему врагу и удар; 0,8 с неуязвимости.'],
 [4,'swarm','Рой двойников','призывает ещё двух клонов на 9 с.'],
 [5,'revive','Реанимация','мгновенно лечит союзников рядом на 30% HP (себя на 15%).'],
 [6,'bloodmoon','Кровавая луна','6 с кровоточащая зона: урон врагам рядом и лечение тебя.'],
 [7,'orbital','Орбитальный удар','метка на враге и через 1,2 с взрыв с неба по области.'],
 [8,'duel','Дуэль-прицел','вместо контр-стойки: полупрозрачный прицел на враге до 5 м и второй, летящий к нему. Нажми, когда они совпали — выстрел сквозь стены, перезарядка сбрасывается. Дальше 5 м выстрела нет.'],
 [9,'ram','Таран','рывок щитом вперёд: сбивает и оглушает врагов на пути.'],
 [10,'starfall','Падающая звезда','взлёт и удар вниз со взрывом по области.'],
 [11,'flurry','Шквал','1,2 с очереди быстрых ударов по ближайшему врагу.'],
 [12,'acid','Кислотный всплеск','волна кислоты: урон и замедление всех врагов рядом.'],
 [14,'thunder','Гнев небес','молнии с неба по трём ближайшим врагам.']];
for(const [ch,key,name,desc] of XDN){const D=EVO[ch];if(!D)continue;
 for(const th of['vit','dmg','util'])D.subs[th].push({id:'X'+key,tier:5,cost:10,n:'✦ '+name,up:'НОВАЯ СПОСОБНОСТЬ вместо обычной: '+desc,dn:'',m:{xd:key},grp:'xd'})}

/* ---------- тик и отрисовка ---------- */
let XB=[];
const _ut32=updTurrets;
updTurrets=function(dt){_ut32(dt);
 for(const o of ents)if(o.xlife!=null&&o.hp>0){o.xlife-=dt;if(o.xlife<=0){o.hp=0;o.dd=.6;o.souled=1}}
 if(XB.length){for(const b of XB)b.t+=dt;XB=XB.filter(b=>b.t<b.l)}};
const _nr32=nextRound;nextRound=function(){XB=[];_nr32()};
const _dk32=drawKiller;
drawKiller=function(){_dk32();cx.save();cx.lineCap='round';
 for(const b of XB){const a=1-b.t/b.l;cx.globalCompositeOperation='lighter';cx.globalAlpha=a;cx.strokeStyle=b.c;cx.lineWidth=12*a+2;cx.beginPath();cx.moveTo(b.x1,b.y1);cx.lineTo(b.x2,b.y2);cx.stroke();cx.strokeStyle='#fff';cx.lineWidth=4*a;cx.stroke()}
 cx.globalCompositeOperation='source-over';
 for(const e of ents){if(e.hp<=0)continue;
  if(e.dz&&e.dz.tg&&e.dz.tg.hp>0){const Z=e.dz,t=Z.tg,tx=t.x,ty=t.y-t.h/2,p=duelPos(Z),near=Math.hypot(p.x-tx,p.y-ty)<=DZ.tol+t.h*.12,col=near?'#7dff9a':'#9be8ff',rr=t.h*.62;
   cx.setLineDash([7,7]);cx.globalAlpha=.22;cx.strokeStyle='#9be8ff';cx.lineWidth=1.5;cx.beginPath();cx.arc(e.x,e.y-e.h/2,DUEL_R,0,7);cx.stroke();cx.setLineDash([]);
   cx.globalAlpha=.38;cx.strokeStyle=col;cx.lineWidth=3;cx.beginPath();cx.arc(tx,ty,rr,0,7);cx.stroke();cx.beginPath();cx.moveTo(tx-rr-9,ty);cx.lineTo(tx-rr*.4,ty);cx.moveTo(tx+rr*.4,ty);cx.lineTo(tx+rr+9,ty);cx.moveTo(tx,ty-rr-9);cx.lineTo(tx,ty-rr*.4);cx.moveTo(tx,ty+rr*.4);cx.lineTo(tx,ty+rr+9);cx.stroke();
   cx.globalAlpha=.95;cx.lineWidth=3;cx.strokeStyle=col;cx.beginPath();cx.arc(p.x,p.y,rr*.8,0,7);cx.stroke();cx.fillStyle=col;cx.beginPath();cx.arc(p.x,p.y,3,0,7);cx.fill();
   cx.globalAlpha=.3;cx.setLineDash([3,6]);cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(tx,ty);cx.stroke();cx.setLineDash([])}
  if(e.xo){const O=e.xo,k=O.t/1.2;cx.globalAlpha=.4+.4*Math.abs(Math.sin(G.t*14));cx.strokeStyle='#ffb35c';cx.lineWidth=3;cx.beginPath();cx.ellipse(O.x,O.y,150*(1-k*.4),30*(1-k*.4),0,0,7);cx.stroke();cx.beginPath();cx.moveTo(O.x,0);cx.lineTo(O.x,O.y);cx.globalAlpha=.25+.5*k;cx.stroke()}
  if(e.xbm>0){cx.globalAlpha=.18;cx.fillStyle='#b0182c';cx.beginPath();cx.ellipse(e.x,e.y-2,390,60,0,0,7);cx.fill()}
  if(e.kl&&e.kl.tg){cx.setLineDash([6,8]);cx.globalAlpha=.2;cx.strokeStyle='#ff6a8a';cx.lineWidth=1.5;cx.beginPath();cx.arc(e.x,e.y-e.h/2,KILL_R,0,7);cx.stroke();cx.setLineDash([])}}
 cx.restore()};
