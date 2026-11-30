function sa34PrepareMapFalling(ev){
 if(!ev||!Array.isArray(ev.sites))return;
 if(ev.type==='meteor')ev.list=ev.sites.map((x,i)=>({x,y:-160,d:i*.55,vy:300,done:0,hp:5}));
 else if(ev.type==='rockfall'){
  const list=[];
  for(const x of ev.sites)for(let i=0;i<2;i++)list.push({x:cl(x+(R()-.5)*260,70,W-70),y:-140-R()*220,d:i*.35+R()*.3,vy:200,done:0});
  ev.list=list;
 }
}
function sa34MapFallingStep(ev,m,oldY,newY,type){
 const meteor=type==='meteor',kind=meteor?'meteor':'eventRock',half=meteor?46:28,h={kind,x:m.x,y:newY,half,up:half,down:half,tm:null,src:null,dm:meteor?26:18,c:ev.c||'#ff9a55'},c=sa34FindFallingContact(h,oldY,newY,m.oldX??m.x,m.x);
 if(c){m.done=1;m.impactX=c.x;m.impactY=c.y;m.impactType=c.type;m.gl=1.6;if(c.type==='wall'||c.type==='turret'){sa34FallingDamageStructure(h,c);return 1}eventImpact(ev,c.x,h.dm,meteor?130:88,c.y,meteor?2.8:0);return 1}
 const floorY=sa34FallingLandingY(m.x,oldY);if(newY>=floorY-half){const y=floorY-half;m.done=1;m.impactX=m.x;m.impactY=y;m.impactType='ground';m.gl=1.6;eventImpact(ev,m.x,h.dm,meteor?130:88,floorY-8,meteor?2.8:0);return 1}return 0;
}
function mapMeteorStrike(ev,m,oldY,newY){return sa34MapFallingStep(ev,m,oldY,newY,'meteor')}
function sa34FallingLandingY(x,fromY=-Infinity){let y=GY;for(const p of M.pl)if(x>=p[0]&&x<=p[0]+p[2]&&p[1]>=fromY-2&&p[1]<y)y=p[1];if(typeof DY!=='undefined'&&DY.pl)for(const p of DY.pl)if(p.solid&&x>=p.x&&x<=p.x+p.w&&p.y>=fromY-2&&p.y<y)y=p.y;return y}
function sa34FallingPropStep(o,oldX,oldY,newX,newY){
 if(!o||!o.fell||o._sa34FallHit||newY<=oldY)return 0;const h={kind:'prop',x:newX,y:newY,half:(o.w||32)*.5,up:(o.h||40)*.5,down:(o.h||40)*.5,tm:o.tm,src:o.src||null,dm:o.k==='cryo'?16:o.k==='gen'?20:24},c=sa34FindFallingContact(h,oldY,newY,oldX,newX);
 if(!c||c.type==='platform')return 0;o._sa34FallHit=1;o.fell=0;o.y=c.y;o.vy=-Math.max(70,Math.abs(o.vy)*.22);o.vx+=(Math.sign(newX-oldX)||0)*45;
 if(c.type==='wall'||c.type==='turret'){sa34FallingDamageStructure(h,c);return 1}
 if(c.type==='entity'){const e=c.o,dir=Math.sign(e.x-c.x)||1;hit(e,h.dm,h.src,dir*170,0,1,o.aid);fx(c.x,c.y,14,o.k==='cryo'?'#bfeaff':'#d5bb91',280);G.sh=Math.max(G.sh,4);return 1}return 0;
}
function blockEnemyProjectile(p,oldX,oldY){
 if(p.t==='h')return false;let best=null;
 for(const w of WALLS){if(w.hp<=0||w.tm===p.tm)continue;const t=sa34SegmentAabb(oldX,oldY,p.x,p.y,w.x-102,w.y-8,w.x+102,w.bottom+8);if(t!=null&&(!best||t<best.t))best={w,t}}
 if(!best)return false;const entityContact=sa34FindProjectileEntityContact(p,oldX,oldY,p.x,p.y);if(entityContact&&entityContact.t<best.t)return false;const x=oldX+(p.x-oldX)*best.t,y=oldY+(p.y-oldY)*best.t;p.x=x;p.y=y;const heavy=p.t==='g'||p.big;p._sa34Impact=1;if(heavy)p._sa34DirectStructure=best.w;wallHurt(best.w,heavy?Math.max(14,(p.dm||20)*.85):(p.t==='r'||p.t==='z'?3:1));p.life=0;fx(x,y,heavy?18:8,heavy?'#ffb45e':'#9cecff',heavy?300:190);return true;
}
function sa34SweepGravityProjectile(p,oldX,oldY,newX,newY){
 if(!p||p.vy<=0||!(p.t==='g'||p.big))return false;
 const rad=p.big?13:Math.max(7,p.r||8);let best=null;
 const offer=(type,o,t,rank,y)=>{if(t==null)return;if(!best||t<best.t-1e-7||(Math.abs(t-best.t)<1e-7&&rank<best.rank))best={type,o,t,rank,y}};
 for(const w of WALLS){if(w.hp<=0||w.tm===p.tm)continue;const q=sa34SegmentAabb(oldX,oldY,newX,newY,w.x-102-rad,w.y-8-rad,w.x+102+rad,w.bottom+8+rad);offer('wall',w,q,0,oldY+(newY-oldY)*q)}
 for(const t of TUR){if(t.hp<=0||t.tm===p.tm)continue;const half=(t.w||34)*.5+rad,top=t.y-Math.max(44,t.h||0)-rad,bottom=t.y+5+rad,q=sa34SegmentAabb(oldX,oldY,newX,newY,t.x-half,top,t.x+half,bottom);offer('turret',t,q,1,oldY+(newY-oldY)*q)}
 for(const e of ents){if(e.hp<=0||e.tm===p.tm||e.bat>0)continue;const half=(e.w||30)*.5+rad,q=sa34SegmentAabb(oldX,oldY,newX,newY,e.x-half,e.y-e.h-rad,e.x+half,e.y+rad);offer('entity',e,q,2,oldY+(newY-oldY)*q)}
 const dy=newY-oldY;if(dy>0){const add=(o,x,y,w)=>{const line=y-rad;if(oldY>line+1||newY<line-1)return;const q=(line-oldY)/dy;if(q<0||q>1)return;const xAt=oldX+(newX-oldX)*q;if(xAt>=x-rad&&xAt<=x+w+rad)offer('platform',o,q,3,line)};for(const q of M.pl)add(q,q[0],q[1],q[2]);if(typeof DY!=='undefined'&&DY.pl)for(const q of DY.pl)if(q.solid)add(q,q.x,q.y,q.w);const floor=GY-rad;if(oldY<=floor&&newY>=floor)offer('ground',null,(floor-oldY)/dy,4,floor)}
 if(!best)return false;
 p.x=oldX+(newX-oldX)*best.t;p.y=best.y??(oldY+(newY-oldY)*best.t);
 if(best.type==='platform'||best.type==='ground'){p.vy=-Math.max(80,Math.abs(p.vy)*.5);p.vx*=.7;fx(p.x,p.y,7,'#d7c7ad',150);return true}
 p.life=0;p._sa34Impact=1;
 if(best.type==='wall'){p._sa34DirectStructure=best.o;wallHurt(best.o,Math.max(14,(p.dm||20)*.85))}
 else if(best.type==='turret'){p._sa34DirectStructure=best.o;hitTur(best.o,Math.max(12,(p.dm||20)*.9),p.src)}
 fx(p.x,p.y,best.type==='entity'?15:12,best.type==='entity'?'#ffbd73':'#ffb347',260);G.sh=Math.max(G.sh,4);return true;
}
