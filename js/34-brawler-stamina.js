
/* ===================================================================
   v3.4 — Рукопашник: нерф + рывок; радужная пушка медленнее наводится;
   усталость от бега и прыжков (нельзя бесконечно убегать по платформам).
   =================================================================== */

/* ---------- Рукопашник ---------- */
CH[11].sp=1;
CH[11].d=CH[11].d.replace(' Бафф: скорость +15%, шанс крита +5%, регенерация начинается раньше (8 с) и даёт +2 HP за такт.',' Регенерация начинается раньше (8 с) и даёт +2 HP за такт.')
 +' Нерф 3.4: скорость ниже (×1,0), зато удар кулаками шире по площади. Способность — РЫВОК вперёд: враг на пути оглушается на 1 с (боссы замедляются), откат 9 с.';
const BRDASH={cd:9,stun:1,time:.26,speed:1000};
function brawlDash(e){
 e.kc=BRDASH.cd;e.kcMax=BRDASH.cd;
 e.dsT=.2;e.dvx=e.f*BRDASH.speed;e.brD=BRDASH.time;e.brHit=[];
 fx(e.x,e.y-e.h*.5,18,'#ffb05a',300);
 animeT('lines',e.x-e.f*30,e.y-e.h*.5,'#ffd9a8',{r:110,d:.3,n:16});
 TX.push({x:e.x,y:e.y-e.h-14,t:'РЫВОК!',l:.8,c:'#ffb05a',s:20})}
function brawlDashTick(e,dt){
 if(!(e.brD>0))return;e.brD-=dt;
 for(const o of ents){
  if(o.hp<=0||o.tm==e.tm||o.cl||e.brHit.includes(o))continue;
  if(Math.abs(o.x-e.x-e.f*14)<46+o.w/2&&o.y>e.y-100&&o.y-o.h<e.y+8){
   e.brHit.push(o);
   if(o.B)o.tslow=Math.max(o.tslow||0,.9);else{o.stun=Math.max(o.stun||0,BRDASH.stun);o.vx*=.2}
   fx(o.x,o.y-o.h*.5,12,'#ffd9a8',240);animeT('ring',o.x,o.y-o.h*.5,'#ffd9a8',{r:60,d:.3});
   TX.push({x:o.x,y:o.y-o.h-14,t:'ОГЛУШЕН',l:.8,c:'#ffd9a8'});G.sh=Math.max(G.sh,4)}}
 if(e.brD<=0){e.dsT=Math.min(e.dsT,0);e.brHit=null}}
/* бот-Рукопашник использует рывок, когда враг в пределах рывка */
const _bm34=botMain;
botMain=function(e,dt){_bm34(e,dt);
 if(e.ch==11&&e.kc<=0&&e.in&&!e.brD){const t=e.tg&&e.tg.hp>0?e.tg:null;
  if(t){const dx=t.x-e.x,ad=Math.abs(dx);if(ad>110&&ad<300&&Math.abs(t.y-e.y)<80&&Math.sign(dx)==e.f)e.in.m=1}}};

/* ---------- Усталость: бег и прыжки ---------- */
const STM={jump:14,run:4,regMove:2,regStand:14,tiredT:2.2,tiredSp:.6,after:35};
const stmOn=e=>RX.stam!==0&&!G.demo&&G.mode!='train'&&e.hp>0&&!e.B&&!e.z&&!e.cl&&!e.nmin&&!e.mini&&!(e.bat>0);
const _upd34=upd;
upd=function(e,dt){
 if(!stmOn(e)){if(e.tir>0)e.tir=0;return _upd34(e,dt)}
 if(e.stm==null)e.stm=100;
 const I0=e.in||{},tired=e.tir>0,sj=!!I0.j,v0=e.vy,spm0=e.spm;
 if(tired){if(e.in)e.in.j=0;e.spm=(spm0||1)*STM.tiredSp}
 _upd34(e,dt);
 e.spm=spm0;
 if(tired){e.tir-=dt;if(e.tir<=0){e.tir=0;e.stm=STM.after}}
 else{
  const mv=!!(I0.l||I0.r);
  if(sj&&e.vy<v0-450&&e.vy<-500)e.stm-=STM.jump;
  e.stm+=(mv?(e.og?-STM.run:-STM.run*.5)+STM.regMove:STM.regStand)*dt;
  e.stm=Math.min(100,e.stm);
  if(e.stm<=0){e.stm=0;e.tir=STM.tiredT;fx(e.x,e.y-e.h*.5,10,'#ffe27a',140);TX.push({x:e.x,y:e.y-e.h-16,t:'УСТАЛ!',l:1,c:'#ffe27a',s:20})}}
 if(e.brD>0)brawlDashTick(e,dt)};
/* шкала усталости под ногами (видна, когда силы расходуются) */
const _dk34=drawKiller;
drawKiller=function(){_dk34();
 for(const e of ents){if(e.stm==null||!stmOn(e))continue;const t=e.tir>0;if(!t&&e.stm>=88)continue;
  const w=30,x=e.x-w/2,y=e.y+5,q=t?1-e.tir/STM.tiredT:e.stm/100;
  cx.save();cx.globalAlpha=.85;cx.fillStyle='#0a0c15';cx.fillRect(x-1,y-1,w+2,5);
  cx.fillStyle=t?'#ff5a5a':e.stm<35?'#ffb45a':'#ffe27a';cx.fillRect(x,y,w*Math.max(0,Math.min(1,q)),3);cx.restore()}};
/* переключатель в настройках раунда */
const _rs34=rs;
rs=function(){_rs34();try{const rx=document.getElementById('rx');if(!rx)return;
 const B=(l,v)=>`<button class="ch s ${(RX.stam!==0?1:0)===v?'on':''}" onclick="RX.stam=${v};rxSave();rs()">${l}</button>`;
 rx.insertAdjacentHTML('beforeend',`<div style="margin:6px 0"><b>Усталость (бег и прыжки)</b><div class="row">${B('включена',1)}${B('выключена',0)}</div><small>Бег и прыжки тратят силы; когда они кончаются — «УСТАЛ»: 2 с без прыжков и медленнее. Силы быстро возвращаются, если стоять.</small></div>`)}catch(e){}};
