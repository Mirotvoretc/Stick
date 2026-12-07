/* ===================================================================
   v2.9 — КЛАССЫ «ШАМАН» И «СТРЕЛОК»
   Шаман: тотемы жизни / духа / грозы (по кругу), живут ~11 с, до 2 штук.
   Стрелок: пассивка «дальнобойность» + способность «Фокус».
   =================================================================== */
CH.push({n:'Шаман',hp:290,sp:1,dm:1,shaman:1,d:'290 HP. Способность (9 с) ставит тотем, типы идут по кругу: жизни (лечит союзников рядом), духа (скорость и перезарядка союзникам), грозы (цепная молния по врагам). Тотемы действуют только на союзников и самого шамана; два тотема жизни не складываются. Тотемов до двух (65 HP), живут ~11 с; чем больше союзников внутри тотема, тем меньше урона он получает. Сила, длительность и число тотемов растут в эволюциях.'});
CH.push({n:'Стрелок',hp:280,sp:1,dm:1,marksman:1,d:'280 HP. Пассивка «Дальнобойность»: чем дальше цель, тем больше урон (до +30%). Способность «Фокус» (12 с): 5 секунд урон ×1.5, пули пробивают одну цель, лазерный прицел, но оружие стреляет на 15% медленнее.'});
const TOTEMS=[{k:'th',n:'ТОТЕМ ЖИЗНИ',c:'#7ee08a'},{k:'ts',n:'ТОТЕМ ДУХА',c:'#7fd0ff'},{k:'tl',n:'ТОТЕМ ГРОЗЫ',c:'#ffd166'}];
function shamanAbility(e){const v=e.ev||{},k=TOTEMS[(e.totN||0)%3];e.totN=((e.totN||0)+1)%3;e.kc=9;e.kcMax=9;
 const mine=TUR.filter(t=>t.src===e&&t.totem&&t.hp>0).sort((a,b)=>a.born-b.born);while(mine.length>=2+(v.toMax||0))mine.shift().hp=0;
 const dur=11*(v.toDur||1),x=cl(e.x+e.f*50,30,W-30);
 TUR.push({x,y:e.y,tm:e.tm,hp:65,mh:65,cd:.5,range:380,dmg:13*(v.toPow||1),pow:v.toPow||1,rad:230*(v.toRad||1),angle:0,c:k.c,src:e,isTur:1,totem:k.k,kind:k.k,kills:0,w:45,h:84,fl:0,ownerSlime:null,born:G.t,rep:0,life:dur,lmax:dur});
 fx(x,e.y-20,16,k.c,260);TX.push({x:e.x,y:e.y-e.h-18,t:k.n,l:1.1,c:k.c,s:20})}
function totemTick(t,dt){t.life-=dt;t.fl=Math.max(0,t.fl-dt);if(t.life<=0){t.hp=0;return}const k=t.totem,cy=t.y-28;
 if(k=='th'){for(const o of ents)if(o.hp>0&&o.tm==t.tm&&!o.B&&o.thT!==G.t&&Math.hypot(o.x-t.x,o.y-o.h*.5-cy)<t.rad){o.thT=G.t;o.hp=Math.min(o.mh,o.hp+6*t.pow*dt);if(R()<dt*2.5)PT.push({x:o.x+(R()-.5)*16,y:o.y-o.h*.5,vx:0,vy:-45,g:-20,l:.6,c:'#9cf0a8',r:2.2})}}
 else if(k=='ts'){for(const o of ents)if(o.hp>0&&o.tm==t.tm&&!o.B&&Math.hypot(o.x-t.x,o.y-o.h*.5-cy)<t.rad)o.totSpd=.3}
 else{t.cd-=dt;if(t.cd<=0){let tg=null,bd=t.range;for(const o of ents){if(o.hp<=0||o.tm==t.tm||o.bat>0)continue;const d=Math.hypot(o.x-t.x,o.y-o.h*.5-cy);if(d<bd&&!lineBlocked(t.x,cy,o.x,o.y-o.h*.5)){bd=d;tg=o}}
  if(tg){t.cd=1.15;chainBolt(t,tg,t.dmg,null,{ox:t.x,oy:t.y-52,n:4,range:170,c:'#ffd166'})}else t.cd=.3}}}
function drawTotem(t){const c=t.c,pu=.5+.5*Math.sin(G.t*4+t.x),r=cl(t.hp/t.mh,0,1);cx.save();cx.translate(t.x,t.y);
 cx.drawImage(shSpr(),-22,-4,44,8);cx.save();cx.globalAlpha=.12+.06*pu;cx.strokeStyle=c;cx.lineWidth=2;cx.setLineDash([10,10]);cx.beginPath();cx.ellipse(0,-4,t.rad,t.rad*.16,0,0,7);cx.stroke();cx.restore();
 rr(-9,-48,18,46,t.fl>0?'#ffffff':'#6b4a2a',cx,4);rr(-12,-22,24,6,'#4a331c',cx,2);rr(-12,-40,24,6,'#4a331c',cx,2);
 rr(-11,-62,22,18,t.fl>0?'#ffffff':c,cx,5);cx.fillStyle='#10131c';cx.beginPath();cx.arc(-4,-54,2.4,0,7);cx.arc(4,-54,2.4,0,7);cx.fill();cx.fillRect(-4,-49,8,2);
 if(t.totem=='tl'){cx.strokeStyle='#fff3b0';cx.lineWidth=2;cx.beginPath();cx.moveTo(0,-64);cx.lineTo(-3,-72);cx.lineTo(2,-72);cx.lineTo(-1,-80);cx.stroke()}else{cx.strokeStyle=c;cx.lineWidth=2;cx.beginPath();cx.moveTo(-8,-62);cx.lineTo(-12,-72);cx.moveTo(8,-62);cx.lineTo(12,-72);cx.stroke()}
 rr(-16,-74-(t.totem=='tl'?8:0),32,4,'#101522',cx,2);rr(-15,-73-(t.totem=='tl'?8:0),30*cl(t.life/t.lmax,0,1),2,c,cx,1);cx.restore()}
/* ---------- Стрелок ---------- */
function marksmanAbility(e){const v=e.ev||{};e.kc=12;e.kcMax=12;e.focusT=5*(v.fcDur||1);animeT('lines',e.x+e.f*20,e.y-e.h*.6,'#ff6a6a',{r:90,d:.4,n:18});animeT('ring',e.x,e.y-e.h*.6,'#ff9a9a',{r:60,d:.4});TX.push({x:e.x,y:e.y-e.h-18,t:'ФОКУС',l:1,c:'#ff8a8a',s:22})}
function marksmanBonus(credit,o){if(!credit||credit.ch==null||!CH[credit.ch]||!CH[credit.ch].marksman)return 1;let m=1+Math.min(.3,Math.abs(credit.x-o.x)/1400);if(credit.focusT>0)m*=1.5*((credit.ev&&credit.ev.fcPow)||1);return m}
function drawSight(){for(const e of ents){if(!(e.focusT>0)||e.hp<=0)continue;const x=e.x+e.f*24,y=e.y-38*e.sz,lim=(()=>{let b=null;for(const w of WALLS){if(w.tm==e.tm||w.hp<=0||y<w.y||y>w.bottom)continue;const ed=e.f>0?w.x-96:w.x+96;if((ed-x)*e.f>0&&(b==null||(ed-b)*e.f<0))b=ed}return b})(),ex=lim!=null?lim:(e.f>0?W:0);
  cx.save();cx.strokeStyle='#ff4a4a';cx.globalAlpha=.35+.25*Math.sin(G.t*12);cx.lineWidth=1.5;cx.setLineDash([14,10]);cx.beginPath();cx.moveTo(x,y);cx.lineTo(ex,y);cx.stroke();cx.restore()}}
