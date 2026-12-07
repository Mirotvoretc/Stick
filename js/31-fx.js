/* ===================================================================
   v3.2 — ЭФФЕКТЫ: рисованные «ударные кадры», дуги ударов, острые осколки,
   дым, угли, шоковые кольца, следы от взрывов, брызги, пыль, гильзы.
   Всё в одном лёгком пуле (F2) с лимитом по качеству графики.
   =================================================================== */
let F2=[],DC=[];
const fxQ2=()=>S.gfx==2?.4:(PERF.low&&S.gfx!=1)?.6:ents.length>30?.7:1;
const F2CAP=()=>S.gfx==2?80:(PERF.low&&S.gfx!=1)?120:ents.length>30?170:260;
const f2=o=>{if(F2.length>=F2CAP())F2.splice(0,8);o.t=0;F2.push(o)};
const jag=n=>{const a=[];for(let i=0;i<n;i++)a.push(.55+R()*.9);return a};
const hexOk=c=>typeof c=='string'&&c.length==7&&c[0]=='#'?c:'#ffffff';
const SMK=['#8d877d','#a39c90','#756f66','#b4ada0'];
const smokePuff=(x,y,r,a,vx,vy,gr,life,c)=>f2({k:'smoke',x,y,vx,vy,r,gr,a,life,c:c||SMK[R()*4|0]});

function fxImpact(x,y,dir,d,col){
 const q=fxQ2(),k=cl(d/38,.4,2.4);col=hexOk(col);
 f2({k:'star',x,y,r:12+15*k,life:.12+.03*k,rot:R()*6.28,c:col,spk:jag(9)});
 const n=Math.ceil((3+4*k)*q),b=dir>0?0:Math.PI;
 for(let i=0;i<n;i++){const a=b+(R()-.5)*(1.3+.5*k),v=240+R()*560*k;f2({k:'streak',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,g:420,life:.16+R()*.22,c:R()<.5?'#ffffff':col,w:1.6+R()*2.4})}
 if(d>=16)f2({k:'slash',x,y,ang:(dir>0?-.25:Math.PI+.25)+(R()-.5)*.8,r:26+20*k,life:.15,w:6+5*k,c:'#ffffff'});
 if(q>.5)smokePuff(x+(R()-.5)*8,y+6,4+3*k,.35,dir*(20+R()*40),-20-R()*30,16+10*k,.4+R()*.2);
 if(d>=30){f2({k:'ring',x,y,r0:6,r1:44+26*k,life:.26,c:col,w:3+k*2});f2({k:'flash',x,y,r:46+20*k,life:.18,c:col})}}
function fxBoom(x,y,r){
 const q=fxQ2(),big=cl(r/110,.5,2.5);
 f2({k:'flash',x,y,r:r*1.7,life:.28,c:'#ffd9a0'});f2({k:'flash',x,y,r:r*.8,life:.14,c:'#ffffff'});
 f2({k:'star',x,y,r:r*.55,life:.16,rot:R()*6.28,c:'#ffb35c',spk:jag(11)});
 f2({k:'ring',x,y,r0:r*.2,r1:r*1.15,life:.38,c:'#ffcf8a',w:5*big});
 if(y>GY-r){f2({k:'ring',x,y:GY-2,r0:r*.3,r1:r*1.5,life:.55,c:'#cbbfa8',w:4,flat:1})}
 const ns=Math.ceil((4+4*big)*q);for(let i=0;i<ns;i++){const a=-Math.PI/2+(R()-.5)*2.2;smokePuff(x+(R()-.5)*r*.5,y+(R()-.5)*r*.3,9+R()*10*big,.55,Math.cos(a)*(40+R()*90),Math.sin(a)*(60+R()*130),26+R()*30,.8+R()*.8,i%3?undefined:'#4a4540')}
 const nd=Math.ceil((7+6*big)*q);for(let i=0;i<nd;i++){const a=-Math.PI*(.1+R()*.8),v=180+R()*520*big;f2({k:'shard',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,rot:R()*6,vr:(R()-.5)*18,s:2+R()*3.4,c:['#3a342d','#6b5f50','#8a7a66','#ffb35c'][R()*4|0],bn:0,life:.9+R()*.7})}
 const ne=Math.ceil((9+5*big)*q);for(let i=0;i<ne;i++)f2({k:'ember',x:x+(R()-.5)*r,y:y+(R()-.5)*r*.4,vx:(R()-.5)*50,vy:-50-R()*110,s:5+R()*7,sd:R()*6,life:.8+R()*1.1,c:R()<.6?'#ff9a3c':'#ffd27a'});
 if(y>GY-r*.9){if(DC.length>14)DC.shift();DC.push({x:x+(R()-.5)*10,y:GY,w:r*(.8+R()*.4),t:0,life:9,cr:jag(7),sd:R()})}}
function fxDeath(o){
 const q=fxQ2(),big=o.B?2.6:(o.mini||o.sz>1.5)?1.6:1,col=hexOk(o.c),x=o.x,y=o.y-o.h*.55;
 f2({k:'flash',x,y,r:46*big,life:.2,c:col});f2({k:'ring',x,y,r0:8,r1:60*big,life:.32,c:col,w:3.5});
 const n=Math.ceil(11*big*q);for(let i=0;i<n;i++){const a=R()*6.28,v=140+R()*420*big;f2({k:'streak',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-120,g:700,life:.3+R()*.35,c:i%3?col:'#ffffff',w:2+R()*2.4})}
 const ns=Math.ceil(5*big*q);for(let i=0;i<ns;i++)f2({k:'shard',x:x+(R()-.5)*14,y:y+(R()-.5)*20,vx:(R()-.5)*300,vy:-80-R()*260,rot:R()*6,vr:(R()-.5)*16,s:2+R()*3,c:i%2?col:mix(col,0,.4),bn:0,life:1+R()*.6});
 smokePuff(x,y,10*big,.4,0,-30,24*big,.7,'#8d877d');
 for(let i=0;i<Math.ceil(3*q);i++)f2({k:'ember',x:x+(R()-.5)*10,y:y,vx:(R()-.5)*20,vy:-45-R()*40,s:4+R()*3,sd:R()*6,life:1.1+R()*.8,c:'#cfe8ff'})}
function fxLand(e,pv){const q=fxQ2(),k=cl(pv/700,.4,1.8),n=Math.ceil((3+3*k)*q);
 for(let i=0;i<n;i++){const s=i%2?1:-1;smokePuff(e.x+s*(4+R()*10),e.y-2,3+R()*3*k,.45,s*(40+R()*110*k),-10-R()*26,10+R()*10,.35+R()*.25)}
 if(pv>520||e.B){f2({k:'ring',x:e.x,y:e.y-2,r0:6,r1:30+40*k*(e.B?2:1),life:.4,c:'#cbbfa8',w:3,flat:1});if(e.B||e.sz>1.6){RG.push({x:e.x,y:e.y-4,l:.3});G.sh=Math.max(G.sh,e.B?7:3)}}}
function fxJump(e){const q=fxQ2();for(let i=0;i<Math.ceil(2*q);i++){const s=i?1:-1;smokePuff(e.x+s*5,e.y-1,2.6,.4,s*(24+R()*50),-6,8,.3)}}
function fxStep(e){smokePuff(e.x-Math.sign(e.vx)*8,e.y-1,1.8+R()*1.6,.32,-e.vx*.06,-14-R()*14,6+R()*6,.3+R()*.2)}
function fxMuzzle(e,x,y){const q=fxQ2();f2({k:'flash',x,y,r:15+R()*7,life:.07,c:'#ffd27a'});
 if(q>.5){for(let i=0;i<2;i++){const a=(e.f>0?0:Math.PI)+(R()-.5)*.5,v=300+R()*340;f2({k:'streak',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:0,life:.1+R()*.08,c:'#ffe9a8',w:1.6})}
  smokePuff(x+e.f*6,y,2.4,.22,e.f*30,-18,8,.35)}}
function fxCasing(e,y){f2({k:'shard',x:e.x,y:y+2,vx:-e.f*(40+R()*70),vy:-140-R()*80,rot:R()*6,vr:(R()-.5)*30,s:1.9,c:'#d8b25a',bn:0,life:1.1})}
function fxSplash(x,y,vy,w){const q=fxQ2(),k=cl(Math.abs(vy)/500,.5,1.8);
 f2({k:'ring',x,y,r0:4,r1:26+22*k,life:.45,c:'#dff3ff',w:2.4,flat:1});
 for(let i=0;i<Math.ceil((7+5*k)*q);i++){const a=-Math.PI/2+(R()-.5)*1.5,v=170+R()*330*k;f2({k:'streak',x:x+(R()-.5)*(w||20),y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:1100,life:.35+R()*.3,c:i%3?'#bfe3ff':'#ffffff',w:2+R()*1.6})}}

/* ---------- обновление и отрисовка пула ---------- */
function updF2(dt){
 for(const p of F2){p.t+=dt;
  switch(p.k){
   case 'smoke':p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=1-1.4*dt;p.vy*=1-1.1*dt;break;
   case 'shard':p.vy+=900*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot+=p.vr*dt;if(p.y>GY-1&&p.vy>0&&p.bn<2){p.y=GY-1;p.vy*=-.32;p.vx*=.6;p.vr*=.5;p.bn++}break;
   case 'streak':{const dr=Math.pow(.015,dt);p.vx*=dr;p.vy=p.vy*dr+(p.g||0)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}break;
   case 'ember':p.x+=(p.vx+Math.sin(p.t*7+p.sd)*22)*dt;p.y+=p.vy*dt;break}}
 F2=F2.filter(p=>p.t<p.life);
 if(DC.length){for(const d of DC)d.t+=dt;DC=DC.filter(d=>d.t<d.life)}}
function drawF2(){
 if(!F2.length)return;cx.save();cx.lineCap='round';
 for(const p of F2){const u=p.t/p.life,a=1-u;
  if(p.k=='smoke'){cx.globalAlpha=Math.max(0,p.a*a*a);cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,p.r+p.gr*p.t,0,7);cx.fill()}
  else if(p.k=='shard'){const c=Math.cos(p.rot)*p.s,s=Math.sin(p.rot)*p.s;cx.globalAlpha=Math.min(1,a*3);cx.fillStyle=p.c;cx.beginPath();cx.moveTo(p.x-c,p.y-s);cx.lineTo(p.x+c*1.4,p.y+s*1.4);cx.lineTo(p.x-s*.7+c*.2,p.y+c*.7+s*.2);cx.closePath();cx.fill()}
  else if(p.k=='ring'){const r=p.r0+(p.r1-p.r0)*(1-a*a);cx.globalAlpha=a*.85;cx.strokeStyle=p.c;cx.lineWidth=Math.max(.6,p.w*a);cx.beginPath();if(p.flat)cx.ellipse(p.x,p.y,r,r*.2,0,0,7);else cx.arc(p.x,p.y,r,0,7);cx.stroke()}
  else if(p.k=='star'){const n=p.spk.length,r=p.r*(.7+.5*u);cx.globalAlpha=Math.min(1,a*2.2);cx.beginPath();for(let i=0;i<n*2;i++){const an=p.rot+i*Math.PI/n,rd=i%2?r*.34:r*p.spk[i>>1];i?cx.lineTo(p.x+Math.cos(an)*rd,p.y+Math.sin(an)*rd):cx.moveTo(p.x+Math.cos(an)*rd,p.y+Math.sin(an)*rd)}cx.closePath();cx.fillStyle='#ffffff';cx.fill();cx.strokeStyle=p.c;cx.lineWidth=2;cx.stroke()}}
 cx.globalCompositeOperation='lighter';
 for(const p of F2){const u=p.t/p.life,a=1-u;
  if(p.k=='streak'){const l=.04;cx.globalAlpha=Math.min(1,a*2.4);cx.strokeStyle=p.c;cx.lineWidth=p.w*(.4+.6*a);cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(p.x-p.vx*l,p.y-p.vy*l);cx.stroke()}
  else if(p.k=='slash'){const n=9,r=p.r*(.85+.3*u),A0=p.ang-1.05,A1=p.ang+1.05;cx.globalAlpha=Math.min(1,a*2);cx.fillStyle=p.c;cx.beginPath();for(let i=0;i<=n;i++){const an=A0+(A1-A0)*i/n;i?cx.lineTo(p.x+Math.cos(an)*r,p.y+Math.sin(an)*r):cx.moveTo(p.x+Math.cos(an)*r,p.y+Math.sin(an)*r)}for(let i=n;i>=0;i--){const an=A0+(A1-A0)*i/n,rr=r-p.w*Math.sin(Math.PI*i/n)*(.4+.6*a);cx.lineTo(p.x+Math.cos(an)*rr,p.y+Math.sin(an)*rr)}cx.closePath();cx.fill()}
  else if(p.k=='ember'){cx.globalAlpha=a*(.55+.45*Math.sin(p.t*22+p.sd));cx.drawImage(glowSpr(p.c),p.x-p.s,p.y-p.s,p.s*2,p.s*2)}
  else if(p.k=='flash'){const r=p.r*(1+u*.35);cx.globalAlpha=a*a;cx.drawImage(glowSpr(p.c),p.x-r,p.y-r,r*2,r*2)}}
 cx.restore()}
function drawDecals(){
 for(const d of DC){const u=d.t/d.life,a=Math.min(1,(1-u)*2.2);cx.save();cx.globalAlpha=.38*a;cx.fillStyle='#050408';cx.beginPath();cx.ellipse(d.x,d.y+1,d.w,d.w*.16,0,0,7);cx.fill();
  cx.globalAlpha=.5*a;cx.strokeStyle='#050408';cx.lineWidth=1.6;cx.beginPath();for(let i=0;i<d.cr.length;i++){const s=i%2?1:-1,l=d.w*d.cr[i]*.9;cx.moveTo(d.x+s*d.w*.2,d.y);cx.lineTo(d.x+s*l*.6,d.y+3);cx.lineTo(d.x+s*l,d.y+1)}cx.stroke();
  if(d.t<1.6){cx.globalCompositeOperation='lighter';cx.globalAlpha=(1-d.t/1.6)*.5;cx.drawImage(glowSpr('#ff7a2a'),d.x-d.w,d.y-d.w*.3,d.w*2,d.w*.6)}cx.restore()}}

/* ---------- источники эффектов ---------- */
const _hit31=hit;
hit=function(o,d,s,...r){const h0=o?o.hp:0;_hit31(o,d,s,...r);
 if(!o||G.demo&&false||o.hp>=h0||o.bat>0)return;const dm=h0-o.hp;
 if(o._ft>G.t&&dm<20)return;o._ft=G.t+.045;
 const kx=r[0],dir=kx?Math.sign(kx):(s&&s.x!=null?Math.sign(o.x-s.x):-(o.f||1))||1,wc=s&&WP[s.wp]&&WP[s.wp].c?WP[s.wp].c:'#ffe9a8';
 fxImpact(o.x+(R()-.5)*10,o.y-o.h*(.45+R()*.3),dir,dm,wc);
 if(dm>=28&&s&&s.pi!=null)G.hs=Math.max(G.hs||0,Math.min(.05,dm/950))};
const _die31=die;
die=function(o){const was=o.hp>0||!o._dx;const k=!o._dx;_die31(o);if(k&&o.hp<=0&&!o._dx&&!o.cl){o._dx=1;fxDeath(o)}};
const _ba31=blastArea;
blastArea=function(x,y,r,...a){const res=_ba31(x,y,r,...a);fxBoom(x,y,r);return res};
const _ei31=eventImpact;
eventImpact=function(ev,x,d,r){_ei31(ev,x,d,r);fxBoom(x,GY-10,r*.9)};
const _nr31=nextRound;
nextRound=function(){F2=[];DC=[];_nr31()};
const _ut31=updTurrets;
updTurrets=function(dt){_ut31(dt);updF2(dt)};
const _decor32=decor;
decor=function(){_decor32();if(DC.length)drawDecals()};
/* следы снарядов и эффекты поверх бойцов */
const _dk31=drawKiller;
drawKiller=function(){_dk31();
 if(S.gfx!=2&&P.length){cx.save();cx.globalCompositeOperation='lighter';cx.lineCap='round';
  for(const p of P){if(!(p.life>0)||!p.col||p.col.length!=7)continue;const sp=Math.hypot(p.vx,p.vy);if(sp<520)continue;const l=Math.min(70,sp*.045),k=l/sp;
   cx.globalAlpha=.4;cx.strokeStyle=p.col;cx.lineWidth=3.2;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(p.x-p.vx*k,p.y-p.vy*k);cx.stroke();
   cx.globalAlpha=.55;cx.strokeStyle='#ffffff';cx.lineWidth=1;cx.stroke()}cx.restore()}
 drawF2()};

/* ---------- детали бойцов: аксессуары классов и аура ярости ---------- */
const ACC={'Некромант':1,'Бард':1,'Штурмовик':1,'Инженер':1,'Медик':1,'Берсерк':1,'Дуэлянт':1};
const _drawE31=drawE;
drawE=function(e){_drawE31(e);
 if(e.hp<=0||e.B||e.bat>0||e.z)return;const c=CH[e.ch];if(!c||!ACC[c.n]||e.cl)return;
 const s=e.sz||1,bob=e.og&&Math.abs(e.vx)>30?Math.abs(Math.sin(e.ph))*1.5*.6:0,hy=-53-bob;
 cx.save();cx.translate(e.x,e.y);cx.scale(e.f*s,s);cx.lineCap=cx.lineJoin='round';
 switch(c.n){
  case 'Некромант':{cx.fillStyle='#1b1230';cx.strokeStyle='#0b0d17';cx.lineWidth=2;cx.beginPath();cx.arc(0,hy-1,10.5,Math.PI*1.02,Math.PI*1.98);cx.lineTo(8,hy-3);cx.quadraticCurveTo(0,hy-7,-8,hy-3);cx.closePath();cx.fill();cx.stroke();
   cx.globalCompositeOperation='lighter';cx.fillStyle='#9bffd0';const bl=.65+.35*Math.sin(G.t*4+e.x);cx.globalAlpha=bl;cx.beginPath();cx.arc(3.6,hy+1,1.7,0,7);cx.arc(-1.6,hy+1,1.7,0,7);cx.fill();cx.drawImage(glowSpr('#7fe0c0'),-6,hy-8,18,18);break}
  case 'Бард':{cx.strokeStyle='#ffd166';cx.lineWidth=2.4;cx.beginPath();cx.arc(0,hy+1,9.2,Math.PI*1.05,Math.PI*1.95);cx.stroke();cx.fillStyle='#ff6a8a';cx.beginPath();cx.arc(-9,hy+3,3,0,7);cx.arc(9,hy+3,3,0,7);cx.fill();cx.strokeStyle='#0b0d17';cx.lineWidth=1;cx.stroke();
   if(e.bd||e.bf){cx.font='bold 10px sans-serif';cx.fillStyle='#ffd166';cx.globalAlpha=.85;const y=hy-16-Math.sin(G.t*5)*3;cx.fillText('♪',8,y)}break}
  case 'Штурмовик':{cx.fillStyle='#4a5a43';cx.strokeStyle='#0b0d17';cx.lineWidth=1.8;cx.beginPath();cx.arc(0,hy-.5,10.2,Math.PI,2*Math.PI);cx.lineTo(10.5,hy+1.5);cx.lineTo(-10.5,hy+1.5);cx.closePath();cx.fill();cx.stroke();cx.fillStyle='#7d8f72';cx.fillRect(-8,hy-6,16,2);break}
  case 'Инженер':{cx.fillStyle='#ffb347';cx.strokeStyle='#0b0d17';cx.lineWidth=1.6;cx.beginPath();cx.arc(3.6,hy+.5,3.6,0,7);cx.arc(-2.4,hy+.5,3.6,0,7);cx.fill();cx.stroke();cx.strokeStyle='#3b2a1a';cx.lineWidth=2;cx.beginPath();cx.moveTo(-10,hy+1);cx.lineTo(10,hy+1);cx.stroke();cx.globalCompositeOperation='lighter';cx.globalAlpha=.4;cx.fillStyle='#fff3b0';cx.beginPath();cx.arc(4.6,hy-.5,1.4,0,7);cx.fill();break}
  case 'Медик':{cx.fillStyle='#fff';cx.strokeStyle='#0b0d17';cx.lineWidth=1.4;cx.fillRect(-9.5,hy-5,19,3.4);cx.strokeRect(-9.5,hy-5,19,3.4);cx.fillStyle='#e23b4b';cx.fillRect(-1,hy-9,2.4,8.4);cx.fillRect(-4,hy-6.4,8.4,2.4);break}
  case 'Берсерк':if(e.rg){cx.globalCompositeOperation='lighter';cx.globalAlpha=.7;cx.fillStyle='#ff4a3a';cx.beginPath();cx.arc(3.8,hy+1,1.9,0,7);cx.arc(-1.8,hy+1,1.9,0,7);cx.fill();cx.drawImage(glowSpr('#ff4a3a'),-14,hy-14,28,28);
   if(R()<.3)smokePuff(e.x+(R()-.5)*8*s,e.y-60*s,2.4,.25,0,-40,10,.5,'#ff8a6a')}break;
  case 'Дуэлянт':{cx.strokeStyle='#e9eefc';cx.lineWidth=2;cx.beginPath();cx.moveTo(-9,hy+2);cx.quadraticCurveTo(-18,hy+5+Math.sin(G.t*6)*1.5,-24,hy+2+Math.sin(G.t*6+1)*2);cx.stroke();break}}
 cx.restore()};
