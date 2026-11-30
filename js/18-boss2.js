/* ===================================================================
   v2.7 — ФАЗА 2 БОССОВ (ульты) · МИНИ-БОСС «ПОГЛОТИТЕЛЬ» · КАРТА «НЕБЕСНАЯ СТАНЦИЯ»
   =================================================================== */
/* ---------- ульты второй фазы (после ярости / сброса брони) ---------- */
const ULTS=new Set(['umbra','quake','harvest','thunder','overload']);
Object.assign(ATKN,{umbra:'КЛИНОК БЕЗДНЫ',quake:'ГНЕВ ТИТАНА',harvest:'ЖАТВА ДУШ',thunder:'ГНЕВ ГРОМОВЕРЖЦА',overload:'ПЕРЕГРУЗКА'});
Object.assign(PREF,{umbra:0,quake:0,harvest:0,thunder:0,overload:0,chain:1});
for(const[id,u]of[['warlord','umbra'],['colossus','quake'],['necromancer','harvest'],['electric','thunder'],['spider','overload']]){const b=BOSS_TYPES.find(x=>x.id==id);if(b)b.atk2=[u]}
for(const id of['warlord','colossus','necromancer','electric','spider']){const orig=ATK[id];ATK[id]=function(e,a,t,rage){if(ULTS.has(a.k))return ultRun(e,a,t);return orig(e,a,t,rage)}}
function ultRun(e,a,t){
 const k=a.k,end=d=>{e.atk=null;e.tel=null;e.bt=d},cy=e.y-e.h*.85;
 if(!a.d){a.d=1;G.sh=Math.max(G.sh,15);animeT('lines',e.x,cy,'#ff6475',{r:280,d:.72,n:48});animeT('ring',e.x,e.y-4,'#ff354f',{r:310,sq:.24,d:.72})}
 if(k=='umbra'){
  e.tel={k:'orb',x:e.x,y:cy,p:Math.min(1,a.t/1.4),c:'#ff4d65'};
  if(a.t>=1.4&&!a.go){a.go=1;e.tel=null;const n=bossProjectileCount(14,2,13);
   for(let i=0;i<n;i++)rockAt(48+(W-96)*(i+.5)/n,GY,.26+(i%4)*.12,e.tm,e,bossDamage(19),'#b45cff','blade');
   const fs=foes(e).slice(0,5);for(let pass=0;pass<2;pass++)for(let i=0;i<fs.length;i++){const f=fs[i];rockAt(cl(f.x+(pass?1:-1)*(55+i*18),40,W-40),f.y,.58+pass*.34+i*.08,e.tm,e,bossDamage(19),'#b45cff','blade')}
   for(const d of[-1,1])for(let q=0;q<3;q++)hwave(e.x+d*(24+q*18),e.y,d,700+q*95,2.5,e.tm,e,bossDamage(17),'#c18aff');
   fx(e.x,cy,62,'#b06bff',620);animeT('slash',e.x,cy,'#f1d8ff',{a:-.35,r:500,d:.58});animeT('slash',e.x,cy,'#ffffff',{a:.35,r:440,d:.52});G.sh=Math.max(G.sh,22)
  }
  if(a.t>3.9)end(4.8)
 }
 else if(k=='quake'){
  const r=660+bossLevelExtra(2,8)*22;e.tel={k:'ring',r,ry:Math.max(90,r*.22),p:Math.min(1,a.t/1.65),c:'#ff4b3e'};
  if(a.t>=1.65&&!a.go){a.go=1;e.tel=null;
   for(const d of[-1,1])for(let q=0;q<3;q++)hwave(e.x+d*(22+q*18),e.y,d,380+q*145,3.15,e.tm,e,bossDamage(q==2?23:19),q==2?'#fff0c4':'#ff9b55');
   const n=bossProjectileCount(14,2,12);for(let i=0;i<n;i++)rockAt(54+R()*(W-108),GY,.38+(i%5)*.19,e.tm,e,bossDamage(21),'#ff9152','rock');
   G.sh=Math.max(G.sh,28);fx(e.x,e.y,66,'#ffb347',650);animeT('ring',e.x,e.y,'#ffe0a0',{r:620,sq:.2,d:.78});animeT('lines',e.x,e.y,'#fff0c4',{r:460,d:.52,n:38});e.vul=2.6
  }
  if(a.t>4.0)end(4.8)
 }
 else if(k=='harvest'){
  e.tel={k:'orb',x:e.x,y:cy,p:Math.min(1,a.t/1.35),c:'#ff4c65'};
  if(a.t>=1.35&&!a.go){a.go=1;e.tel=null;const n=bossProjectileCount(15,2,11);
   for(let i=0;i<n;i++){const an=i/n*6.283,sp=235+(i%3)*55;pr({x:e.x,y:cy,vx:Math.cos(an)*sp,vy:Math.sin(an)*sp,dm:bossDamage(13),tm:e.tm,col:'#c08cff',src:e,t:'c',life:4.8})}
   for(let i=0;i<3;i++){const an=i*2.094;hwave(e.x+Math.cos(an)*28,e.y,Math.cos(an)>=0?1:-1,560,2.3,e.tm,e,bossDamage(15),'#b58aff')}
   for(const sx of[-95,0,95])spawnZ(Math.max(3,G.wv||3),cl(e.x+sx,30,W-30),e.y,'n',e.tm);
   fx(e.x,cy,62,'#9b67ef',620);animeT('star',e.x,cy,'#e7d4ff',{r:130,d:.72});G.sh=Math.max(G.sh,16)
  }
  if(a.t>3.0)end(4.6)
 }
 else if(k=='thunder'){
  const fs=foes(e),n=bossProjectileCount(9,2,12);
  if(!a.go){a.go=1;for(let i=0;i<n;i++){const f=fs[i%Math.max(1,fs.length)]||t;if(!f)continue;const group=Math.floor(i/Math.max(1,fs.length)),offset=group===0?0:(R()-.5)*(group===1?150:260);HZ.push({k:'bolt',x:cl(f.x+offset,38,W-38),y:f.y,wt:.58+i*.19,t:0,tm:e.tm,src:e,dm:bossDamage(22),aid:null})}}
  e.tel={k:'orb',x:e.x,y:cy,p:Math.min(1,a.t/1.25),c:'#ff4d65'};
  if(a.t>1.45)e.tel=null;
  if(a.t>4.0)end(4.8)
 }
 else if(k=='overload'){
  e.tel={k:'orb',x:e.x,y:cy,p:Math.min(1,a.t/1.25),c:'#ff4d65'};
  if(a.t>=1.25&&!a.go){a.go=1;e.tel=null;const o=spiderEye(e,0),an=x=>Math.atan2(GY-o[1],x-o[0]);
   for(let i=0;i<5;i++){const sd=i%2?1:-1,x0=e.x+sd*(48+i*46),x1=e.x+sd*(760+i*115);HZ.push({k:'beam',org:()=>spiderEye(e,i),a0:an(x0),a1:an(x1),ang:an(x0),sweep:1,tm:e.tm,src:e,dm:bossDamage(12),wt:.38,dur:2.05,w:34,hit:[],tk:0,tick:.12,t:0,x:0,y:0})}
   for(let i=0;i<6;i++)spawnDrone(e.x,e.y-e.h*.6,e.tm,e,bossDamage(17),{vx:(i-2.5)*175,vy:-250-(i%2)*70,life:3.4,r:96});
   fx(e.x,cy,60,'#ff8a3c',650);G.sh=Math.max(G.sh,18)
  }
  if(a.t>3.7)end(4.7)
 }
}

/* ---------- мини-босс «Поглотитель» ---------- */
MINI.splice(1,0,{id:'absorber',n:'Поглотитель',c:'#9b5cff',sz:1.75,hp:700,sp:.5});
let SOUL=[];
function absorberAlive(){return ents.find(a=>a.mini=='absorber'&&a.hp>0)}
function spawnSoul(o){const ab=absorberAlive();if(!ab||o===ab||SOUL.length>44)return;SOUL.push({x:o.x,y:o.y-o.h*.6,vx:(R()-.5)*40,vy:-120-R()*50,t:0,heal:Math.max(1,Math.round(o.mh*.10)),to:ab,ph:R()*6,c:o.c||'#bfe3ff',trail:[]});if(S.soft!==1)fx(o.x,o.y-o.h*.5,6,'#d9ccff',120)}
function absorberTick(e,dt){e.abT=(e.abT??6)-dt;
 if(e.abT<=0&&!(e.abPull>0)){e.abPull=1.7;e.abT=11;TX.push({x:e.x,y:e.y-e.h-30,t:'ПОГЛОЩЕНИЕ!',l:1.2,c:'#d9b8ff',s:24});animeT('ring',e.x,e.y-e.h*.5,'#b48cff',{r:200,d:.8});animeT('lines',e.x,e.y-e.h*.5,'#d9b8ff',{r:170,d:.7,n:30})}
 if(e.abPull>0){e.abPull-=dt;for(const o of ents)if(o.hp>0&&o.tm!=e.tm&&!o.B&&Math.hypot(o.x-e.x,o.y-e.y)<480){o.vx+=(Math.sign(e.x-o.x)||1)*1250*dt;if(R()<dt*20)PT.push({x:o.x,y:o.y-o.h*.5,vx:(e.x-o.x)*.8,vy:-20,g:0,l:.4,c:'#c9a8ff',r:2.4})}
  if(e.abPull<=0){for(const o of ents)if(o.hp>0&&o.tm!=e.tm&&Math.hypot(o.x-e.x,o.y-o.h*.5-(e.y-e.h*.5))<130)hit(o,18,e,(Math.sign(o.x-e.x)||1)*420,0,1);fx(e.x,e.y-e.h*.5,36,'#9b5cff',460);G.sh=Math.max(G.sh,10);RG.push({x:e.x,y:e.y-e.h*.5,l:.4,big:1})}}}
function updSouls(dt){for(const s of SOUL){s.t+=dt;const ab=s.to;
  if(!ab||ab.hp<=0){s.vy-=80*dt;s.life=(s.life==null?1.1:s.life)-dt;s.x+=s.vx*dt;s.y+=s.vy*dt;continue}
  if(s.t<1.1){s.vy*=1-dt*1.7;s.vx*=1-dt*1.5;s.x+=Math.sin(s.t*7+s.ph)*22*dt}
  else{const dx=ab.x-s.x,dy=ab.y-ab.h*.6-s.y,d=Math.max(1,Math.hypot(dx,dy)),sp=(95+Math.min(75,(s.t-1.1)*50))*(ab.abPull>0?2.2:1);s.vx+=(dx/d*sp-s.vx)*Math.min(1,dt*2.6);s.vy+=(dy/d*sp-s.vy)*Math.min(1,dt*2.6)}
  s.x+=s.vx*dt;s.y+=s.vy*dt;s.trail.push(s.x,s.y);if(s.trail.length>16)s.trail.splice(0,2);
  if(Math.hypot(ab.x-s.x,ab.y-ab.h*.6-s.y)<38){ab.hp=Math.min(ab.mh,ab.hp+s.heal);TX.push({x:ab.x,y:ab.y-ab.h-8,t:'+'+s.heal,l:.7,c:'#d9b8ff'});fx(ab.x,ab.y-ab.h*.6,6,'#d9b8ff',160);s.dead=1;continue}
  for(const p of P)if(p.life>0&&p.tm!=ab.tm&&p.t!='h'&&Math.hypot(p.x-s.x,p.y-s.y)<17){if(p.t!='q')p.life=0;s.dead=1;fx(s.x,s.y,10,'#ffffff',200);TX.push({x:s.x,y:s.y-12,t:'ДУША РАЗВЕЯНА',l:.6,c:'#fff'});break}}
 SOUL=SOUL.filter(s=>!s.dead&&!(s.life<=0))}
function drawSouls(){for(const s of SOUL){const a=s.life!=null?Math.max(0,s.life):1;cx.save();cx.globalAlpha=a;
  if(s.trail.length>3){cx.globalCompositeOperation='lighter';cx.strokeStyle=s.c;cx.lineCap='round';for(let i=2;i<s.trail.length;i+=2){cx.globalAlpha=a*i/s.trail.length*.5;cx.lineWidth=2+i*.45;cx.beginPath();cx.moveTo(s.trail[i-2],s.trail[i-1]);cx.lineTo(s.trail[i],s.trail[i+1]);cx.stroke()}cx.globalAlpha=a}
  drawGlow(s.x,s.y,26,'#cfe0ff',.8*a);cx.globalCompositeOperation='source-over';cx.fillStyle='#f4f8ff';cx.beginPath();cx.ellipse(s.x,s.y,7,9,0,Math.PI,0);cx.lineTo(s.x+7,s.y+9);for(let i=0;i<3;i++)cx.quadraticCurveTo(s.x+4.5-i*4.6,s.y+4+Math.sin(G.t*9+i)*2,s.x+2.3-i*4.6,s.y+9);cx.closePath();cx.fill();cx.fillStyle='#4a3a7a';cx.beginPath();cx.arc(s.x-2.4,s.y-1,1.2,0,7);cx.arc(s.x+2.4,s.y-1,1.2,0,7);cx.fill();cx.restore()}}
function drawAbsorberAura(e){const T=G.t,x=e.x,y=e.y-e.h*.5;cx.save();cx.globalCompositeOperation='lighter';drawGlow(x,y,e.h*1.1,'#9b5cff',.35+.15*Math.sin(T*3)+(e.abPull>0?.3:0));cx.strokeStyle='#c9a8ff';cx.lineWidth=2;cx.globalAlpha=.6;for(let i=0;i<3;i++){const a=T*(1.3+i*.4)+i*2.1;cx.beginPath();cx.ellipse(x,y,e.h*.55+i*8,e.h*.3+i*4,a,0,4.2);cx.stroke()}
 if(e.abPull>0){cx.globalAlpha=.55;cx.lineWidth=3;for(let i=0;i<8;i++){const a=T*6+i*.785,r1=460-((T*500+i*70)%420);cx.beginPath();cx.moveTo(x+Math.cos(a)*r1,y+Math.sin(a)*r1*.6);cx.lineTo(x+Math.cos(a)*(r1-40),y+Math.sin(a)*(r1-40)*.6);cx.stroke()}}cx.restore()}

/* ---------- карта «Небесная станция» ---------- */
MP.push({n:'Небесная станция',g:['#040a22','#3f86ff'],h:'#14295e',d:'s',s:11,p:'#3b5078',t:'#9fe8ff',pl:[[40,540,150],[1090,540,150],[345,550,140],[795,550,140],[180,430,120],[980,430,120],[565,440,150],[40,320,110],[1130,320,110],[370,325,130],[780,325,130],[215,205,120],[945,205,120],[565,190,130]]});

/* ---------- раскладка платформ: ярусами «кирпичной кладкой» по всей ширине арены ----------
   ярус выше стоит над промежутками яруса ниже — на любую платформу можно допрыгнуть и с края, и из центра */
function bigMap(m){const seed=m.s||1,rnd=i=>{const v=Math.abs(Math.sin(seed*91.7+i*12.9898)*43758.5453);return v-Math.floor(v)};
 const TY=[852,706,560,414],WD=[250,235,220,205],U=W-240,n0=Math.max(5,Math.round(U/385)),pl=[];
 let prev=[];for(let i=0;i<n0;i++)prev.push(120+U*(i+.5)/n0);
 for(let t=0;t<4;t++){const cur=t==0?prev:prev.slice(1).map((c,i)=>(prev[i]+c)/2);
  cur.forEach((c,i)=>{const edge=i==0||i==cur.length-1;if(t>0&&!edge&&rnd(t*17+i)<.14)return;const w=WD[t]+Math.round((rnd(t*7+i)-.5)*40),y=TY[t]+Math.round((rnd(t*13+i)-.5)*14);pl.push([Math.round(c-w/2),y,w])});
  prev=cur}
 m.pl=pl}
