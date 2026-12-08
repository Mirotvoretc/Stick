/* ===================================================================
   v3.0 — БАРД, БАЛАНС КЛАССОВ, СТАТИСТИКА БОЯ
   Бард (ритм-способность), баффы Двойника/Призрака/Берсерка/Рукопашника/
   Акробата/Штурмовика/Медика, нерфы Вампира/Шамана/Инженера,
   общая функция модификаторов урона (newHitMods), сбор статистики матча.
   =================================================================== */

/* ---------- БАРД ---------- */
CH.push({n:'Бард',hp:280,sp:1.02,dm:1,bard:1,d:'280 HP. Способность (14 с) запускает ритм: над бардом бегут 4 ноты — нажимай способность, когда нота в круге. Каждая пойманная нота даёт СОЮЗНИКАМ и барду бафф на ~9 с: красная — урон +10%, синяя — скорость +8%, зелёная — урон по вам −8% и лечение, золотая — оружие стреляет на 10% быстрее. Идеальное попадание сильнее, все 4 ноты — «Финальный аккорд»: лечение 12% HP союзникам и баффы дольше.'});
const BARD_CH=CH.length-1;
const BARD_NOTES=[
 {k:'dm',c:'#ff6a7a',g:'♪',n:'УРОН',v:.10},
 {k:'sp',c:'#6ac8ff',g:'♫',n:'СКОРОСТЬ',v:.08},
 {k:'def',c:'#7ee08a',g:'♬',n:'ЗАЩИТА',v:.08},
 {k:'cd',c:'#ffd166',g:'♩',n:'ТЕМП',v:.10}];
const BARD_AT=[.95,1.6,2.25,2.9],BARD_LEN=3.35,BARD_SPD=250,BARD_ZX=-90;
function bardAllies(e){return ents.filter(o=>o.hp>0&&o.tm==e.tm&&!o.cl&&!o.B&&!o.z&&Math.hypot(o.x-e.x,o.y-e.y)<1300)}
function bardApply(e,i,perfect){const v=e.ev||{},nt=BARD_NOTES[i],pw=(v.bdPow||1)*(perfect?1.4:1),dur=9*(v.bdDur||1);
 for(const o of bardAllies(e)){const b=o.bf&&o.bf.t>0?o.bf:(o.bf={dm:0,sp:0,def:0,cd:0,reg:0,t:0});b.t=Math.max(b.t,dur);b.src=e;
  if(nt.k=='def'){b.def=Math.max(b.def,nt.v*pw);b.reg=Math.max(b.reg,2*pw)}else b[nt.k]=Math.max(b[nt.k],nt.v*pw);
  if(R()<.6)PT.push({x:o.x+(R()-.5)*20,y:o.y-o.h-6,vx:(R()-.5)*30,vy:-70,g:-10,l:.7,c:nt.c,r:3})}
 animeT('ring',e.x,e.y-e.h*.5,nt.c,{r:perfect?190:120,d:.4});
 TX.push({x:e.x,y:e.y-e.h-18-(i%2)*14,t:(perfect?'ИДЕАЛЬНО! ':'')+nt.g+' '+nt.n,l:.9,c:nt.c,s:perfect?22:18})}
function bardStart(e){e.bd={t:0,hits:0,perf:0,res:[0,0,0,0],jud:[null,null,null,null]};e.kc=0;e.kcMax=1;
 animeT('ring',e.x,e.y-e.h*.5,'#ffd166',{r:70,d:.35});TX.push({x:e.x,y:e.y-e.h-18,t:'♪ РИТМ!',l:.8,c:'#ffd166',s:20});
 if(typeof coopTrigger=='function')coopTrigger(e);if(typeof odTrigger=='function')odTrigger(e)}
function bardJudge(e,i){const B=e.bd,del=Math.abs(BARD_AT[i]-B.t),perfect=del<.09;B.res[i]=1;B.jud[i]=perfect?2:1;B.hits++;if(perfect)B.perf++;bardApply(e,i,perfect)}
function bardPress(e){const B=e.bd;
 if(!B){if(e.kc>0||(e.bdLock||0)>0)return;if(e.pi!=null||ents.some(o=>o.hp>0&&o.tm!=e.tm))bardStart(e);return}
 if(e.pi==null)return;
 let bi=-1,bd=.24;for(let i=0;i<4;i++){if(B.res[i])continue;const d=Math.abs(BARD_AT[i]-B.t);if(d<bd){bd=d;bi=i}}
 if(bi<0){TX.push({x:e.x,y:e.y-e.h-14,t:'мимо',l:.4,c:'#9aa4b8'});return}
 bardJudge(e,bi)}
function bardTick(e,dt){e.bdLock=Math.max(0,(e.bdLock||0)-dt);const B=e.bd;
 if(!B){if(e.pi==null&&e.kc<=0&&e.in&&e.in.m)bardPress(e);return}
 B.t+=dt;
 for(let i=0;i<4;i++){if(B.res[i])continue;
  if(e.pi==null&&B.t>=BARD_AT[i]){if(R()<.68)bardJudge(e,i);else B.res[i]=-1}
  else if(B.t>BARD_AT[i]+.24){B.res[i]=-1;B.jud[i]=0}}
 if(B.t>=BARD_LEN){const h=B.hits,v=e.ev||{};e.bd=null;e.bdLock=.25;
  if(h>=4){for(const o of bardAllies(e)){const hh=Math.round(o.mh*.12);o.hp=Math.min(o.mh,o.hp+hh);if(o.bf)o.bf.t+=4*(v.bdDur||1);TX.push({x:o.x,y:o.y-o.h-26,t:'+'+hh,l:.9,c:'#7ee08a'});fx(o.x,o.y-o.h*.5,10,'#ffd166',200)}
   animeT('star',e.x,e.y-e.h*.5,'#ffe08a',{r:90,d:.6});animeT('lines',e.x,e.y-e.h*.5,'#ffd166',{r:160,d:.6,n:30});cutIn('ФИНАЛЬНЫЙ АККОРД','БАРД · 4 / 4','#ffd166');G.sh=Math.max(G.sh,6);e.kc=11;e.kcMax=11}
  else if(h>0){e.kc=14;e.kcMax=14}else{e.kc=6;e.kcMax=6;TX.push({x:e.x,y:e.y-e.h-18,t:'ФАЛЬШЬ!',l:.9,c:'#ff7a7a',s:20})}}}
/* дорожка ритма — в экранных координатах (как шкала Киллера) */
function drawBardTrack(){for(const e of ents){if(!e.bd||e.hp<=0||e.pi==null)continue;const B=e.bd,w=300,h=44,bx=(e.x-CAM.x)*CAM.z,by=Math.max(120,(e.y-e.h-CAM.y)*CAM.z-70);
  cx.save();cx.translate(Math.round(cl(bx,w/2+16,VW-w/2-16)),Math.round(by));
  rr(-w/2-6,-h/2-6,w+12,h+12,'#0a0c15f2',cx,12);cx.save();cx.beginPath();cx.rect(-w/2,-h/2,w,h);cx.clip();cx.fillStyle='#232842';cx.fillRect(-w/2,-h/2,w,h);
  cx.strokeStyle='#ffffff14';cx.lineWidth=1;for(let i=-4;i<5;i++){cx.beginPath();cx.moveTo(i*34,-h/2);cx.lineTo(i*34,h/2);cx.stroke()}
  cx.strokeStyle='#ffd166';cx.lineWidth=3;cx.beginPath();cx.arc(BARD_ZX,0,17,0,7);cx.stroke();cx.fillStyle='#ffd16622';cx.beginPath();cx.arc(BARD_ZX,0,17,0,7);cx.fill();
  for(let i=0;i<4;i++){const nt=BARD_NOTES[i],x=BARD_ZX+(BARD_AT[i]-B.t)*BARD_SPD;if(x>w/2+14||x<-w/2-14)continue;const done=B.res[i];
   cx.globalAlpha=done==-1?.25:1;if(done==1){cx.globalAlpha=Math.max(0,1-(B.t-BARD_AT[i])*3)}
   cx.fillStyle=nt.c;cx.beginPath();cx.arc(x,0,12,0,7);cx.fill();cx.lineWidth=2.5;cx.strokeStyle='#0b0d17';cx.stroke();cx.fillStyle='#0b0d17';cx.font='bold 16px system-ui,sans-serif';cx.textAlign='center';cx.fillText(nt.g,x,5.5);cx.globalAlpha=1}
  cx.restore();
  for(let i=0;i<4;i++){const nt=BARD_NOTES[i],j=B.jud[i];cx.fillStyle=j==2?nt.c:j==1?nt.c+'aa':j===0?'#ff4d5e55':'#ffffff22';cx.beginPath();cx.arc(-30+i*20,h/2+14,6,0,7);cx.fill();cx.strokeStyle='#0b0d17';cx.lineWidth=2;cx.stroke()}
  cx.restore()}}
/* значки баффов над союзниками */
function drawBardBuffs(){for(const o of ents){const b=o.bf;if(!b||!(b.t>0)||o.hp<=0)continue;const act=BARD_NOTES.filter(n=>b[n.k]>0);if(!act.length)continue;const T=G.t*2.2;
  act.forEach((n,i)=>{const a=T+i*6.283/act.length;cx.fillStyle=n.c;cx.globalAlpha=.9;cx.beginPath();cx.arc(o.x+Math.cos(a)*20,o.y-o.h-14+Math.sin(a)*5,3.2,0,7);cx.fill()});cx.globalAlpha=1}}

/* ---------- множители (читаются в upd/fire) ---------- */
function spBuff(e){let m=1;const b=e.bf;if(b&&b.t>0)m*=1+b.sp;if(e.gsp>0)m*=1.2;if(e.cp)m*=e.cp.sp;if(e.od>0)m*=1.25;if(e.wet)m*=.62;return m}
function cdBuff(e){let m=1;const b=e.bf;if(b&&b.t>0)m*=1+b.cd;if(e.cp)m*=e.cp.cdm;if(e.od>0)m*=1.3;return m}
function kcBuff(e){let m=1;if(e.cp)m*=e.cp.kcm;return m}

/* ---------- Рукопашник: крит-комбо ---------- */
function brawlCrit(e){const q=1-cl(e.hp/e.mh,0,1);return Math.min(.95,.35+q*.25+((e.ev&&e.ev.crit)||0)+(e.bcs||0)*.02)}
function brawlRoll(e){if(!(CH[e.ch].brawler&&e.wp=='fist'))return false;const c=R()<brawlCrit(e);
 if(c){e.bcs=(e.bcs||0)+1;e.bcm=e.bcs>=2?1+.2*(e.bcs-1):1;if(e.bcs>=2)TX.push({x:e.x,y:e.y-e.h-44,t:'КОМБО ×'+e.bcs+' · урон ×'+e.bcm.toFixed(1),l:.9,c:'#ffb45e',s:18})}
 else{e.bcs=0;e.bcm=1}
 return c}

/* ---------- Инженер: точка установки только на твёрдой опоре ---------- */
function solidAt(x,y){if(y>=GY-2)return true;for(const p of M.pl)if(x>p[0]+4&&x<p[0]+p[2]-4&&Math.abs(p[1]-y)<5)return true;if(typeof DY!='undefined')for(const p of DY.pl)if(p.solid&&x>p.x+4&&x<p.x+p.w-4&&Math.abs(p.y-y)<6)return true;return false}
function turretSpot(e){if(e.B||(!e.og&&e.y<GY-2))return null;for(const dx of[e.f*48,e.f*24,0,-e.f*24]){const x=cl(e.x+dx,28,W-28);if(solidAt(x,e.y))return{x,y:e.y}}return null}

/* ---------- Шаман: тотемы ---------- */
function totemShield(t){let n=0;for(const o of ents)if(o.hp>0&&o.tm==t.tm&&!o.cl&&Math.hypot(o.x-t.x,o.y-o.h*.5-(t.y-28))<t.rad)n++;return Math.max(.4,1-.17*n)}

/* ---------- Модификаторы урона ---------- */
function newHitMods(o,d,s,credit){
 if(o.acd>0&&CH[o.ch]&&CH[o.ch].acrobat&&!o.B&&d>0&&R()<.4){TX.push({x:o.x,y:o.y-o.h-18,t:'УКЛОНЕНИЕ',l:.8,c:'#a9efff'});fx(o.x,o.y-o.h/2,10,'#a9efff',200);return -1}
 if(o.ev&&o.ev.rid=='afterimage'&&o.pi!=null&&!o.B&&d>0&&R()<.2){const nx=cl(o.x+(R()<.5?-1:1)*210,30,W-30);animeT('ring',o.x,o.y-o.h*.5,'#c9b8ff',{r:60,d:.3});o.x=nx;fx(nx,o.y-o.h/2,12,'#c9b8ff',240);TX.push({x:nx,y:o.y-o.h-18,t:'ПОСЛЕОБРАЗ',l:.8,c:'#d9ccff'});return -1}
 let m=1;
 if(credit&&credit!==o&&credit.hp>0){
  const b=credit.bf;if(b&&b.t>0)m*=1+b.dm;
  if(credit.cl||credit.ch==4){const par=credit.cl?credit.own:ents.find(c=>c.cl&&c.own===credit&&c.hp>0);if(par&&par.hp>0&&(credit.x-o.x)*(par.x-o.x)<0&&Math.abs(credit.x-par.x)>60){m*=1.2;if(R()<.2)TX.push({x:o.x,y:o.y-o.h-26,t:'ФЛАНГ +20%',l:.6,c:'#8ee7ff'})}}
  if(CH[credit.ch]&&CH[credit.ch].acrobat&&!credit.og)m*=1.1;
  if(credit.aspT>0)m*=1.15;
  if(credit.cp)m*=credit.cp.dm;
  if(credit.od>0)m*=1.35;
  if(credit.leg2)m*=credit.leg2}
 if(o.bf&&o.bf.t>0&&o.bf.def>0)m*=1-o.bf.def;
 if(o.cp)m*=o.cp.def;
 if(m===1)return d;return d>0?Math.max(1,Math.round(d*m)):d}

/* ---------- статистика матча ---------- */
function STAT(i){const g=G.stats||(G.stats={});return g[i]||(g[i]={pi:i,dealt:0,taken:0,heal:0,kills:0,zk:0,pk:0,deaths:0,shots:0,abil:0,alive:0,maxHit:0,boss:0,wd:{},ch:S.p[i]?S.p[i].ch:0,c:S.p[i]?S.p[i].c:0})}
const _hit0=hit;
hit=function(o,d,s,kx,fz,np,aid){const hp0=o.hp;_hit0.apply(this,arguments);if(G.demo)return;const dealt=Math.max(0,Math.min(hp0,hp0-o.hp));if(dealt<=0)return;const cr=credOf(s);
 if(cr&&cr!==o&&cr.pi!=null&&!o.cl&&cr.tm!=o.tm){const st=STAT(cr.pi);st.dealt+=dealt;if(o.B)st.boss+=dealt;st.maxHit=Math.max(st.maxHit,Math.round(dealt));
  const key=s&&s.isTur?(s.totem?'totem':'turret'):(cr.wp&&WP[cr.wp]?cr.wp:'fist');st.wd[key]=(st.wd[key]||0)+dealt;
  if(cr.cp&&cr.cp.ls&&cr.hp>0)cr.hp=Math.min(cr.mh,cr.hp+dealt*cr.cp.ls);
  if(cr.cpLink&&cr.cpLink.t>0&&cr.cpLink.p&&cr.cpLink.p.hp>0)cr.cpLink.p.hp=Math.min(cr.cpLink.p.mh,cr.cpLink.p.hp+dealt*.4);
  if(cr.ev&&cr.ev.rid=='chain'&&!cr._ch&&!o.B){cr.chn=(cr.chn||0)+1;if(cr.chn%5==0&&o.hp>0){cr._ch=1;try{chainBolt(cr,o,24,null,{n:3,min:3,range:210,c:'#d9b8ff'})}finally{cr._ch=0}}}}};
const _die0=die;
die=function(o){
 if(o.ev&&o.ev.leg=='phoenix'&&o.pi!=null&&!o.cl&&!o.phxUsed){o.phxUsed=1;o.hp=Math.ceil(o.mh*.6);o.dd=0;o.invuln=2;o.bn=0;o.br=0;o.bl=0;fx(o.x,o.y-o.h*.5,40,'#ffb347',460);animeT('ring',o.x,o.y-o.h*.5,'#ff9a4a',{r:220,d:.6});animeT('lines',o.x,o.y-o.h*.5,'#ffd166',{r:200,d:.6,n:34});blastArea(o.x,o.y-o.h*.5,230,60,o,o.tm,null,520);cutIn('ВОЗРОЖДЕНИЕ',(CH[o.ch].n||'').toUpperCase(),'#ffb347');TX.push({x:o.x,y:o.y-o.h-26,t:'ФЕНИКС · 60%',l:1.4,c:'#ffb347',s:22});G.sh=Math.max(G.sh,12);return}
 if(o.cl&&!o.cxp&&o.hp<=0){o.cxp=1;if(o.own&&o.own.hp>0){blastArea(o.x,o.y-o.h*.5,120,34,o.own,o.tm,null,420);fx(o.x,o.y-o.h/2,26,'#8ee7ff',380);RG.push({x:o.x,y:o.y-o.h/2,l:.35});TX.push({x:o.x,y:o.y-o.h-14,t:'ВЗРЫВ КЛОНА',l:.7,c:'#8ee7ff'})}}
 else if(!o.cl&&o.ch==4&&o.pi!=null){const c=ents.find(e=>e.cl&&e.own===o&&e.hp>0);if(c){blastArea(c.x,c.y-c.h*.5,120,34,o,o.tm,null,420);fx(c.x,c.y-c.h/2,26,'#8ee7ff',380);RG.push({x:c.x,y:c.y-c.h/2,l:.35})}}
 const was=o.hp;_die0(o);
 if(G.demo||o.hp>0||o.cl||o.kst)return;o.kst=1;const src=o.lastHitSource;
 if(src&&src.pi!=null&&src!==o&&src.tm!=o.tm){const st=STAT(src.pi);st.kills++;if(o.z)st.zk++;else if(!o.B)st.pk++}
 if(o.pi!=null){const st=STAT(o.pi);st.deaths++}}
const _aa0=animeAbility;
animeAbility=function(e){_aa0(e);if(e.pi!=null&&!G.demo)STAT(e.pi).abil++;if(typeof coopTrigger=='function')coopTrigger(e);if(typeof odTrigger=='function')odTrigger(e)};
const _kp0=killerPress;
killerPress=function(e){const had=e.kl;_kp0(e);if(!had&&e.kl){if(e.pi!=null&&!G.demo)STAT(e.pi).abil++;if(typeof coopTrigger=='function')coopTrigger(e);if(typeof odTrigger=='function')odTrigger(e)}};
const _fire0=fire;
fire=function(e){if(e.pi!=null&&!G.demo)STAT(e.pi).shots++;return _fire0(e)};
const _sm0=startMatch;
startMatch=function(demo){_sm0(demo);if(!demo){G.stats={};G.evo0=EVOS.kills.slice();try{G.mast0=JSON.parse(JSON.stringify(MAST))}catch(x){G.mast0={}}}};
