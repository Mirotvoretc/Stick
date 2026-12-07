/* ===================================================================
   v2.7 — КЛАСС «КИЛЛЕР» (хардкор)
   250 HP, урон ×1.1. Способность — удар по метке с тайминг-шкалой.
   =================================================================== */
CH.push({n:'Киллер',hp:250,sp:1.04,dm:1.1,killer:1,d:'ХАРДКОР: 250 HP, урон ×1.1. Способность — удар по метке: над ближайшим врагом появляется шкала с бегунком, нажми способность ещё раз, когда он в зелёной зоне. Зелёная зона стартует с 70% шкалы и сужается на 15% после каждого попадания (к 5-му она ~10%, минимум 2%). Попадание: 5 урона, каждое попадание подряд умножает урон ×1,67; перезарядка сбрасывается сразу. Промах: оглушение на 1 с и перезарядка 15 с.'});
const KB={w:112,h:12,base:.085};
const KZONE=[.70,.55,.40,.25,.10,.06,.04,.03];
function killerZone(e){const st=e.kStreak||0;let z=(KZONE[Math.min(st,KZONE.length-1)]??.03);if(st>=KZONE.length)z=.02;z*=((e.ev&&e.ev.kz)||1);return Math.max(.02,Math.min(.95,z))}
function killerDmg(e,st){return Math.round(5*Math.pow(1.67,Math.min(14,st))*(CH[e.ch].dm||1)*(e.dm||1)*((e.ev&&e.ev.kd)||1))}
function killerTarget(e){let t=null,bd=900;for(const o of ents){if(o.hp<=0||o.tm==e.tm||o.bat>0||o.cl)continue;const d=Math.hypot(o.x-e.x,o.y-e.y);if(d<bd){bd=d;t=o}}return t}
function killerPress(e){const K=e.kl;
 if(!K){if(e.kc>0||(e.klLock||0)>0)return;const t=killerTarget(e);
  if(!t){e.kc=1;e.kcMax=1;TX.push({x:e.x,y:e.y-e.h-14,t:'НЕТ ЦЕЛИ',l:.7,c:'#9aa4b8'});return}
  e.kl={tg:t,ph:R()*6.28,t:0,pos:.5,seed:R()*6};animeT('ring',t.x,t.y-t.h*.5,'#ff3b6b',{r:60,d:.4});animeT('lines',t.x,t.y-t.h*.5,'#ff7a9a',{r:50,d:.35,n:16});TX.push({x:t.x,y:t.y-t.h-48,t:'МЕТКА!',l:.7,c:'#ff6a8a',s:20});return}
 if(K.t<.1)return;
 const ok=Math.abs(K.pos-.5)<=killerZone(e)/2;killerResolve(e,ok)}
function killerResolve(e,ok,silent){const K=e.kl;if(!K)return;const t=K.tg;e.kl=null;
 if(ok){const st=e.kStreak||0,dmg=killerDmg(e,st);e.kStreak=st+1;
  if(t&&t.hp>0){hit(t,dmg,e,(Math.sign(t.x-e.x)||1)*320,0,1,slimeNextAttackId())}
  const x=t?t.x:e.x,y=t?t.y-t.h*.5:e.y-30;
  animeT('slash',x,y,'#ff3b6b',{a:-.7,r:110,d:.4});animeT('slash',x,y,'#ffffff',{a:.7,r:100,d:.34});animeT('lines',x,y,'#ffd0dc',{r:110,d:.45,n:28});animeT('star',x,y,'#fff',{r:50,d:.3});
  G.sh=Math.max(G.sh,6+Math.min(10,st*2));G.hs=.07;e.kc=0;e.kcMax=1;e.klLock=.3;
  TX.push({x:e.x,y:e.y-e.h-18,t:'ТОЧНО! ×'+(st+1)+' · '+dmg,l:1,c:'#7dff9a',s:24});
  if(st+1>=4)TX.push({x:e.x,y:e.y-e.h-46,t:'ЗОНА '+Math.round(killerZone(e)*100)+'%',l:1.2,c:'#ffd166',s:18});
  if(st+1>=3)cutIn('СЕРИЯ ×'+(st+1),'КИЛЛЕР',st+1>=5?'#ff3b6b':'#ffb45e')}
 else{e.kStreak=0;e.stun=1*((e.ev&&e.ev.ks)||1);e.kc=15;e.kcMax=15;e.klLock=.3;
  animeT('ring',e.x,e.y-e.h,'#9aa4b8',{r:50,d:.4});TX.push({x:e.x,y:e.y-e.h-18,t:silent?'ТАЙМАУТ!':'ПРОМАХ!',l:1.1,c:'#ff7a7a',s:24});fx(e.x,e.y-e.h,10,'#ffd166',200)}}
function killerTick(e,dt){if(!e.kInit){e.kInit=1;e.kc=0}e.klLock=Math.max(0,(e.klLock||0)-dt);const K=e.kl;if(!K)return;
 if(!K.tg||K.tg.hp<=0){e.kl=null;e.kc=1;e.kcMax=1;return}
 K.t+=dt;const w=Math.max(1.15,2.82*Math.min(1,.55+K.t*.75)*(1+.78*Math.sin(K.t*1.55+K.seed))*((e.ev&&e.ev.kt)||1));K.ph+=dt*w;K.pos=.5+.5*Math.sin(K.ph);
 if(K.t>6)killerResolve(e,false,true)}
function drawKiller(){
 for(const e of ents){
  if(e.kl&&e.hp>0){const t=e.kl.tg;if(t&&t.hp>0){cx.save();cx.globalAlpha=.9;cx.strokeStyle='#ff3b6b';cx.lineWidth=2;cx.beginPath();cx.arc(t.x,t.y-t.h*.5,t.h*.62,0,7);cx.stroke();cx.setLineDash([5,6]);cx.beginPath();cx.moveTo(t.x-t.h*.9,t.y-t.h*.5);cx.lineTo(t.x+t.h*.9,t.y-t.h*.5);cx.moveTo(t.x,t.y-t.h*1.4);cx.lineTo(t.x,t.y-t.h*.1);cx.stroke();cx.restore()}}
  if(e.stun>0&&e.hp>0){const T=G.t*6;cx.save();cx.fillStyle='#ffe066';for(let i=0;i<3;i++){const a=T+i*2.09;cx.save();cx.translate(e.x+Math.cos(a)*18,e.y-e.h-8+Math.sin(a)*5);cx.rotate(a);cx.beginPath();for(let j=0;j<10;j++){const q=j%2?2:5;cx.lineTo(Math.cos(j*.628)*q,Math.sin(j*.628)*q)}cx.closePath();cx.fill();cx.restore()}cx.restore()}}}
/* шкала — в экранных координатах поверх всего: не трясётся и ничем не перекрывается */
function drawKillerBar(){for(const e of ents){if(!e.kl||e.hp<=0)continue;const K=e.kl,t=K.tg;if(!t||t.hp<=0)continue;
  const w=170,h=18,z=killerZone(e),bx=(t.x-CAM.x)*CAM.z,by=Math.max(150,(t.y-t.h-CAM.y)*CAM.z-40);
  cx.save();cx.translate(Math.round(clamp2(bx,w/2+20,VW-w/2-20)),Math.round(by));
  rr(-w/2-5,-h/2-5,w+10,h+10,'#05060cf5',cx,7);cx.fillStyle='#2a2f44';cx.fillRect(-w/2,-h/2,w,h);
  cx.fillStyle='#3dff7a';cx.fillRect(-z*w/2,-h/2,z*w,h);cx.fillStyle='#b8ffd0';cx.fillRect(-1,-h/2,2,h);
  const sx=(K.pos-.5)*w;cx.fillStyle='#fff';cx.beginPath();cx.moveTo(sx,-h/2-8);cx.lineTo(sx+6,-h/2-1);cx.lineTo(sx-6,-h/2-1);cx.closePath();cx.fill();cx.fillRect(sx-1.5,-h/2-1,3,h+2);
  cx.font='bold 14px system-ui,sans-serif';cx.textAlign='center';cx.lineWidth=4;cx.strokeStyle='#000';const tx='×'+((e.kStreak||0)+1)+' · '+killerDmg(e,e.kStreak||0)+' · зона '+Math.round(z*100)+'%';cx.strokeText(tx,0,-h/2-14);cx.fillStyle='#ffd0dc';cx.fillText(tx,0,-h/2-14);cx.restore()}}
const clamp2=(v,a,b)=>Math.max(a,Math.min(b,v));
