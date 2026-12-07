/* ===================================================================
   v3.0 — НОВЫЕ КАРТЫ: ПЛОТИНА (поднимающаяся вода) и ПАРК АТТРАКЦИОНОВ
   (колесо обозрения — движущиеся платформы)
   =================================================================== */
MP.push({n:'Плотина',g:['#0e1a2b','#5f7a93'],h:'#26394d',d:'d',s:12,p:'#3d4a58',t:'#bfe3ff',pl:[[60,540,150],[1070,540,150],[345,560,140],[795,560,140],[180,430,120],[980,430,120],[565,440,150],[60,320,110],[1110,320,110],[370,325,130],[780,325,130],[565,200,130]]});
MP.push({n:'Парк аттракционов',g:['#1a0f3a','#d9569e'],h:'#3a1c5e',d:'p',s:13,p:'#4b2a6b',t:'#ffd3f0',pl:[[40,540,140],[1100,540,140],[300,560,130],[850,560,130],[160,420,120],[1000,420,120],[40,300,110],[1130,300,110],[330,300,120],[830,300,120]]});
const MAP_DAM=MP.length-2,MAP_PARK=MP.length-1;
MAP_EVENTS[MAP_DAM]={type:'rockfall',name:'Обвал плотины',c:'#b9c4cf'};
MAP_EVENTS[MAP_PARK]={type:'meteor',name:'Падающие звёзды',c:'#ffd3f0'};
const _bm0=bigMap;
bigMap=function(m){_bm0(m);if(m.s==13)m.pl=m.pl.filter(p=>p[1]>800||Math.abs(p[0]+p[2]/2-W/2)>470)};
const _lS0=loadS;
loadS=function(){_lS0();try{if(!localStorage.getItem('sa_maps30')){localStorage.setItem('sa_maps30','1');for(const i of[MAP_DAM,MAP_PARK])if(!S.maps.includes(i))S.maps.push(i)}}catch(e){}};

/* ---------- фоны ---------- */
const _bgSky0=bgSky;
bgSky=function(c,s,q,Z){
 if(s==12){bgStars(c,30,q,H*.25,.5);gdot(c,W*.82,H*.14,160,'#cfe8ff',90);c.fillStyle='#eaf4ff';c.beginPath();c.arc(W*.82,H*.14,34,0,7);c.fill();return}
 if(s==13){bgStars(c,120,q,H*.55,.9);gdot(c,W*.2,H*.18,260,'#ffb3e6',110);c.fillStyle='#fff0fa';c.beginPath();c.arc(W*.2,H*.18,40,0,7);c.fill();return}
 return _bgSky0(c,s,q,Z)};
const _bgScene0=bgScene;
bgScene=function(c,s,q,Z){
 if(s==12){const top=H*.30;let g=c.createLinearGradient(0,top,0,GY);g.addColorStop(0,'#78879a');g.addColorStop(1,'#46525f');c.fillStyle=g;c.fillRect(0,top,W,GY-top);
  c.strokeStyle='#00000030';c.lineWidth=2;for(let x=0;x<W;x+=150*Z){c.beginPath();c.moveTo(x,top);c.lineTo(x,GY);c.stroke()}for(let y=top+60;y<GY;y+=70){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}
  c.fillStyle='#2d3742';c.fillRect(0,top-18,W,18);c.fillStyle='#9fb0c2';for(let x=0;x<W;x+=40)c.fillRect(x,top-46,3,28);c.fillRect(0,top-48,W,3);
  for(let x=200*Z;x<W;x+=520*Z){gdot(c,x,top-30,110,'#ffe9a8',150);c.fillStyle='#ffe9a8';c.beginPath();c.arc(x,top-30,6,0,7);c.fill()}
  for(let i=0,x=W*.1;x<W;i++,x+=W*.16){c.fillStyle='#10171f';c.fillRect(x,top+90,110*Z,GY-top-190);c.fillStyle='#1c2733';c.fillRect(x-8,top+84,126*Z,14);c.fillRect(x-8,GY-106,126*Z,14);
   c.fillStyle='#cfe6ff1a';c.fillRect(x+10,top+110,90*Z,GY-top-230)}
  c.fillStyle='#5f6d7c';c.fillRect(0,GY-26,W,26);return}
 if(s==13){
  for(let x=-40,i=0;x<W;x+=210*Z,i++){const h=(150+q(i)*120)*Z,w=170*Z,cl2=['#ff5a8a','#ffd23f','#3ec1ff','#7be04a'][i%4];
   c.fillStyle='#1b0f2e';c.beginPath();c.moveTo(x,GY);c.lineTo(x,GY-h);c.lineTo(x+w/2,GY-h-70*Z);c.lineTo(x+w,GY-h);c.lineTo(x+w,GY);c.fill();
   c.fillStyle=cl2+'66';for(let k=0;k<6;k++){c.beginPath();c.moveTo(x+k*w/6,GY-h);c.lineTo(x+(k+.5)*w/6,GY-h-70*Z);c.lineTo(x+(k+1)*w/6,GY-h);c.fill()}
   c.fillStyle=cl2;c.fillRect(x+w/2-2,GY-h-100*Z,3,30*Z)}
  c.strokeStyle='#2a1747';c.lineWidth=7;c.beginPath();for(let x=0;x<=W;x+=14)c.lineTo(x,GY-300*Z-Math.sin(x*.006/Z)*120*Z-Math.sin(x*.017/Z)*30*Z);c.stroke();
  c.lineWidth=2;for(let x=60;x<W;x+=130*Z){const y=GY-300*Z-Math.sin(x*.006/Z)*120*Z-Math.sin(x*.017/Z)*30*Z;c.beginPath();c.moveTo(x,y);c.lineTo(x,GY);c.stroke()}
  for(let r=0;r<3;r++){c.strokeStyle='#ffe9a8';c.lineWidth=1.5;c.beginPath();for(let x=0;x<=W;x+=20){const y=GY-60*Z-r*14*Z+Math.sin(x*.02+r)*10*Z;c.lineTo(x,y)}c.stroke();for(let x=0;x<W;x+=60*Z){const y=GY-60*Z-r*14*Z+Math.sin(x*.02+r)*10*Z;gdot(c,x,y,12,['#ff5a8a','#ffd23f','#3ec1ff'][(x/60|0)%3],200)}}
  return}
 return _bgScene0(c,s,q,Z)};

/* ---------- Плотина: прилив ---------- */
const FLOOD_LV=[170,300,430,540];
function floodInit(){G.fld={lvl:0,state:'idle',t:16+R()*8,tgt:0,warn:0}}
function waterY(){return G.fld?GY-G.fld.lvl:GY+9999}
function mapTick(dt){
 if(M.s==12&&G.fld){const F=G.fld;
  if(F.state=='idle'){F.t-=dt;if(F.t<=0){F.state='warn';F.t=2.4;F.tgt=FLOOD_LV[R()*FLOOD_LV.length|0];cutIn('ПЛОТИНА ПРОРВАНА!','ВОДА ПОДНИМАЕТСЯ — УХОДИ ВЫШЕ','#6ac8ff')}}
  else if(F.state=='warn'){F.t-=dt;G.sh=Math.max(G.sh,2);if(F.t<=0){F.state='rise'}}
  else if(F.state=='rise'){F.lvl=Math.min(F.tgt,F.lvl+F.tgt/8*dt);if(F.lvl>=F.tgt){F.state='hold';F.t=6}}
  else if(F.state=='hold'){F.t-=dt;if(F.t<=0)F.state='fall'}
  else if(F.state=='fall'){F.lvl=Math.max(0,F.lvl-70*dt);if(F.lvl<=0){F.state='idle';F.t=20+R()*8}}
  const wy=waterY();
  for(const e of ents){e.wet=0;if(e.hp<=0||F.lvl<=2)continue;if(e.y>wy+6){e.wet=1;if(!e.B){dot(e,(e.z?5:8)*dt,'#7ad0ff');if(R()<dt*8)PT.push({x:e.x+(R()-.5)*14,y:e.y-R()*e.h,vx:0,vy:-60,g:-30,l:.7,c:'#bfe8ff',r:2.4})}else dot(e,e.mh*.004*dt*60/60,'#7ad0ff')}}}
 if(M.s==13)wheelTick(dt)}
const _upd0=upd;
upd=function(e,dt){if(M.s==12&&e.wet&&e.hp>0){e.vy-=1050*dt;if(e.in&&(e.in.j||(!e.pi&&!e.B)))e.vy=Math.min(e.vy,-330);if(e.vy>260)e.vy=260;if(!e.pi&&e.in&&!e.B)e.in.j=1}_upd0(e,dt)};

/* ---------- Парк: колесо обозрения ---------- */
const WHEEL={n:8,R:290,sp:.2,w:100};
function wheelC(){return{x:W/2,y:GY-410}}
function wheelInit(){const c=wheelC();G.wh=0;for(let i=0;i<WHEEL.n;i++)DY.pl.push({solid:1,dx:0,dy:0,h:17,x:c.x-WHEEL.w/2,y:c.y+WHEEL.R,w:WHEEL.w,x0:c.x,y0:c.y,k:'wheel',gi:i})}
function wheelTick(dt){const c=wheelC();G.wh=(G.wh||0)+WHEEL.sp*dt;
 for(const p of DY.pl){if(p.k!='wheel')continue;const a=G.wh+p.gi*6.2832/WHEEL.n,nx=c.x+Math.cos(a)*WHEEL.R-WHEEL.w/2,ny=c.y+Math.sin(a)*WHEEL.R;p.dx=nx-p.x;p.dy=ny-p.y;p.x=nx;p.y=ny}}
const _bix0=buildIX;
buildIX=function(){_bix0();G.fld=null;G.cpf=[];if(M.s==12)floodInit();if(M.s==13)wheelInit()};

/* ---------- отрисовка поверх сцены ---------- */
function drawMapFront(){
 if(M.s==13)drawWheel();
 if(M.s==12&&G.fld){const F=G.fld,wy=waterY(),t=G.t;
  if(F.state=='warn'){cx.save();cx.globalAlpha=.10+.1*Math.abs(Math.sin(t*9));cx.fillStyle='#ff3b3b';cx.fillRect(0,0,W,GY);cx.restore()}
  if(F.lvl>2){cx.save();cx.fillStyle='rgba(62,150,230,.42)';cx.beginPath();cx.moveTo(0,H);cx.lineTo(0,wy);for(let x=0;x<=W;x+=24)cx.lineTo(x,wy+Math.sin(x*.03+t*3)*5+Math.sin(x*.011-t*2)*4);cx.lineTo(W,H);cx.closePath();cx.fill();
   cx.strokeStyle='rgba(220,245,255,.8)';cx.lineWidth=3;cx.beginPath();for(let x=0;x<=W;x+=24){const y=wy+Math.sin(x*.03+t*3)*5+Math.sin(x*.011-t*2)*4;x?cx.lineTo(x,y):cx.moveTo(x,y)}cx.stroke();cx.restore()}}}
function drawWheel(){const c=wheelC(),a0=G.wh||0;cx.save();cx.lineCap='round';
 cx.strokeStyle='#ffd3f0';cx.lineWidth=6;cx.globalAlpha=.85;cx.beginPath();cx.arc(c.x,c.y,WHEEL.R,0,7);cx.stroke();cx.beginPath();cx.arc(c.x,c.y,WHEEL.R*.62,0,7);cx.lineWidth=3;cx.stroke();
 cx.lineWidth=3;for(let i=0;i<WHEEL.n;i++){const a=a0+i*6.2832/WHEEL.n;cx.beginPath();cx.moveTo(c.x,c.y);cx.lineTo(c.x+Math.cos(a)*WHEEL.R,c.y+Math.sin(a)*WHEEL.R);cx.stroke()}
 cx.fillStyle='#ff5a8a';cx.beginPath();cx.arc(c.x,c.y,22,0,7);cx.fill();cx.strokeStyle='#17141c';cx.lineWidth=3;cx.stroke();
 cx.strokeStyle='#ffd3f0';cx.lineWidth=7;cx.beginPath();cx.moveTo(c.x,c.y);cx.lineTo(c.x-150,GY);cx.moveTo(c.x,c.y);cx.lineTo(c.x+150,GY);cx.stroke();
 for(let i=0;i<WHEEL.n*3;i++){const a=a0+i*6.2832/(WHEEL.n*3);cx.fillStyle=['#ff5a8a','#ffd23f','#3ec1ff'][i%3];cx.globalAlpha=.9;cx.beginPath();cx.arc(c.x+Math.cos(a)*WHEEL.R,c.y+Math.sin(a)*WHEEL.R,4.5,0,7);cx.fill()}
 cx.globalAlpha=1;for(const p of DY.pl){if(p.k!='wheel')continue;const col=['#ff5a8a','#ffd23f','#3ec1ff','#7be04a'][p.gi%4];
  cx.strokeStyle='#ffd3f0';cx.lineWidth=2;cx.beginPath();cx.moveTo(p.x+p.w/2,p.y-70);cx.lineTo(p.x+6,p.y);cx.moveTo(p.x+p.w/2,p.y-70);cx.lineTo(p.x+p.w-6,p.y);cx.stroke();
  cx.fillStyle=col;cx.strokeStyle='#17141c';cx.lineWidth=3;cx.fillRect(p.x,p.y,p.w,17);cx.strokeRect(p.x,p.y,p.w,17);cx.fillStyle='#ffffff55';cx.fillRect(p.x+4,p.y+3,p.w-8,4)}
 cx.restore()}
/* фейерверк и водопады — лёгкая анимация фона */
const _decor0=decor;
decor=function(){_decor0();const t=G.t;
 if(M.s==13){cx.save();cx.globalCompositeOperation='lighter';for(let k=0;k<4;k++){const per=4.2,ph=(t+k*1.3)%per,bx=W*(.16+k*.22+Math.sin(k*5.1)*.04),by=H*(.12+.07*((k*3)%3));if(ph<1.6){const r=ph*90;cx.strokeStyle=['#ff6aa8','#ffe36a','#6ad8ff','#a6ff7a'][k];cx.globalAlpha=1-ph/1.6;cx.lineWidth=2.2;for(let i=0;i<18;i++){const a=i*.349;cx.beginPath();cx.moveTo(bx+Math.cos(a)*r*.7,by+Math.sin(a)*r*.7+ph*ph*16);cx.lineTo(bx+Math.cos(a)*r,by+Math.sin(a)*r+ph*ph*16);cx.stroke()}}}cx.restore()}
 if(M.s==12){cx.save();cx.globalAlpha=.35;cx.strokeStyle='#e3f4ff';cx.lineWidth=2;const top=H*.30;for(let i=0,x=W*.1;x<W;i++,x+=W*.16){for(let k=0;k<6;k++){const xx=x+14+k*16,off=((t*140+k*47+i*31)%140);cx.beginPath();cx.moveTo(xx,H*.30+120+off);cx.lineTo(xx,H*.30+150+off);cx.stroke()}}cx.restore()}};
