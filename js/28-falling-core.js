const SA34_FALL_RULES={
 blade:{half:18,up:205,down:28,rx:52,ry:84,burn:0,wall:1.35,turret:1.35,shards:12,color:'#c58bff'},
 rock:{half:36,up:36,down:36,rx:98,ry:106,burn:2.8,wall:5,turret:5,shards:20,color:'#ff8a45'},
 meteor:{half:46,up:48,down:48,rx:130,ry:112,burn:2.8,wall:9999,turret:9999,shards:24,color:'#ff8a45'},
 eventRock:{half:28,up:28,down:28,rx:88,ry:82,burn:0,wall:1.5,turret:1.5,shards:12,color:'#c69b72'},
 prop:{half:20,up:24,down:24,rx:62,ry:70,burn:0,wall:1.1,turret:1.1,shards:8,color:'#d0b38b'},
 bolt:{half:13,up:0,down:0,rx:38,ry:70,burn:0,wall:1.1,turret:1.2,shards:8,color:'#9ad7ff'}
};
function sa34FallRule(h){const r=SA34_FALL_RULES[h.kind]||SA34_FALL_RULES.rock;return{...r,half:h.half??r.half,up:h.up??r.up,down:h.down??r.down}}
function sa34SegmentAabb(x0,y0,x1,y1,left,top,right,bottom){
 const dx=x1-x0,dy=y1-y0;let lo=0,hi=1;
 const clip=(p,q)=>{if(Math.abs(p)<1e-9)return q>=0;const r=q/p;if(p<0){if(r>hi)return false;if(r>lo)lo=r}else{if(r<lo)return false;if(r<hi)hi=r}return true};
 if(!clip(-dx,x0-left)||!clip(dx,right-x0)||!clip(-dy,y0-top)||!clip(dy,bottom-y0))return null;
 return lo>=0&&lo<=1?lo:null;
}
function sa34FallOffer(best,type,o,t,rank){if(t==null)return best;if(!best||t<best.t-1e-7||(Math.abs(t-best.t)<1e-7&&rank<best.rank))return{type,o,t,rank};return best}
function sa34FindFallingContact(h,fromY,toY,fromX=h.x,toX=h.x){
 const r=sa34FallRule(h),dx=toX-fromX,dy=toY-fromY;let best=null;
 const minX=Math.min(fromX,toX)-r.half-100,maxX=Math.max(fromX,toX)+r.half+100;
 for(const w of WALLS){if(w.hp<=0||(h.tm!=null&&w.tm===h.tm)||w.x+96<minX||w.x-96>maxX)continue;const t=sa34SegmentAabb(fromX,fromY,toX,toY,w.x-96-r.half,w.y-r.down,w.x+96+r.half,w.bottom+r.up);best=sa34FallOffer(best,'wall',w,t,0)}
 for(const q of TUR){if(q.hp<=0||(h.tm!=null&&q.tm===h.tm)||Math.abs(q.x-(fromX+toX)*.5)>Math.abs(dx)*.5+(q.w||34)*.5+r.half+8)continue;const half=(q.w||34)*.5+r.half,top=q.y-Math.max(44,q.h||0)-r.down,bottom=q.y+5+r.up,t=sa34SegmentAabb(fromX,fromY,toX,toY,q.x-half,top,q.x+half,bottom);best=sa34FallOffer(best,'turret',q,t,1)}
 for(const e of ents){if(e.hp<=0||(h.tm!=null&&e.tm===h.tm)||e.bat>0||Math.abs(e.x-(fromX+toX)*.5)>Math.abs(dx)*.5+(e.w||30)*.5+r.half+8)continue;const half=(e.w||30)*.5+r.half,t=sa34SegmentAabb(fromX,fromY,toX,toY,e.x-half,e.y-e.h-r.down,e.x+half,e.y+r.up);best=sa34FallOffer(best,'entity',e,t,2)}
 if(dy>0){
  const addPlatform=(p,x,y,w)=>{const line=y-r.down;if(fromY>line+1||toY<line-1)return;const t=(line-fromY)/dy;if(t<0||t>1)return;const xAt=fromX+dx*t;if(xAt>=x-r.half&&xAt<=x+w+r.half)best=sa34FallOffer(best,'platform',p,t,3)};
  for(const p of M.pl)addPlatform(p,p[0],p[1],p[2]);
  if(typeof DY!=='undefined'&&DY.pl)for(const p of DY.pl)if(p.solid)addPlatform(p,p.x,p.y,p.w);
 }
 if(!best)return null;return{...best,x:fromX+dx*best.t,y:fromY+dy*best.t};
}
function sa34FindProjectileEntityContact(p,x0,y0,x1,y1){
 if(p.t==='h')return null;const pad=p.big?13:(p.t==='q'?8:5);let best=null;
 for(const e of ents){if(e.hp<=0||e.tm===p.tm||e.bat>0||p.hitTargets&&p.hitTargets.includes(e)||p.hl&&p.hl.includes(e))continue;const half=(e.w||30)*.5+pad,t=sa34SegmentAabb(x0,y0,x1,y1,e.x-half,e.y-e.h-pad,e.x+half,e.y+pad);if(t!=null&&(!best||t<best.t))best={o:e,t,x:x0+(x1-x0)*t,y:y0+(y1-y0)*t}}
 return best;
}
let SA34_FALL_FX_FRAME=-1,SA34_FALL_FX_USED=0;
function sa34FallingVisualImpact(h,x,y,blocked){
 const r=sa34FallRule(h),blade=h.kind==='blade',col=h.c||r.color;fx(x,y,blocked?20:blade?34:48,col,blocked?300:blade?390:510);fx(x,y,blocked?9:blade?14:25,'#fff0cf',330);RG.push({x,y:y-3,l:blocked?.3:.38,big:1});G.sh=Math.max(G.sh,blocked?5:blade?9:13);
 const low=!!(PERF&&PERF.low)||!!(S&&S.gfx===2),limit=low?5:(S&&S.gfx===1?16:11),frame=G.t||0;if(frame!==SA34_FALL_FX_FRAME){SA34_FALL_FX_FRAME=frame;SA34_FALL_FX_USED=0}const budget=Math.max(0,Math.min(limit-SA34_FALL_FX_USED,250-PT.length));
 for(let i=0;i<budget;i++){PT.push({x,y,vx:(R()-.5)*(blade?300:430),vy:-70-R()*(blade?220:360),g:560,l:.35+R()*.35,c:blade?'#d7b5ff':(R()<.5?'#ff8a3a':'#ffd05e'),r:2+R()*2.5});SA34_FALL_FX_USED++}
}
function sa34FallingDamageStructure(h,c){const r=sa34FallRule(h),o=c.o,mult=c.type==='wall'?r.wall:r.turret,base=h.dm||18,amount=mult>=9999?Math.max(1,o.hp+10):Math.max(10,base*mult);if(c.type==='wall')wallHurt(o,amount);else hitTur(o,amount,h.src);sa34FallingVisualImpact(h,c.x??h.x,c.y,1);return amount}
function sa34FallingApplyImpact(h,x,y,primaryTarget=null){
 const r=sa34FallRule(h),blade=h.kind==='blade',dm=(h.dm||18)*(blade?1.08:h.kind==='meteor'?1.12:1.12);
 for(const o of ents){if(o.hp<=0||(h.tm!=null&&o.tm===h.tm)||o.bat>0)continue;const cy=o.y-o.h*.5,inArea=Math.abs(o.x-x)<r.rx+(o.w||30)*.5&&Math.abs(cy-y)<r.ry+o.h*.24;if(!inArea&&o!==primaryTarget)continue;const dir=Math.sign(o.x-x)||((R()<.5)?-1:1);hit(o,dm,h.src,dir*(blade?390:470),0,1,h.aid);if(r.burn>0){st(o,'bn',r.burn);if(!PERF.low&&S.gfx!==2&&PT.length<250)for(let i=0;i<4;i++)PT.push({x:o.x+(R()-.5)*18,y:o.y-o.h*.5+R()*o.h,vx:(R()-.5)*60,vy:-45-R()*75,g:70,l:.4+R()*.25,c:R()<.5?'#ff8b38':'#ffd05e',r:2})}}
 sa34FallingVisualImpact(h,x,y,0);
}
function bossFallingImpact(h,x,y,target){sa34FallingApplyImpact(h,x,y,target||null)}
function bossFallingStructureHit(h,fromY,toY){const c=sa34FindFallingContact(h,fromY,toY);if(!c||!['wall','turret'].includes(c.type))return false;sa34FallingDamageStructure(h,c);h._sa34Blocked=1;return true}
function bossFallingPlayerHit(h,fromY,toY){const c=sa34FindFallingContact(h,fromY,toY);if(!c||!['entity','platform'].includes(c.type))return false;bossFallingImpact(h,c.x,c.y,c.type==='entity'?c.o:null);h._sa34Blocked=1;return true}
function bossFallingTick(h,dt){
 if(h.t<h.wt)return;const old=h.fy;h.prevFy=old;h.vy=Math.min(h.kind==='blade'?3400:2900,h.vy+(h.kind==='blade'?3000:2600)*dt);h.fy+=h.vy*dt;
 const c=sa34FindFallingContact(h,old,h.fy);if(c){h.dead=1;if(c.type==='wall'||c.type==='turret')sa34FallingDamageStructure(h,c);else bossFallingImpact(h,c.x,c.y,c.type==='entity'?c.o:null);return}
 if(h.fy>=h.y){h.dead=1;bossFallingImpact(h,h.x,h.y)}
}
function rockAt(x,y,wt,tm,src,dm,c,kind,aid){let count=0;for(const h of HZ)if(h.k==='rock'&&!h.dead)count++;if(count>=48)return null;const h={k:'rock',kind:kind||'rock',x,y,fy:-160,prevFy:-160,vy:0,wt,tm,src,dm,c,aid,t:0,hit:0,dead:0};HZ.push(h);return h}
function sa34FindBoltContact(h){const bolt={...h,kind:'bolt',half:13,up:0,down:0},end=Math.max(-79,h.y-24);return sa34FindFallingContact(bolt,-80,end,h.x,h.x)}
function hzBolt(h,dt){
 if(h.t<h.wt||h.done)return;h.done=1;h.dead=1;const c=sa34FindBoltContact(h),impactY=c?c.y:h.y-24,sx=h.x+(R()-.5)*18;ZP.push({x1:sx,y1:-80,x2:h.x,y2:impactY,life:.34,c:'#9ad7ff'});ZP.push({x1:h.x,y1:impactY-28,x2:h.x+(R()-.5)*38,y2:impactY+18,life:.24,c:'#ffffff'});fx(h.x,impactY,26,'#9ad7ff',420);RG.push({x:h.x,y:impactY,l:.4,big:1});G.sh=Math.max(G.sh,10);
 if(c&&c.type==='wall'){wallHurt(c.o,Math.max(12,(h.dm||20)*1.15));fx(h.x,impactY,14,'#8eeeff',260);return}
 if(c&&c.type==='turret'){hitTur(c.o,Math.max(12,(h.dm||20)*.9),h.src);return}
 if(c&&c.type==='platform'){spark(h.x,impactY,16,'#9ad7ff');return}
 const target=c&&c.type==='entity'?c.o:null;if(target&&target.hp>0)chainBolt(h.src||{tm:h.tm,x:h.x,y:impactY,h:0},target,h.dm,h.aid,{ox:h.x,oy:impactY,n:4,range:230,c:'#9ad7ff'});else spark(h.x,impactY,14,'#9ad7ff');
}
