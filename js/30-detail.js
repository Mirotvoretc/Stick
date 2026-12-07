/* ===================================================================
   v3.1 — ДЕТАЛИЗАЦИЯ: тени, пыль, гильзы, вспышки, атмосфера карт,
   ауры и следы боссов, лёгкие эффекты для Плотины и Парка
   =================================================================== */
const CASING=new Set(['pistol','ak','dual','shot','mini','snip','xbow0']);
const _fire30=fire;
fire=function(e,...a){const n0=P.length,r=_fire30(e,...a);
 try{if(P.length>n0&&e.wp!='fist'&&S.gfx!=2){const x=e.x+e.f*30,y=e.y-e.h*.56;
   fxMuzzle(e,x,y);
   if(CASING.has(e.wp)&&R()<.8)fxCasing(e,y)}}catch(x){}
 return r};
/* пыль при приземлении и беге, шаги боссов */
function detailTick(dt){
 for(const e of ents){if(e.hp<=0)continue;const pv=e._pvy||0;
  if(e.og&&pv>380&&!e.cl)fxLand(e,pv);
  if(e._pg&&!e.og&&e.vy<-250&&!e.cl)fxJump(e);e._pg=e.og;
  if(M.s==12&&G.fld){const w=e.wet?1:0;if(w!=(e._pw||0)){fxSplash(e.x,waterY(),e.vy,e.w)}e._pw=w}
  e._pvy=e.og?0:e.vy;
  if(e.og&&Math.abs(e.vx)>180&&R()<dt*(e.B?7:4)*fxQ2())fxStep(e);
  if(e.B&&e.hp>0&&R()<dt*5)PT.push({x:e.x+(R()-.5)*e.w,y:e.y-e.h*R(),vx:(R()-.5)*20,vy:-30,g:-10,l:.9,c:e.c||'#a24dff',r:2+R()*2})}
 /* атмосфера карт */
 const t=G.t,s=M&&M.s;
 if(s==12&&R()<dt*4)PT.push({x:R()*W,y:H*.28+R()*H*.4,vx:6,vy:8,g:0,l:3,c:'#dff3ff',r:1.5});
 if(s==13&&R()<dt*5)PT.push({x:R()*W,y:-10,vx:(R()-.5)*30,vy:70+R()*40,g:0,l:7,c:['#ff5a8a','#ffd23f','#3ec1ff','#7be04a'][R()*4|0],r:2.4});
 if(s==12&&G.fld&&G.fld.lvl>2&&R()<dt*14){const wy=GY-G.fld.lvl;PT.push({x:R()*W,y:wy+2,vx:(R()-.5)*30,vy:-50-R()*40,g:260,l:.5,c:'#e8f8ff',r:1.8})}}
const _ut30=updTurrets;
updTurrets=function(dt){_ut30(dt);detailTick(dt)};
/* мягкие тени под всеми бойцами + свет в тумане — до отрисовки сущностей */
const _decor30=decor;
decor=function(){_decor30();
 if(S.gfx==2)return;cx.save();
 for(const e of ents){if(e.hp<=0&&!(e.dd>0)||e.bat>0)continue;const a=cl(1-Math.max(0,GY-e.y)/420,.15,.55),w=e.w*(e.B?1.6:1.05)*(e.sz>1.5?1.2:1);
  cx.globalAlpha=a*(e.hp>0?1:.5);cx.fillStyle='#000';cx.beginPath();cx.ellipse(e.x,e.y+1,w,Math.max(3,w*.2),0,0,7);cx.fill()}
 cx.restore()};
/* дрейфующие лучи (спрайт кэшируется — без градиентов в кадре) */
const RAYC={};
function raySpr(col){let c=RAYC[col];if(c)return c;c=document.createElement('canvas');c.width=128;c.height=512;const x=c.getContext('2d'),g=x.createLinearGradient(0,0,0,512);g.addColorStop(0,col);g.addColorStop(1,col+'00');x.fillStyle=g;x.beginPath();x.moveTo(44,0);x.lineTo(84,0);x.lineTo(128,512);x.lineTo(0,512);x.closePath();x.fill();return RAYC[col]=c}
const _decor31=decor;
decor=function(){_decor31();const t=G.t,s=M&&M.s;if(S.gfx==2||(s!=12&&s!=13))return;
 cx.save();cx.globalCompositeOperation='lighter';
 if(s==12){const sp=raySpr('#ffe9a8');for(let i=0;i<5;i++){cx.globalAlpha=.16+.05*Math.sin(t*.6+i*1.7);cx.drawImage(sp,W*(.1+i*.2)+Math.sin(t*.25+i)*60-90,H*.2,180,GY-H*.2)}}
 else{const sp=raySpr('#ffc8f0');for(let i=0;i<3;i++){cx.globalAlpha=.12+.07*Math.sin(t*1.7+i*2);cx.drawImage(sp,W*(.2+i*.3)+(i-1)*Math.sin(t*.3+i)*80-110,0,220,GY)}}
 cx.restore()};
/* аура и «шаг» боссов поверх сцены */
const _dk30=drawKiller;
drawKiller=function(){_dk30();if(S.gfx==2)return;
 for(const e of ents){if(!e.B||e.hp<=0)continue;drawGlow(e.x,e.y-e.h*.5,e.w*1.7+8*Math.sin(G.t*3),(e.c&&e.c.length==7)?e.c:'#a24dff',.22)}};
