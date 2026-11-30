/* ===================================================================
   v2.8 — НОВОЕ ОРУЖИЕ, МОНСТРЫ И АТАКИ
   оружие: Рельсотрон, Кислотомёт, Ледомёт
   монстры: Прыгун, Кислотный плевун, Щитоносец
   новые атаки у боссов, мини-боссов и обычных зомби
   =================================================================== */
Object.assign(WP,{
 rail:{n:'Рельсотрон',c:'#9ee7ff',cd:1.7,am:4,dm:85,t:'R',d:'4 выстрела: мгновенный луч пробивает всех врагов на линии; каждый следующий получает на 15% меньше урона; барьер его останавливает'},
 acid:{n:'Кислотомёт',c:'#8cff5a',cd:.45,am:16,dm:9,v:520,life:1.4,t:'b',dot:3.5,d:'16 плевков: разъедают врага 3,5 с и замедляют'},
 frost:{n:'Ледомёт',c:'#9fe3ff',cd:.38,am:14,dm:10,v:640,life:1.1,t:'b',fz:.7,d:'14 ледяных игл: каждое попадание замораживает врага на 0,7 с (боссы иммунны)'}});
Object.assign(DROP_WEIGHTS,{rail:2.5,acid:5,frost:5});
function railFire(e,x,y,dm,aid){const lim=wallLimit(x,y,e.f,e.tm,4),ok=px=>(px-x)*e.f>0&&(lim==null||(px-lim)*e.f<0);
 const targets=ents.filter(o=>o.hp>0&&o.tm!=e.tm&&ok(o.x)&&y>o.y-o.h-10&&y<o.y+6).sort((a,b)=>Math.abs(a.x-x)-Math.abs(b.x-x));for(let i=0;i<targets.length;i++){const o=targets[i];hit(o,dm*Math.pow(.85,i),e,e.f*520,0,0,aid)}
 for(const q of OB)if(!q.dead&&ok(q.x)&&y>q.y-q.h-8&&y<q.y+4)damageProp(q,dm,e,aid,e.f*200);
 for(const t of TUR)if(t.hp>0&&t.tm!=e.tm&&ok(t.x)&&Math.abs(y-(t.y-20))<26)hitTur(t,dm,e);
 BM.push({x,y,f:e.f,l:.35,lim,c:'#9ee7ff'});G.sh=Math.max(G.sh,9);e.vx-=e.f*260;fx(x,y,14,'#9ee7ff',320);animeT('lines',x+e.f*20,y,'#d9f6ff',{r:50,d:.25,n:14})}

/* ---------- монстры ---------- */
Object.assign(ZT,{j:{c:'#c9d65a',sp:1.25,hp:.8,dm:.9},p:{c:'#6fd05a',sp:.8,hp:.9,dm:.7},d:{c:'#8a9aa8',sp:.7,hp:1.8,dm:1.1,sz:1.1}});
function pound(e,r,dm){fx(e.x,e.y-4,20,'#cbb08a',300);G.sh=Math.max(G.sh,6);animeT('ring',e.x,e.y-4,'#e5c28d',{r,sq:.3,d:.4});
 for(const o of ents)if(o.hp>0&&o.tm!=e.tm&&Math.abs(o.x-e.x)<r+o.w/2&&Math.abs(o.y-e.y)<100)hit(o,dm,e,(Math.sign(o.x-e.x)||1)*480,0,1);
 for(const t of TUR)if(t.hp>0&&t.tm!=e.tm&&Math.abs(t.x-e.x)<r)hitTur(t,dm,e)}
function zomExtra(e,dt,t,dx,ad,k){
 if((k=='n'||k=='i'||k=='f')&&!e.mini){e.lg=(e.lg??2+R()*4)-dt;if(e.lg<=0&&e.og&&ad>110&&ad<260&&Math.abs(t.y-e.y)<80){e.lg=5+R()*3;e.dsT=.22;e.dvx=Math.sign(dx)*640}}   // рывок
 else if(k=='b'){e.pd=(e.pd??4)-dt;if(e.pd<=0&&ad<200){e.pd=7;e.pdw=.6;TX.push({x:e.x,y:e.y-e.h-10,t:'!',l:.6,c:'#ffb347'})}if(e.pdw>0){e.pdw-=dt;if(e.pdw<=0){e.pdw=0;pound(e,150,16)}}}   // удар по земле
}
function miniExtra(e,dt,t,dx){const ad=Math.abs(dx),m=e.mini;
 if(m=='butcher'){e.x1=(e.x1??5)-dt;if(e.x1<=0&&ad<240){e.x1=8;e.pdw=.7;TX.push({x:e.x,y:e.y-e.h-12,t:'РУБКА!',l:.7,c:'#ff8a6a'})}if(e.pdw>0){e.pdw-=dt;if(e.pdw<=0){e.pdw=0;pound(e,210,e.dmg*2)}}}
 else if(m=='shaman'){e.x2=(e.x2??7)-dt;if(e.x2<=0&&ad<330){e.x2=10;fx(e.x,e.y-e.h*.5,30,'#9fe3ff',380);animeT('ring',e.x,e.y-e.h*.5,'#bfeaff',{r:240,d:.5});TX.push({x:e.x,y:e.y-e.h-14,t:'ЛЕДЯНАЯ ВОЛНА',l:.9,c:'#bfeaff',s:18});for(const o of ents)if(o.hp>0&&o.tm!=e.tm&&Math.hypot(o.x-e.x,o.y-o.h*.5-(e.y-e.h*.5))<240)hit(o,8,e,(Math.sign(o.x-e.x)||1)*260,.9,1)}}
 else if(m=='demo'){e.x3=(e.x3??4)-dt;if(e.x3<=0&&ad<620){e.x3=6.5;spawnProp('mine',e.x,e.y-4,{tm:e.tm,src:e,dm:30,vx:0,vy:-140});TX.push({x:e.x,y:e.y-e.h-12,t:'МИНА!',l:.7,c:'#ffb347'})}}
 else if(m=='absorber'){e.x4=(e.x4??6)-dt;if(e.x4<=0&&ad<700){e.x4=9;const n=5;for(let i=0;i<n;i++){const an=-Math.PI/2+(i-(n-1)/2)*.45;pr({x:e.x,y:e.y-e.h*.8,vx:Math.cos(an)*230,vy:Math.sin(an)*230,dm:10+G.wv*.3,tm:e.tm,col:'#b48cff',src:e,t:'c',life:4})}TX.push({x:e.x,y:e.y-e.h-14,t:'ВЫПУСК ДУШ',l:.9,c:'#d9b8ff',s:18})}}}
/* ---------- новые атаки боссов ---------- */
const NEWATK={
 spikes(e,a,t){const end=d=>{e.atk=null;e.tel=null;e.bt=d};if(!a.d){a.d=1;a.dir=Math.sign(t.x-e.x)||e.f}
  e.tel={k:'line',x1:e.x,y1:e.y-6,x2:e.x+a.dir*900,y2:e.y-6,p:Math.min(1,a.t/.8),c:'#b06bff'};
  if(a.t>=.8&&!a.go){a.go=1;e.tel=null;for(let i=1;i<=9;i++)rockAt(cl(e.x+a.dir*i*95,30,W-30),GY,.12*i,e.tm,e,bossDamage(15),'#a24dff','blade');fx(e.x,e.y-10,24,'#b06bff',360)}
  if(a.t>2.2)end(2.8)},
 tremor(e,a,t,rage){const end=d=>{e.atk=null;e.tel=null;e.bt=d};e.tel={k:'ring',r:300,p:Math.min(1,a.t/1),c:'#ffb347',arm:Math.min(1,a.t/1)};
  const fire=(i,dist,dm)=>{for(const d of[-1,1])hwave(e.x+d*30,e.y,d,dist,2.2,e.tm,e,bossDamage(dm),'#e5c28d');G.sh=Math.max(G.sh,14);fx(e.x,e.y,28,'#b9a88f',420);animeT('ring',e.x,e.y,'#e5c28d',{r:240+i*80,sq:.25,d:.5})};
  if(a.t>=1&&!a.n1){a.n1=1;e.tel=null;fire(0,520,18)}if(a.t>=1.5&&!a.n2){a.n2=1;fire(1,640,20)}if(a.t>=2&&!a.n3){a.n3=1;fire(2,760,22);e.vul=1.8}if(a.t>2.5)end(rage?2.6:3.6)},
 boulder(e,a,t,rage){const end=d=>{e.atk=null;e.tel=null;e.bt=d};e.tel={k:'orb',x:e.x+e.f*30,y:e.y-e.h*.95,p:Math.min(1,a.t/.9),c:'#cbb08a'};
  if(a.t>=.9&&!a.go){a.go=1;e.tel=null;const sx=e.x+e.f*34,sy=e.y-e.h*.9,T2=1.2,ty=t.y-t.h/2,tx=t.x;pr({x:sx,y:sy,vx:(tx-sx)/T2,vy:(ty-sy-.5*900*T2*T2)/T2,dm:bossDamage(34),tm:e.tm,col:'#8a7a66',src:e,t:'g',big:1,g:900,rad:150,life:2.6});G.sh=Math.max(G.sh,8)}
  if(a.t>1.2)end(rage?2.6:3.6)},
 cage(e,a,t){const end=d=>{e.atk=null;e.tel=null;e.bt=d};e.tel={k:'orb',x:e.x,y:e.y-e.h*.85,p:Math.min(1,a.t/.8),c:'#9b67ef'};
  if(a.t>=.8&&!a.go){a.go=1;e.tel=null;for(const f of foes(e).slice(0,3))for(const dx of[-150,-55,55,150])zone(cl(f.x+dx,40,W-40),f.y,62,.7,4,e.tm,e,6,'#9b67ef',1);fx(e.x,e.y-e.h*.8,24,'#9b67ef',360)}
  if(a.t>1.2)end(3)},
 orbs(e,a,t){const end=d=>{e.atk=null;e.tel=null;e.bt=d};e.tel={k:'orb',x:e.x,y:e.y-e.h*.85,p:Math.min(1,a.t/.8),c:'#63eaff'};
  if(a.t>=.8&&!a.go){a.go=1;e.tel=null;const sy=e.y-e.h*.8;for(let i=-1;i<=1;i++){const dir=Math.sign(t.x-e.x)||e.f;pr({x:e.x,y:sy,vx:dir*(150+Math.abs(i)*30),vy:i*80,dm:bossDamage(16),tm:e.tm,col:'#63eaff',src:e,t:'z',rad:105,life:3.4})}fx(e.x,sy,20,'#63eaff',320)}
  if(a.t>1.2)end(3)},
 web(e,a,t){const end=d=>{e.atk=null;e.tel=null;e.bt=d};if(!a.d){a.d=1;const hang=!!e.hang;for(const f of foes(e).slice(0,3))for(const dx of[0,-160,160])zone(cl(f.x+dx,40,W-40),hang?Math.min(f.y,GY):GY,115,.6,5,e.tm,e,2,'#e8f1ff',1);fx(e.x,e.y-e.h*.6,16,'#e8f1ff',260)}
  if(a.t>1.6)end(2.4)}};
const NEWATK_TXT={spikes:'ШИПЫ ТЬМЫ',tremor:'ЦЕПНОЙ ТОЛЧОК',boulder:'ВАЛУН',cage:'КОСТЯНАЯ КЛЕТКА',orbs:'ШАРОВЫЕ МОЛНИИ',web:'ПАУТИНА'};
Object.assign(ATKN,NEWATK_TXT);Object.assign(PREF,{spikes:0,tremor:1,boulder:2,cage:0,orbs:0,web:0});
for(const[id,ks]of[['warlord',['spikes']],['colossus',['tremor','boulder']],['necromancer',['cage']],['electric',['orbs']],['spider',['web']]]){const b=BOSS_TYPES.find(x=>x.id==id);if(b)b.atk=b.atk.concat(ks);const o=ATK[id];ATK[id]=function(e,a,t,r){if(NEWATK[a.k])return NEWATK[a.k](e,a,t,r);return o(e,a,t,r)}}

/* ---------- Некромант: призыв, пассивка «Жатва», приспешник-лорд ---------- */
function necroMinions(e){return ents.filter(o=>o.z&&o.hp>0&&o.tm==e.tm&&o!==e)}
function necroQueue(e,x,kind,tag){e.nq=e.nq||[];e.nq.push({t:.8,x:cl(x,40,W-40),kind,tag});animeT('ring',cl(x,40,W-40),GY-2,'#9b67ef',{r:70,sq:.3,d:.8});fx(cl(x,40,W-40),GY-6,8,'#9b67ef',160)}
function necroTick(e,dt){
 if(e.hp<=0)return;const w=Math.max(3,3+(G.lv||1)),rage=!!e.rg2;
 e.nq=e.nq||[];for(const q of e.nq){q.t-=dt;if(q.t<=0&&!q.done){q.done=1;
   if(q.tag=='lord'){const before=ents.length;spawnMini(5+((G.lv||1)%3)*5);const m=ents.slice(before).find(o=>o.mini);if(m){m.hp=m.mh=Math.round(m.mh*.3);m.x=q.x;m.mname='Приспешник';m.lord=1;TX.push({x:q.x,y:GY-90,t:'ПРИСПЕШНИК',l:1.2,c:'#d9b8ff',s:18})}}
   else if(necroMinions(e).length<9)spawnZ(w,q.x,GY,q.kind,e.tm)}}
 e.nq=e.nq.filter(q=>!q.done);
 // пассивка: каждые 18 с (в ярости 12 с) поднимает двоих, не больше 6 приспешников
 e.nt=(e.nt??10)-dt;if(e.nt<=0){e.nt=rage?12:18;const have=necroMinions(e).length+e.nq.length;if(have<6){for(let i=0;i<2;i++)necroQueue(e,e.x+(i?1:-1)*(90+R()*90),R()<.7?'n':'f');TX.push({x:e.x,y:e.y-e.h-24,t:'ВОССТАНИЕ МЁРТВЫХ',l:1.1,c:'#c9a8ff',s:18})}}
 // в ярости раз в 28 с — приспешник-лорд (уменьшенный мини-босс), не больше одного
 if(rage){e.nl=(e.nl??12)-dt;if(e.nl<=0){e.nl=28;if(!ents.some(o=>o.lord&&o.hp>0)){necroQueue(e,e.x+(R()<.5?-1:1)*220,'n','lord')}}}}
Object.assign(NEWATK,{raise(e,a,t,rage){const end=d=>{e.atk=null;e.tel=null;e.bt=d};e.tel={k:'orb',x:e.x,y:e.y-e.h*.85,p:Math.min(1,a.t/.9),c:'#9b67ef'};
 if(a.t>=.9&&!a.go){a.go=1;e.tel=null;const have=necroMinions(e).length+(e.nq?e.nq.length:0),n=Math.max(0,Math.min(rage?4:3,7-have));for(let i=0;i<n;i++)necroQueue(e,t.x+(i-(n-1)/2)*150+(R()-.5)*60,i%3==2?'f':'n');if(n)cutIn&&0;TX.push({x:e.x,y:e.y-e.h-24,t:n?'ПРИЗЫВ!':'АРМИЯ ПОЛНА',l:1,c:'#c9a8ff',s:20});fx(e.x,e.y-e.h*.8,22,'#9b67ef',340)}
 if(a.t>1.4)end(rage?2.6:3.4)}});
Object.assign(ATKN,{raise:'ПРИЗЫВ ЗОМБИ'});Object.assign(PREF,{raise:0});
{const b=BOSS_TYPES.find(x=>x.id=='necromancer');if(b)b.atk.push('raise')}
