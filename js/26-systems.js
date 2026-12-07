/* ===================================================================
   v3.0 — ОРУЖИЕ, БОСС, ПЕРЕХВАТ, КООП-УЗЛЫ, ЛЕГЕНДАРНЫЕ ЭФФЕКТЫ
   =================================================================== */

/* ---------- новое оружие: двойные пистолеты, сирена ---------- */
Object.assign(WP,{
 dual:{n:'Двойные пистолеты',c:'#c7d2ff',cd:.15,am:44,dm:6,v:940,t:'b',d:'44 патрона: два ствола стреляют одновременно вперёд и назад, быстро, но слабо'},
 siren:{n:'Сирена',c:'#ff9a5e',cd:1.2,am:4,dm:0,t:'sir',d:'4 крика: оглушают всех врагов рядом на 0,7 с (боссы лишь замедляются), но зомби по всей карте бегут на звук'}});
const _fire1=fire;
fire=function(e){
 if(e.wp=='dual'){const w=WP.dual;e.cd=w.cd*((e.ev&&e.ev.cdm)||1)*(typeof mastCd=='function'?mastCd(e):1);
  const aid=typeof slimeNewAttack=='function'?slimeNewAttack(e,'dual'):null;e.attackId=aid;if(e.pi!=null&&!G.demo)STAT(e.pi).shots++;
  const base=CH[e.ch].slime?((e.copyWeaponPower||.7)+(e.slimeBonus||0)):(e.rg?1.5:CH[e.ch].dm||1),dm=w.dm*base*(e.dm||1)*(e.focusT>0?1.15:1);
  for(const dir of[1,-1]){const sx=e.x+e.f*dir*22*e.sz,sy=e.y-40*e.sz;
   pr({x:sx,y:sy+(dir<0?3:0),vx:e.f*dir*w.v+e.vx*.2,vy:(R()-.5)*50,g:0,tm:e.tm,t:'b',life:.9,dm,src:e,aid,c:w.c,fz:0});}
  e.vx-=e.f*14;fx(e.x+e.f*30,e.y-40*e.sz,3,'#ffe9a8',160);fx(e.x-e.f*30,e.y-40*e.sz,3,'#ffe9a8',160);use(e);return}
 if(e.wp=='siren'){const w=WP.siren;e.cd=w.cd;if(e.pi!=null&&!G.demo)STAT(e.pi).shots++;
  const R2=380;animeT('ring',e.x,e.y-e.h*.5,'#ff9a5e',{r:R2,d:.5});animeT('ring',e.x,e.y-e.h*.5,'#ffe1b0',{r:R2*.7,d:.4});animeT('lines',e.x,e.y-e.h*.5,'#ffb06a',{r:R2*.6,d:.4,n:26});
  TX.push({x:e.x,y:e.y-e.h-20,t:'СИРЕНА!',l:.9,c:'#ffb06a',s:22});G.sh=Math.max(G.sh,7);
  for(const o of ents){if(o.hp<=0||o.tm==e.tm||o.bat>0)continue;const d=Math.hypot(o.x-e.x,o.y-o.h*.5-(e.y-e.h*.5));
   if(d<R2){if(o.B){o.tslow=Math.max(o.tslow||0,.9)}else{o.stun=Math.max(o.stun||0,.7);o.vx*=.2}TX.push({x:o.x,y:o.y-o.h-14,t:'ОГЛУШЕН',l:.6,c:'#ffd9a8'})}
   if(o.z){o.lureSrc=e;o.lureT=5}}
  use(e);return}
 return _fire1(e)};
const _zTgt0=zTgt;
zTgt=function(e){if(e.lureT>0&&e.lureSrc&&e.lureSrc.hp>0)return e.lureSrc;return _zTgt0(e)};
Object.assign(DROP_WEIGHTS,{dual:7,siren:4});
const _gunB0=gunB;
gunB=function(w,e){
 if(w=='dual'){const dark='#252b3b';for(const dx of[0,-6]){cx.save();cx.translate(dx,dx?4:0);rr(-7,-4,10,7,'#805638',cx,2);rr(-2,-6,19,8,'#aab2c5',cx,2);rr(13,-5,11,4,'#737d95',cx,1);rr(0,1,5,8,dark,cx,1);cx.restore()}return}
 if(w=='siren'){rr(-8,-6,14,12,'#8a3b2a',cx,3);cx.fillStyle='#ff9a5e';cx.beginPath();cx.moveTo(4,-4);cx.lineTo(24,-12);cx.lineTo(24,12);cx.lineTo(4,4);cx.closePath();cx.fill();cx.strokeStyle='#252b3b';cx.lineWidth=1.6;cx.stroke();cx.strokeStyle='#ffe1b0';cx.lineWidth=1.4;cx.beginPath();cx.arc(26,0,6,-1,1);cx.stroke();cx.beginPath();cx.arc(26,0,11,-1,1);cx.stroke();return}
 return _gunB0(w,e)};

/* ---------- медик/берсерк/и т.д.: тики ---------- */
function updNew(dt){
 if(!G)return;
 coopCompute();
 for(const e of ents){
  if(e.bf&&e.bf.t>0){e.bf.t-=dt;if(e.bf.reg>0&&e.hp>0)e.hp=Math.min(e.mh,e.hp+e.bf.reg*dt);if(e.bf.t<=0){e.bf.dm=e.bf.sp=e.bf.def=e.bf.cd=e.bf.reg=0}}
  if(e.gsp>0){e.gsp-=dt}
  if(e.acd>0)e.acd-=dt;if(e.od>0)e.od-=dt;if(e.aspT>0)e.aspT-=dt;if(e.lureT>0)e.lureT-=dt;
  if(e.kitRg>0&&e.hp>0){e.hp=Math.min(e.mh,e.hp+e.mh*.05*dt);e.kitRg-=dt;if(R()<dt*20)PT.push({x:e.x+(R()-.5)*20,y:e.y-R()*e.h,vx:0,vy:-50,g:-10,l:.6,c:'#9bf3a8',r:2.5})}
  if(e.cp&&e.cp.reg&&e.hp>0)e.hp=Math.min(e.mh,e.hp+e.cp.reg*dt);
  if(e.odKc){e.odKc=0;e.kc*=.7}
  if(e.cpLink&&e.cpLink.t>0)e.cpLink.t-=dt;
  if(e.pi!=null&&!G.demo&&e.hp>0){const st=STAT(e.pi);st.alive+=dt;if(e._h!=null){if(e.hp<e._h-.01)st.taken+=e._h-e.hp;else if(e.hp>e._h+.01)st.heal+=e.hp-e._h}}
  e._h=e.hp;
  /* штурмовик: союзники в барьере */
  if(e.hp>0)for(const w of WALLS)if(w.hp>0&&w.tm==e.tm&&e.x>w.x-96&&e.x<w.x+96&&e.y>w.y&&e.y<w.bottom+30){if(!(e.aspT>0)||e.aspT<2.5){if(!(e.aspT>0)&&!e._inW)TX.push({x:e.x,y:e.y-e.h-24,t:'+15% УРОНА',l:.7,c:'#ffb05a'});e.aspT=3}e._inW=1}
  if(e.hp>0&&!WALLS.some(w=>w.hp>0&&w.tm==e.tm&&e.x>w.x-96&&e.x<w.x+96&&e.y>w.y&&e.y<w.bottom+30))e._inW=0;
  legendTick(e,dt)}
 for(const f of (G.cpf||[])){f.t-=dt;for(const o of ents)if(o.hp>0&&o.tm==f.tm&&!o.B&&Math.hypot(o.x-f.x,o.y-o.h*.5-f.y)<f.r)o.hp=Math.min(o.mh,o.hp+f.hps*dt);
  if(f.tur)for(const t of TUR)if(t.hp>0&&t.tm==f.tm&&Math.hypot(t.x-f.x,t.y-f.y)<f.r)t.hp=Math.min(t.mh,t.hp+f.hps*2*dt);
  if(R()<dt*24)PT.push({x:f.x+(R()-.5)*f.r*1.6,y:f.y+(R()-.5)*30,vx:0,vy:-60,g:-20,l:.8,c:f.c,r:3})}
 if(G.cpf)G.cpf=G.cpf.filter(f=>f.t>0);
 interceptTick(dt);
 if(typeof mapTick=='function')mapTick(dt)}
const _updT0=updTurrets;
updTurrets=function(dt){_updT0(dt);updNew(dt)};

/* ---------- перехват падающих предметов, барьеры ---------- */
function fallList(){const L=[];const ev=G.ev||(typeof EV!='undefined'?EV:null);
 try{if(ev&&ev.active>0&&ev.list&&ev.type=='rockfall')for(const m of ev.list)if(!m.done&&!(m.d>0))L.push({o:m,x:m.x,y:m.y,k:'ev',r:46,tm:-1})}catch(x){}
 for(const h of HZ)if(h.k=='rock'&&!h.dead&&h.t>=h.wt)L.push({o:h,x:h.x,y:h.fy,k:'hz',r:36,tm:h.tm});
 return L}
function fallKill(f,harm){const o=f.o;fx(f.x,f.y,22,'#ffd9a0',380);RG.push({x:f.x,y:f.y,l:.3});TX.push({x:f.x,y:f.y-20,t:harm?'БАРЬЕР!':'ПЕРЕХВАТ',l:.6,c:harm?'#ffb05a':'#9cecff'});if(f.k=='hz'){o.dead=1}else{o.done=1;o.gl=.01}}
function interceptTick(dt){
 const L=fallList();
 for(const f of L){let dead=false;
  for(const w of WALLS){if(w.hp<=0||(f.tm!=-1&&w.tm==f.tm))continue;if(f.x>w.x-100&&f.x<w.x+100&&f.y>w.y-14&&f.y<w.y+30){wallHurt(w,f.k=='hz'?Math.max(3,f.o.dm/3):10);fallKill(f,1);dead=true;break}}
  if(dead)continue;
  for(const p of P){if(p.life<=0||p.tm==f.tm||p.t=='f'||p.t=='h'||p.big)continue;if(Math.abs(p.x-f.x)<f.r&&Math.abs(p.y-f.y)<f.r){if(!p.pierce)p.life=0;f.hp=(f.o.ihp==null?(f.o.ihp=f.k=='hz'?2:3):f.o.ihp)-1;f.o.ihp=f.hp;fx(f.x,f.y,5,'#ffd9a0',240);if(f.hp<=0){fallKill(f,0);break}}}}
 /* большие снаряды боссов (глыбы): прочность, сбиваются пулями */
 for(const b of P){if(b.life<=0||!b.big||b.tm==null)continue;
  for(const p of P){if(p.life<=0||p===b||p.tm==b.tm||p.big||p.t=='f'||p.t=='h')continue;if(Math.abs(p.x-b.x)<26&&Math.abs(p.y-b.y)<26){b.dura=(b.dura==null?Math.max(60,(b.dm||30)*2.2):b.dura)-(p.dm||5);if(!p.pierce)p.life=0;fx(p.x,p.y,4,'#ffd9a0',200);if(b.dura<=0){b.life=0;b.oob=1;fx(b.x,b.y,24,'#ffd9a0',360);TX.push({x:b.x,y:b.y-20,t:'ПЕРЕХВАТ',l:.6,c:'#9cecff'});break}}}}
 /* волны и молнии упираются в барьер */
 for(const h of HZ){if(h.dead)continue;
  if(h.k=='wave'){const px=h._px==null?h.x:h._px;h._px=h.x;for(const w of WALLS){if(w.hp<=0||w.tm==h.tm)continue;if(h.y>w.y-10&&h.y<w.bottom+14&&(h.x-w.x-96*Math.sign(h.dir||1))*(px-w.x-96*Math.sign(h.dir||1))<=0&&Math.abs(h.x-w.x)<260){wallHurt(w,Math.max(3,(h.dm||20)/3));h.dead=1;fx(h.x,h.y,14,'#ffb05a',300);TX.push({x:w.x,y:w.y-10,t:'БЛОК',l:.6,c:'#ffb05a'});break}}}
  else if(h.k=='bolt'&&h.t>=h.wt-.03&&!h.done){for(const w of WALLS){if(w.hp<=0||w.tm==h.tm)continue;if(Math.abs(h.x-w.x)<100&&h.y>w.y){wallHurt(w,Math.max(3,(h.dm||20)/2));h.done=1;h.dead=1;fx(h.x,w.y,12,'#9ad7ff',300);break}}}}}
const _evImp=eventImpact;
eventImpact=function(ev,x,d,r){_evImp(ev,x,d,r);for(const t of TUR)if(t.hp>0&&Math.abs(t.x-x)<r+24)hitTur(t,d*1.6,null);for(const w of WALLS)if(w.hp>0&&Math.abs(w.x-x)<r+96&&w.bottom>GY-60)wallHurt(w,d/3)};

/* ---------- ближний удар босса ---------- */
const _bossAI1=bossAI;
bossAI=function(e,dt){
 if(e.mel){const M2=e.mel;M2.t+=dt*(e.tslow>0?.4:1);e.in={};e.fo=M2.d;e.f=M2.d;
  if(!M2.hit&&M2.t>=.7){M2.hit=1;const reach=M2.reach;
   for(const o of ents){if(o.hp<=0||o.tm==e.tm)continue;const dx=(o.x-e.x)*M2.d;if(dx>-o.w*.5&&dx<reach+o.w*.5&&Math.abs(o.y-e.y)<120)hit(o,bossDamage(40),e,M2.d*620,0,1,null)}
   for(const t of TUR)if(t.hp>0&&t.tm!=e.tm&&(t.x-e.x)*M2.d>0&&(t.x-e.x)*M2.d<reach)hitTur(t,60,e);
   for(const w of WALLS)if(w.hp>0&&w.tm!=e.tm&&(w.x-e.x)*M2.d>0&&(w.x-e.x)*M2.d<reach+96)wallHurt(w,14);
   G.sh=Math.max(G.sh,12);fx(e.x+M2.d*reach*.6,e.y-20,28,'#ff6a5a',420);animeT('lines',e.x+M2.d*reach*.6,e.y-30,'#ff9a8a',{r:90,d:.3,n:16});RG.push({x:e.x+M2.d*reach*.6,y:e.y-8,l:.35,big:1})}
  if(M2.t>=.95){e.mel=null;e.melCd=1.5+R()*.8}
  return}
 e.melCd=Math.max(0,(e.melCd||0)-dt);
 if(e.melCd<=0&&e.og&&!e.atk&&!(e.dsT>0)&&!(e.rushT>0)&&e.btype!='spider'&&!e.hang&&!e.clingTr&&!(e.stun>0)&&!(e.fz>0)){
  const reach=150+Math.max(0,(e.sz||2.2)-2)*70;let tg=null,bd=1e9;
  for(const o of ents){if(o.hp<=0||o.tm==e.tm||o.bat>0)continue;const dx=o.x-e.x;if(Math.abs(dx)<reach*.85&&Math.abs(o.y-e.y)<100&&Math.abs(dx)<bd){bd=Math.abs(dx);tg=o}}
  if(tg){e.mel={t:0,d:Math.sign(tg.x-e.x)||e.f||1,reach,hit:0};TX.push({x:e.x,y:e.y-e.h-14,t:'!',l:.5,c:'#ff5a5a',s:26})}}
 if(!e.mel)_bossAI1(e,dt)};
function drawBossMelee(){for(const e of ents){if(!e.mel||e.hp<=0)continue;const M2=e.mel,p=Math.min(1,M2.t/.7),h=Math.max(110,e.h*.9),x0=e.x,x1=e.x+M2.d*M2.reach;
  cx.save();const lx=Math.min(x0,x1);
  cx.fillStyle='rgba(255,40,40,'+(.10+.10*Math.sin(G.t*28))+')';cx.fillRect(lx,e.y-h,M2.reach,h+4);
  cx.fillStyle='rgba(255,50,50,'+(.30+.25*p)+')';cx.fillRect(M2.d>0?x0:x0-M2.reach*p,e.y-h,M2.reach*p,h+4);
  cx.strokeStyle='#ff5a5a';cx.lineWidth=3;cx.strokeRect(lx,e.y-h,M2.reach,h+4);
  cx.fillStyle='#fff';cx.globalAlpha=.9;cx.font='bold 22px system-ui';cx.textAlign='center';cx.fillText('!',lx+M2.reach/2,e.y-h-6);cx.restore()}}

/* ---------- Шаман: плоские (2D) тотемы, ×1.5 ---------- */
drawTotem=function(t){const c=t.c,pu=.5+.5*Math.sin(G.t*4+t.x),S2=1.5;cx.save();cx.translate(t.x,t.y);
 cx.save();cx.globalAlpha=.07+.05*pu;cx.fillStyle=c;cx.beginPath();cx.arc(0,-28,t.rad,0,7);cx.fill();cx.globalAlpha=.35+.2*pu;cx.strokeStyle=c;cx.lineWidth=2.5;cx.setLineDash([12,10]);cx.stroke();cx.restore();
 cx.scale(S2,S2);const f=t.fl>0;
 cx.lineWidth=2;cx.strokeStyle='#17141c';
 cx.fillStyle=f?'#fff':'#8a6238';cx.beginPath();cx.rect(-9,-48,18,46);cx.fill();cx.stroke();
 cx.fillStyle=f?'#fff':'#5a3f22';cx.fillRect(-12,-22,24,6);cx.fillRect(-12,-40,24,6);cx.strokeRect(-12,-22,24,6);cx.strokeRect(-12,-40,24,6);
 cx.fillStyle=f?'#fff':c;cx.beginPath();cx.rect(-11,-62,22,18);cx.fill();cx.stroke();
 cx.fillStyle='#17141c';cx.beginPath();cx.arc(-4,-54,2.4,0,7);cx.arc(4,-54,2.4,0,7);cx.fill();cx.fillRect(-4,-49,8,2);
 cx.strokeStyle=t.totem=='tl'?'#fff3b0':c;cx.lineWidth=2.2;cx.beginPath();
 if(t.totem=='tl'){cx.moveTo(0,-64);cx.lineTo(-3,-72);cx.lineTo(2,-72);cx.lineTo(-1,-80)}else{cx.moveTo(-8,-62);cx.lineTo(-12,-72);cx.moveTo(8,-62);cx.lineTo(12,-72)}cx.stroke();
 const yb=-74-(t.totem=='tl'?8:0);cx.fillStyle='#101522';cx.fillRect(-16,yb,32,4);cx.fillStyle=c;cx.fillRect(-15,yb+1,30*cl(t.life/t.lmax,0,1),2);
 cx.restore()};

/* ---------- Кооперативные узлы ---------- */
const COOP=[
 {id:'hospital',a:5,b:9,n:'Полевой госпиталь',cost:5,d:'Медик + Штурмовик: оба получают −8% урона и +1 HP/с. НАВЫК «Лазарет»: способность ставит поле лечения у напарника (12 HP/с, 5 с).',p:{def:.92,reg:1},sk:{k:'field',hps:12,r:190,t:5,n:'ЛАЗАРЕТ',c:'#8de6a0'}},
 {id:'bastion',a:7,b:9,n:'Опорный пункт',cost:5,d:'Инженер + Штурмовик: −10% урона обоим, турели вдвое быстрее чинятся рядом. НАВЫК «Укрепрайон»: поле ремонта 12 HP/с, чинит и турели.',p:{def:.9},sk:{k:'field',hps:12,r:210,t:6,tur:1,n:'УКРЕПРАЙОН',c:'#8ce5ff'}},
 {id:'repair',a:7,b:5,n:'Ремонт-дрон',cost:5,d:'Инженер + Медик: +1,5 HP/с обоим. НАВЫК «Дрон»: поле лечения и ремонта 15 HP/с на 5 с.',p:{reg:1.5},sk:{k:'field',hps:15,r:190,t:5,tur:1,n:'РЕМОНТ-ДРОН',c:'#b8ffd0'}},
 {id:'chorus',a:16,b:14,n:'Хор предков',cost:6,d:'Бард + Шаман: способности обоих на 25% чаще, оружие на 10% быстрее. НАВЫК «Хор»: оба +30% урона на 6 с.',p:{kcm:1.25,cdm:1.1},sk:{k:'burst',dm:.3,sp:0,t:6,n:'ХОР ПРЕДКОВ',c:'#ffd166'}},
 {id:'warbeat',a:16,b:11,n:'Боевой ритм',cost:6,d:'Бард + Рукопашник: +10% урона обоим. НАВЫК «Ритм боя»: +45% урона и +20% скорости на 6 с.',p:{dm:1.1},sk:{k:'burst',dm:.45,sp:.2,t:6,n:'РИТМ БОЯ',c:'#ff8a6a'}},
 {id:'hunt',a:15,b:8,n:'Охота',cost:6,d:'Стрелок + Дуэлянт: +10% урона обоим. НАВЫК «Загон»: все враги рядом помечаются на 5 с (+50% урона по ним от метки).',p:{dm:1.1},sk:{k:'mark',t:5,n:'ЗАГОН',c:'#ff6a6a'}},
 {id:'shadow',a:13,b:3,n:'Тень убийцы',cost:6,d:'Киллер + Призрак: +10% скорости обоим. НАВЫК «Теневой рывок»: оба рывком бросаются к ближайшему врагу (неуязвимость 0,5 с, 35 урона и оглушение).',p:{sp:1.1},sk:{k:'rush',n:'ТЕНЕВОЙ РЫВОК',c:'#c9b8ff'}},
 {id:'pact',a:6,b:11,n:'Кровавый пакт',cost:6,d:'Вампир + Рукопашник: лечение 6% от урона обоим. НАВЫК «Пакт»: 8 с каждый лечит напарника на 40% своего урона.',p:{ls:.06},sk:{k:'link',t:8,n:'КРОВАВЫЙ ПАКТ',c:'#ff4d6a'}},
 {id:'trance',a:2,b:5,n:'Боевой транс',cost:5,d:'Берсерк + Медик: −6% урона обоим. НАВЫК «Транс»: +35% урона и лечение 10% от урона на 5 с.',p:{def:.94},sk:{k:'burst',dm:.35,sp:0,ls:.1,t:5,n:'БОЕВОЙ ТРАНС',c:'#ff7a5a'}},
 {id:'mirror',a:4,b:10,n:'Зеркальный танец',cost:6,d:'Двойник + Акробат: +8% скорости и урона. НАВЫК «Обмен»: вы с напарником меняетесь местами, на обоих концах взрыв.',p:{sp:1.08,dm:1.08},sk:{k:'swap',n:'ЗЕРКАЛЬНЫЙ ОБМЕН',c:'#8ee7ff'}},
 {id:'vortex',a:10,b:3,n:'Вихрь',cost:5,d:'Акробат + Призрак: +10% скорости обоим. НАВЫК «Вихрь»: +30% скорости и +20% урона на 5 с.',p:{sp:1.1},sk:{k:'burst',dm:.2,sp:.3,t:5,n:'ВИХРЬ',c:'#a9efff'}},
 {id:'banner',a:0,b:-1,n:'Знамя лидера',cost:5,d:'Классик + любой союзник: +6% урона, −4% получаемого. НАВЫК «Знамя»: оба получают щит 40 HP… (лечение до максимума, 40 HP).',p:{dm:1.06,def:.96},sk:{k:'heal',v:40,n:'ЗНАМЯ',c:'#ffe08a'}},
 {id:'thunder',a:14,b:15,n:'Раскат грома',cost:6,d:'Шаман + Стрелок: +8% урона. НАВЫК «Гром»: молния бьёт 3 врагов рядом с напарником (по 40 урона).',p:{dm:1.08},sk:{k:'bolt',n:'РАСКАТ ГРОМА',c:'#9ad7ff'}}];
const COOPD={};COOP.forEach(n=>COOPD[n.id]=n);
function coopOwned(pi){return(EVOS.coop&&EVOS.coop[pi])||[]}
function coopPartner(e,node){const need=node.a==e.ch?node.b:node.a;return ents.find(p=>p!==e&&!p.cl&&!p.z&&!p.B&&p.hp>0&&p.tm==e.tm&&(need<0||p.ch==need))}
function coopCompute(){
 for(const e of ents){e.cpIds=null}
 for(const o of ents){if(o.pi==null||o.hp<=0||o.cl)continue;
  for(const id of coopOwned(o.pi)){const n=COOPD[id];if(!n||(n.a!=o.ch&&n.b!=o.ch))continue;const p=coopPartner(o,n);if(!p)continue;
   for(const q of[o,p]){(q.cpIds||(q.cpIds=[])).includes(id)||q.cpIds.push(id)}}}
 for(const e of ents){if(!e.cpIds){e.cp=null;continue}const c={dm:1,def:1,sp:1,cdm:1,kcm:1,reg:0,ls:0};
  for(const id of e.cpIds){const p=COOPD[id].p;if(p.dm)c.dm*=p.dm;if(p.def)c.def*=p.def;if(p.sp)c.sp*=p.sp;if(p.cdm)c.cdm*=p.cdm;if(p.kcm)c.kcm*=p.kcm;if(p.reg)c.reg+=p.reg;if(p.ls)c.ls+=p.ls}
  e.cp=c}}
function coopTrigger(e){if(e.pi==null||!e.cpIds||e.hp<=0)return;e.cpc=e.cpc||{};
 for(const id of coopOwned(e.pi)){const n=COOPD[id];if(!n||!e.cpIds.includes(id)||(e.cpc[id]||0)>G.t)continue;const p=coopPartner(e,n);if(!p||Math.hypot(p.x-e.x,p.y-e.y)>900)continue;
  e.cpc[id]=G.t+14;const k=n.sk,tm=e.tm;
  TX.push({x:e.x,y:e.y-e.h-40,t:'★ '+k.n,l:1.2,c:k.c,s:20});animeT('ring',p.x,p.y-p.h*.5,k.c,{r:110,d:.5});animeT('ring',e.x,e.y-e.h*.5,k.c,{r:110,d:.5});ZP.push({x1:e.x,y1:e.y-e.h*.6,x2:p.x,y2:p.y-p.h*.6,life:.4,c:k.c});
  if(k.k=='field'){(G.cpf=G.cpf||[]).push({x:p.x,y:p.y-30,r:k.r,t:k.t,hps:k.hps,tm,c:k.c,tur:k.tur})}
  else if(k.k=='burst'){for(const q of[e,p]){q.bf=q.bf&&q.bf.t>0?q.bf:{dm:0,sp:0,def:0,cd:0,reg:0,t:0};q.bf.dm=Math.max(q.bf.dm,k.dm);q.bf.sp=Math.max(q.bf.sp,k.sp);q.bf.t=Math.max(q.bf.t,k.t);if(k.ls){q.cpLink={t:k.t,p:q===e?p:e}}}}
  else if(k.k=='mark'){for(const o of ents)if(o.hp>0&&o.tm!=tm&&Math.hypot(o.x-p.x,o.y-p.y)<760){o.mark=k.t;o.markTeam=tm}}
  else if(k.k=='rush'){let f=null,bd=1e9;for(const o of ents)if(o.hp>0&&o.tm!=tm&&!o.B&&Math.hypot(o.x-e.x,o.y-e.y)<bd){bd=Math.hypot(o.x-e.x,o.y-e.y);f=o}if(f){for(const q of[e,p]){q.invuln=Math.max(q.invuln||0,.5);q.x=cl(f.x-(q===e?1:-1)*38,30,W-30);q.y=f.y;q.vy=0;fx(q.x,q.y-20,14,k.c,300)}hit(f,35,e,0,0,1);f.stun=Math.max(f.stun||0,.6)}}
  else if(k.k=='link'){e.cpLink={t:k.t,p};p.cpLink={t:k.t,p:e}}
  else if(k.k=='swap'){const ax=e.x,ay=e.y;e.x=p.x;e.y=p.y;p.x=ax;p.y=ay;e.vy=p.vy=0;for(const q of[e,p]){q.invuln=Math.max(q.invuln||0,.4);blastArea(q.x,q.y-q.h*.5,110,30,e,tm,null,380);fx(q.x,q.y-20,18,k.c,300)}}
  else if(k.k=='heal'){for(const q of[e,p]){q.hp=Math.min(q.mh,q.hp+k.v);TX.push({x:q.x,y:q.y-q.h-20,t:'+'+k.v,l:.8,c:'#7ee08a'})}}
  else if(k.k=='bolt'){const hs=ents.filter(o=>o.hp>0&&o.tm!=tm&&Math.hypot(o.x-p.x,o.y-p.y)<640).sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y)).slice(0,3);for(const o of hs){ZP.push({x1:o.x,y1:-80,x2:o.x,y2:o.y-20,life:.3,c:'#9ad7ff'});hit(o,40,e,0,0,1);fx(o.x,o.y-20,14,'#9ad7ff',320)}}
  return}}

/* ---------- Легендарные эволюции: эффекты ---------- */
function odTrigger(e){if(e.ev&&e.ev.leg=='overdrive'&&e.hp>0){e.od=6;e.odKc=1;TX.push({x:e.x,y:e.y-e.h-34,t:'ПРЕДЕЛ!',l:1,c:'#ff9a5e',s:22});animeT('lines',e.x,e.y-e.h*.5,'#ff9a5e',{r:120,d:.5,n:28})}}
function legendTick(e,dt){const v=e.ev;if(!v||e.hp<=0)return;
 if(v.leg=='blades'){e.blT=(e.blT==null?4:e.blT)-dt;if(e.blT<=0){const hs=ents.filter(o=>o.hp>0&&o.tm!=e.tm&&Math.abs(o.x-e.x)<900).sort((a,b)=>Math.abs(a.x-e.x)-Math.abs(b.x-e.x)).slice(0,4);if(hs.length){e.blT=9;TX.push({x:e.x,y:e.y-e.h-34,t:'ДОЖДЬ КЛИНКОВ',l:1,c:'#d9e6ff',s:20});for(const o of hs)rockAt(o.x,o.y,.55,e.tm,e,52,'#cfe0ff','blade',null)}else e.blT=1}}
 const r=v.rid;
 if(r=='orbit'){const a0=G.t*5;e.ob=e.ob||{};for(let i=0;i<3;i++){const a=a0+i*2.094,bx=e.x+Math.cos(a)*72,by=e.y-e.h*.5+Math.sin(a)*40;
   for(const o of ents){if(o.hp<=0||o.tm==e.tm||o.bat>0)continue;const k=o.id||o.x;if(Math.abs(o.x-bx)<o.w*.5+14&&Math.abs(o.y-o.h*.5-by)<o.h*.5+14){const key='b'+i;o['ob'+e.pi+key]=(o['ob'+e.pi+key]||0)-dt;if(o['ob'+e.pi+key]<=0){o['ob'+e.pi+key]=.4;hit(o,16,e,Math.sign(o.x-e.x)*160,0,1)}}}}}
 else if(r=='aura'){for(const o of ents){if(o.hp>0&&o.tm!=e.tm&&!o.B&&Math.hypot(o.x-e.x,o.y-o.h*.5-(e.y-e.h*.5))<170)dot(o,7*dt,'#ffd0a0')}}
 else if(r=='shockwave'){if(e.og&&!e._lg&&(e._pvy||0)>520){blastArea(e.x,e.y-8,170,38,e,e.tm,null,420);animeT('ring',e.x,e.y-6,'#ffe08a',{r:170,sq:.3,d:.4});G.sh=Math.max(G.sh,6)}e._lg=e.og;e._pvy=e.vy}
 else if(r=='timestop'){e.tsCd=(e.tsCd||0)-dt;if(e.tsCd<=0&&e.hp<e.mh*.35&&ents.some(o=>o.hp>0&&o.tm!=e.tm)){e.tsCd=25;for(const o of ents)if(o.hp>0&&o.tm!=e.tm){if(o.B)o.tslow=Math.max(o.tslow||0,2);else o.stun=Math.max(o.stun||0,2)}cutIn('ВРЕМЯ ОСТАНОВЛЕНО',(CH[e.ch].n||'').toUpperCase(),'#c9b8ff');animeT('ring',e.x,e.y-e.h*.5,'#c9b8ff',{r:500,d:.8})}}}
function drawLegend(){for(const e of ents){const v=e.ev;if(!v||e.hp<=0)continue;
  if(v.rid=='orbit'){for(let i=0;i<3;i++){const a=G.t*5+i*2.094,bx=e.x+Math.cos(a)*72,by=e.y-e.h*.5+Math.sin(a)*40;cx.save();cx.translate(bx,by);cx.rotate(a+1.57);cx.fillStyle='#e8f0ff';cx.strokeStyle='#5a6a88';cx.lineWidth=1.5;cx.beginPath();cx.moveTo(0,-13);cx.lineTo(4,4);cx.lineTo(0,8);cx.lineTo(-4,4);cx.closePath();cx.fill();cx.stroke();cx.restore()}}
  if(v.rid=='aura'){cx.save();cx.globalAlpha=.1+.05*Math.sin(G.t*5);cx.fillStyle='#ffb070';cx.beginPath();cx.arc(e.x,e.y-e.h*.5,170,0,7);cx.fill();cx.restore()}
  if(e.od>0){cx.save();cx.globalCompositeOperation='lighter';cx.globalAlpha=.35;cx.strokeStyle='#ff9a5e';cx.lineWidth=4;cx.beginPath();cx.arc(e.x,e.y-e.h*.5,e.h*.7+Math.sin(G.t*20)*3,0,7);cx.stroke();cx.restore()}
  if(v.leg=='phoenix'&&!e.phxUsed&&G.t%1<.5){cx.save();cx.globalAlpha=.5;cx.fillStyle='#ffb347';cx.beginPath();cx.arc(e.x,e.y-e.h-26,3,0,7);cx.fill();cx.restore()}}}

/* ---------- хуки отрисовки ---------- */
const _dk0=drawKiller;
drawKiller=function(){_dk0();drawBossMelee();drawBardBuffs();drawLegend();if(typeof drawMapFront=='function')drawMapFront();for(const f of(G.cpf||[])){cx.save();cx.globalAlpha=.16;cx.fillStyle=f.c;cx.beginPath();cx.arc(f.x,f.y,f.r,0,7);cx.fill();cx.globalAlpha=.6;cx.strokeStyle=f.c;cx.lineWidth=2;cx.setLineDash([8,8]);cx.stroke();cx.restore()}};
const _dkb0=drawKillerBar;
drawKillerBar=function(){_dkb0();drawBardTrack()};
