(()=>{
  const SA31_COLORS={chain:'#d9c18a',split:'#e9c77d',net:'#63eaff',core:'#8de6da'};
  const SA31_HOOKS=[];
  const SA31_DISKS=[];
  const SA31_NETS=[];
  const SA31_MODES=['swap','arsenal','last'];
  let SA31_NEXT_MODE=null;

  WP.chain={n:'Цепной ловец',c:SA31_COLORS.chain,cd:1.05,am:4,dm:16,v:980,t:'b',d:'4 заряда. Цепляет врага и подтягивает его к тебе или цепляется за платформу и притягивает тебя к ней'};
  WP.split={n:'Диск-разделитель',c:SA31_COLORS.split,cd:1.0,am:4,dm:18,v:760,t:'b',d:'4 броска. Через короткое время разделяется на три диска, которые разлетаются веером и проходят сквозь врагов'};
  WP.enet={n:'Электросеть',c:SA31_COLORS.net,cd:1.1,am:4,dm:12,v:0,t:'b',d:'4 заряда. Два выстрела ставят узлы, между которыми возникает сеть. Tesla заряжает сеть, а диски и бумеранг получают электрический заряд'};
  DROP_WEIGHTS.chain=3.5;
  DROP_WEIGHTS.split=3.2;
  DROP_WEIGHTS.enet=3.0;
  MD.swap='Обмен телами';
  MD.arsenal='Арсенал';
  MD.last='Последний рубеж';

  const SA31_SIGNATURES={
    6:{key:'sa31BloodDebt',name:'Кровавый долг',up:'Накапливает 18% нанесённого урона (до 35% максимального HP). Способность превращает запас в лечение; на 3 секунды обычный вампиризм отключается.'},
    8:{key:'sa31CounterLunge',name:'Ответный выпад',up:'Когда помеченный враг наносит тебе урон, Дуэлянт автоматически бросается к нему и наносит ответный удар. Перезарядка эффекта — 7 секунд.'},
    10:{key:'sa31AirIntercept',name:'Воздушный перехват',up:'Успешное уклонение прыжком открывает окно на 1,25 секунды. Нажми способность в воздухе, чтобы резко изменить траекторию и атаковать ближайшего врага.'},
    11:{key:'sa31BrawlerWave',name:'Сокрушительная серия',up:'Каждый третий критический удар подряд выпускает ударную волну от цели, поражая ближайших противников. Некритичный удар сбрасывает серию.'}
  };
  for(const [chText,sig] of Object.entries(SA31_SIGNATURES)){
    const ch=+chText,D=EVO[ch];
    if(!D)continue;
    for(const main of D.mains){
      const arr=D.subs[main.id]||(D.subs[main.id]=[]);
      if(!arr.some(n=>n.id==='sa31_signature'))arr.push({id:'sa31_signature',tier:5,cost:14,n:sig.name,up:sig.up,dn:'Персональная финальная эволюция класса',m:{[sig.key]:1}});
    }
  }
  for(const D of Object.values(EVO))for(const id of Object.keys(D.subs||{}))D.subs[id]=(D.subs[id]||[]).filter(n=>n.id!=='t4a');
  let sa31Refunded=false;
  if(EVOS&&EVOS.sel){
    for(const [key,sel] of Object.entries(EVOS.sel)){
      if(!sel||!Array.isArray(sel.subs))continue;
      const old=sel.subs.filter(id=>id==='t4a').length;
      if(old){sel.subs=sel.subs.filter(id=>id!=='t4a');const slot=+(key.split('_')[0]||0);if(slot>=0&&slot<3)EVOS.spent[slot]=Math.max(0,(EVOS.spent[slot]||0)-old*14);sa31Refunded=true}
    }
  }
  if(sa31Refunded)evoSave();
  for(const key of ['sa31BloodDebt','sa31CounterLunge','sa31AirIntercept','sa31BrawlerWave'])EVO_ADD.add(key);

  function sa31Now(){return G&&Number.isFinite(G.t)?G.t:0}
  function sa31Clamp(v,a,b){return Math.max(a,Math.min(b,v))}
  function sa31DistancePointSegment(px,py,x1,y1,x2,y2){const dx=x2-x1,dy=y2-y1,l=dx*dx+dy*dy;if(l<.001)return Math.hypot(px-x1,py-y1);const t=sa31Clamp(((px-x1)*dx+(py-y1)*dy)/l,0,1);return Math.hypot(px-(x1+dx*t),py-(y1+dy*t))}
  function sa31SegmentsCross(ax,ay,bx,by,cx0,cy0,dx,dy){const orient=(x1,y1,x2,y2,x3,y3)=>(x2-x1)*(y3-y1)-(y2-y1)*(x3-x1),on=(x1,y1,x2,y2,x,y)=>x>=Math.min(x1,x2)-.001&&x<=Math.max(x1,x2)+.001&&y>=Math.min(y1,y2)-.001&&y<=Math.max(y1,y2)+.001,o1=orient(ax,ay,bx,by,cx0,cy0),o2=orient(ax,ay,bx,by,dx,dy),o3=orient(cx0,cy0,dx,dy,ax,ay),o4=orient(cx0,cy0,dx,dy,bx,by);if(o1*o2<0&&o3*o4<0)return true;return Math.abs(o1)<.001&&on(ax,ay,bx,by,cx0,cy0)||Math.abs(o2)<.001&&on(ax,ay,bx,by,dx,dy)||Math.abs(o3)<.001&&on(cx0,cy0,dx,dy,ax,ay)||Math.abs(o4)<.001&&on(cx0,cy0,dx,dy,bx,by)}
  function sa31DistanceSegments(ax,ay,bx,by,cx0,cy0,dx,dy){if(sa31SegmentsCross(ax,ay,bx,by,cx0,cy0,dx,dy))return 0;return Math.min(sa31DistancePointSegment(ax,ay,cx0,cy0,dx,dy),sa31DistancePointSegment(bx,by,cx0,cy0,dx,dy),sa31DistancePointSegment(cx0,cy0,ax,ay,bx,by),sa31DistancePointSegment(dx,dy,ax,ay,bx,by))}
  function sa31WeaponDamage(e,key){const w=WP[key],c=CH[e.ch]||{},base=c.slime?((e.copyWeaponPower||.7)+(e.slimeBonus||0)):(e.rg?2:c.dm||1);return w.dm*base*(e.dm||1)}
  function sa31Stat(pi){return G&&G.sa31Stats&&G.sa31Stats.players?G.sa31Stats.players[pi]||null:null}
  function sa31WeaponStat(pi,wp){const s=sa31Stat(pi);if(!s)return null;return s.weapons[wp]||(s.weapons[wp]={shots:0,hits:0,damage:0})}
  function sa31Event(label,pi,color){const s=G&&G.sa31Stats;if(!s)return;s.events.push({t:sa31Now(),label,pi:pi==null?-1:pi,color:color||'#dce5ff'});if(s.events.length>80)s.events.shift()}
  function sa31InitStats(){
    if(!G||G.demo)return;
    G.sa31Stats={mode:G.sa31Mode||G.mode,started:sa31Now(),players:[0,1,2].map((_,i)=>({participated:ents.some(e=>e.pi===i&&!e.cl),damage:0,damageTaken:0,bossDamage:0,objectiveDamage:0,healing:0,kills:0,playerKills:0,zombieKills:0,bossKills:0,deaths:0,assists:0,shots:0,hits:0,abilities:0,weaponInteractions:0,successfulDodges:0,critStreakBest:0,counterHits:0,airInterceptHits:0,deathPositions:[],weapons:{}})),events:[]};
    sa31Event('Начало матча',-1,'#ffd166');
  }
  function sa31ModeLabel(){return ({swap:'Обмен телами',arsenal:'Арсенал',last:'Последний рубеж'})[G&&G.sa31Mode]||''}
  function sa31RandomArsenal(){
    const keys=Object.keys(DROP_WEIGHTS).filter(k=>WP[k]&&k!=='gravity'&&k!=='rain');
    if(!keys.length)return 'pistol';
    let total=keys.reduce((a,k)=>a+Math.max(0,DROP_WEIGHTS[k]||1),0),r=R()*total;
    for(const k of keys){r-=Math.max(0,DROP_WEIGHTS[k]||1);if(r<=0)return k}
    return keys[0];
  }
  function sa31SetArsenal(){
    if(!G||G.sa31Mode!=='arsenal')return;
    const wp=sa31RandomArsenal();
    G.sa31Arsenal=wp;
    for(const e of ents)if(!e.cl&&!e.z&&!e.B&&(e.pi!=null||e.ai)){e.wp=wp;e.am=WP[wp].am;e.katHits=0;e.katRefs=0;e.sa31NetAnchor=null}
    sa31Event('Арсенал: '+WP[wp].n,-1,WP[wp].c);
    G.bn='АРСЕНАЛ · '+WP[wp].n.toUpperCase();G.bt=1.6;
  }
  function sa31CoreCreate(){
    G.sa31Core={sa31Core:1,isTur:1,tm:0,x:W*.5,y:GY-22,w:92,h:82,hp:1850,mh:1850,fl:0};
    G.sa31CoreDamage=0;G.sa31CoreDefeated=0;
    sa31Event('Реактор активирован',-1,SA31_COLORS.core);
  }
  function sa31ApplyRoundMode(){
    if(!G||G.demo)return;
    SA31_HOOKS.length=0;SA31_DISKS.length=0;SA31_NETS.length=0;
    if(G.sa31Mode==='swap')G.sa31SwapAt=sa31Now()+25;
    if(G.sa31Mode==='arsenal')sa31SetArsenal();
    if(G.sa31Mode==='last'&&!G.sa31Core)sa31CoreCreate();
  }
  const _sa31StartMatch=startMatch;
  const _sa31NextRound=nextRound;
  nextRound=function(){
    _sa31NextRound();
    if(SA31_NEXT_MODE&&G)G.sa31Mode=SA31_NEXT_MODE;
    if(G&&!G.demo&&G.sa31Mode)sa31ApplyRoundMode();
  };
  startMatch=function(demo){
    const requested=demo?'duel':S.mode;
    const coreMode=requested==='last'?'zomb':requested==='swap'||requested==='arsenal'?'duel':requested;
    const prev=S.mode;
    if(!demo)S.mode=coreMode;
    SA31_NEXT_MODE=requested;
    _sa31StartMatch(demo);
    SA31_NEXT_MODE=null;
    S.mode=prev;
    if(G){G.sa31Mode=requested;if(!demo){sa31InitStats();if(requested==='last')sa31Event('Реактор активирован',-1,SA31_COLORS.core)}}
  };

  function sa31RebuildPlayer(e,newCh){
    if(!e||!CH[newCh])return e;
    const idx=ents.indexOf(e),hpRatio=e.mh>0?sa31Clamp(e.hp/e.mh,.01,1):1,oldClone=ents.filter(q=>q.cl&&q.own===e);
    for(const c of oldClone){c.hp=0;c.dd=0}
    const n=mk({pi:e.pi,tm:e.tm,x:e.x,y:e.y,f:e.f,c:e.c,ch:newCh,wp:e.wp,am:e.am,autoJ:e.autoJ,invuln:1.05,ai:e.ai});
    n.vx=e.vx;n.vy=e.vy;n.in={};n.pm=0;n.pj=0;n.kc=0;n.sa31NetAnchor=null;
    if(idx>=0)ents[idx]=n;else ents.push(n);
    if(newCh===4)ents.push(mk({cl:1,own:n,tm:n.tm,x:n.x-n.f*34,y:n.y,f:n.f,c:n.c,hp:Math.round(n.mh/1.75),sz:.9,dm:.67}));
    applyEvo(n);
    n.hp=sa31Clamp(n.mh*hpRatio,1,n.mh);
    return n;
  }
  function sa31SwapBodies(){
    if(!G||G.sa31Mode!=='swap')return;
    const players=ents.filter(e=>!e.cl&&!e.z&&!e.B&&e.hp>0&&(e.pi!=null||e.ai)).sort((a,b)=>(a.pi??99)-(b.pi??99));
    if(players.length<2)return;
    const classes=players.map(e=>e.ch);
    for(let i=0;i<players.length;i++)sa31RebuildPlayer(players[i],classes[(i+1)%players.length]);
    for(const e of ents)if(e.cl&&(!e.own||e.own.hp<=0)){e.hp=0;e.dd=0}
    ents=ents.filter(e=>e.hp>0||e.pi!=null||e.dd>0);
    G.sa31SwapAt=sa31Now()+25;
    G.bn='ОБМЕН ТЕЛАМИ!';G.bt=1.5;
    sa31Event('Игроки поменялись классами',-1,'#cbabff');
  }

  function sa31DrawHook(h){
    const tx=h.type==='pullTarget'&&h.target&&h.target.hp>0?h.target.x:h.x;
    const ty=h.type==='pullTarget'&&h.target&&h.target.hp>0?h.target.y-h.target.h*.5:h.y;
    if(!h.src||h.src.hp<=0)return;
    cx.save();cx.lineCap='round';cx.strokeStyle='#c9ad76';cx.lineWidth=3;cx.shadowColor='#ffe6aa';cx.shadowBlur=8;cx.beginPath();cx.moveTo(h.src.x+h.src.f*18,h.src.y-h.src.h*.55);const dx=tx-(h.src.x+h.src.f*18),dy=ty-(h.src.y-h.src.h*.55);for(let i=1;i<=8;i++){const t=i/8,wig=Math.sin(t*35+G.t*18)*3;cx.lineTo(h.src.x+h.src.f*18+dx*t, h.src.y-h.src.h*.55+dy*t+wig)}cx.stroke();cx.shadowBlur=0;cx.fillStyle='#eee0b7';cx.beginPath();cx.arc(tx,ty,7,0,Math.PI*2);cx.fill();cx.strokeStyle='#473a2b';cx.lineWidth=2;cx.stroke();cx.restore();
  }
  function sa31DrawDisk(d){cx.save();cx.translate(d.x,d.y);cx.rotate(d.age*16);cx.shadowColor=d.charged?'#7fffff':'#ffd78a';cx.shadowBlur=13;cx.fillStyle=d.charged?'#86f5ff':'#e6bd70';cx.strokeStyle='#3d2c20';cx.lineWidth=2;cx.beginPath();cx.moveTo(-13,-6);cx.lineTo(13,0);cx.lineTo(-13,6);cx.closePath();cx.fill();cx.stroke();cx.beginPath();cx.arc(0,0,3,0,Math.PI*2);cx.fillStyle='#fff4c9';cx.fill();cx.restore()}
  function sa31DrawWorld(){
    for(const n of SA31_NETS){if(n.life<=0)continue;const charged=n.chargedUntil>sa31Now();cx.save();cx.lineCap='round';cx.shadowColor=charged?'#b8ffff':'#63eaff';cx.shadowBlur=charged?20:9;cx.strokeStyle=charged?'#b7ffff':'#55cfe8';cx.globalAlpha=.72+.18*Math.sin(G.t*14);cx.lineWidth=charged?5:3;cx.beginPath();cx.moveTo(n.ax,n.ay);cx.lineTo(n.bx,n.by);cx.stroke();cx.shadowBlur=0;for(const [x,y] of [[n.ax,n.ay],[n.bx,n.by]]){cx.fillStyle=charged?'#eaffff':'#9deeff';cx.beginPath();cx.arc(x,y,7,0,Math.PI*2);cx.fill();cx.strokeStyle='#15364a';cx.lineWidth=2;cx.stroke()}if(charged){cx.strokeStyle='#e7ffff';cx.lineWidth=1.5;cx.globalAlpha=.9;for(let i=0;i<5;i++){const t=(i+G.t*1.7)%1,x=n.ax+(n.bx-n.ax)*t,y=n.ay+(n.by-n.ay)*t;cx.beginPath();cx.moveTo(x-6,y-7);cx.lineTo(x+4,y+2);cx.lineTo(x-3,y+8);cx.stroke()}}cx.restore()}
    for(const h of SA31_HOOKS)sa31DrawHook(h);
    for(const d of SA31_DISKS)sa31DrawDisk(d);
    if(G&&G.sa31Core&&G.sa31Core.hp>0){const c=G.sa31Core,x=c.x,y=c.y;cx.save();cx.translate(x,y);cx.shadowColor=SA31_COLORS.core;cx.shadowBlur=24;cx.fillStyle='#194550';cx.strokeStyle='#9ff8ed';cx.lineWidth=4;cx.beginPath();cx.moveTo(0,-46);cx.lineTo(35,-20);cx.lineTo(28,27);cx.lineTo(0,43);cx.lineTo(-28,27);cx.lineTo(-35,-20);cx.closePath();cx.fill();cx.stroke();cx.shadowBlur=0;cx.fillStyle='#a8fff1';cx.beginPath();cx.arc(0,-3,13+Math.sin(G.t*5)*2,0,Math.PI*2);cx.fill();cx.strokeStyle='#dcfffb';cx.lineWidth=2;cx.beginPath();cx.moveTo(-19,-24);cx.lineTo(19,18);cx.moveTo(19,-24);cx.lineTo(-19,18);cx.stroke();cx.restore();cx.fillStyle='#07121a';cx.fillRect(x-58,y-63,116,8);cx.fillStyle='#58e2d5';cx.fillRect(x-56,y-61,112*sa31Clamp(c.hp/c.mh,0,1),4)}
  }
  function sa31SurfaceAt(x,y){let best=null,bd=1e9;for(const p of M.pl){if(x<p[0]-15||x>p[0]+p[2]+15)continue;const d=Math.abs(y-(p[1]-30));if(d<bd){bd=d;best={x:p[0],y:p[1],w:p[2]}}}for(const p of DY.pl||[]){if(!p.solid||x<p.x-15||x>p.x+p.w+15)continue;const d=Math.abs(y-(p.y-30));if(d<bd){bd=d;best={x:p.x,y:p.y,w:p.w}}}if(best&&bd<76)return{y:best.y-30,x:sa31Clamp(x,best.x+8,best.x+best.w-8)};return{x:sa31Clamp(x,30,W-30),y:GY-30}}
  function sa31FireCustom(e,key){
    const w=WP[key];if(!e||!w)return false;
    const aid=typeof slimeNewAttack==='function'?slimeNewAttack(e,key):null;e.attackId=aid;e.cd=w.cd*(e.ev&&e.ev.cdm||1)*mastCd(e)*(e.focusT>0?1.15:1);e.rc=.16;
    const damage=sa31WeaponDamage(e,key);
    if(key==='chain'){
      SA31_HOOKS.push({type:'fly',src:e,tm:e.tm,aid,damage,x:e.x+e.f*25,y:e.y-e.h*.55,vx:e.f*1000,vy:-12,life:.72,age:0,target:null,anchor:null});
      TX.push({x:e.x,y:e.y-e.h-17,t:'ЦЕПНОЙ ВЫБРОС',l:.65,c:SA31_COLORS.chain});
    }else if(key==='split'){
      SA31_DISKS.push({phase:'ready',src:e,tm:e.tm,aid,damage,x:e.x+e.f*25,y:e.y-e.h*.55,dir:e.f,age:0,life:1.85,children:[],hit:new Set(),charged:false});
      animeT('ring',e.x+e.f*40,e.y-e.h*.55,SA31_COLORS.split,{r:38,d:.28});
    }else if(key==='enet'){
      const pt=sa31SurfaceAt(e.x+e.f*230,e.y-e.h*.52);
      if(!e.sa31NetAnchor||e.sa31NetAnchor.expire<sa31Now()){
        e.sa31NetAnchor={x:pt.x,y:pt.y,tm:e.tm,expire:sa31Now()+7};
        TX.push({x:pt.x,y:pt.y-20,t:'УЗЕЛ 1/2',l:.8,c:SA31_COLORS.net});
      }else{
        const a=e.sa31NetAnchor,dist=Math.hypot(pt.x-a.x,pt.y-a.y);
        if(a.tm===e.tm&&dist>=100&&dist<=720){SA31_NETS.push({ax:a.x,ay:a.y,bx:pt.x,by:pt.y,tm:e.tm,src:e,aid,damage,life:8,chargedUntil:0,nextHit:new Map(),hitCount:0});TX.push({x:(a.x+pt.x)/2,y:(a.y+pt.y)/2-18,t:'СЕТЬ АКТИВНА',l:1,c:SA31_COLORS.net});animeT('lines',(a.x+pt.x)/2,(a.y+pt.y)/2,SA31_COLORS.net,{r:dist*.5,d:.5,n:12});}
        else{e.sa31NetAnchor={x:pt.x,y:pt.y,tm:e.tm,expire:sa31Now()+7};TX.push({x:pt.x,y:pt.y-20,t:'УЗЕЛ ПЕРЕСТАВЛЕН',l:.75,c:SA31_COLORS.net})}
        if(dist>=100&&dist<=720)e.sa31NetAnchor=null;
      }
    }
    use(e);
    return true;
  }
  function sa31ChargeNets(e){
    if(!e||e.hp<=0)return;
    let count=0,now=sa31Now();
    for(const n of SA31_NETS)if(n.life>0&&n.tm===e.tm&&Math.hypot((n.ax+n.bx)*.5-e.x,(n.ay+n.by)*.5-(e.y-e.h*.5))<850){if(n.chargedUntil<=now)sa31Event('Тесла зарядил электросеть',e.pi,'#9ffcff');n.chargedUntil=now+3.5;count++;if(e.pi!=null){const st=sa31Stat(e.pi);if(st)st.weaponInteractions++}for(const mine of OB)if(!mine.dead&&mine.k==='mine'&&mine.tm!==e.tm&&sa31DistancePointSegment(mine.x,mine.y-mine.h*.5,n.ax,n.ay,n.bx,n.by)<28){mine.tm=e.tm;mine.src=e;mine.aid=e.attackId;mine.dm=Math.max(mine.dm||0,76);mine.sa31ChargeAt=now+.28;if(e.pi!=null){const st=sa31Stat(e.pi);if(st)st.weaponInteractions++}sa31Event('Электросеть активировала мину',e.pi,'#baffff');TX.push({x:mine.x,y:mine.y-22,t:'МИНА ЗАРЯЖЕНА',l:.7,c:'#baffff'})}}
    if(count)TX.push({x:e.x,y:e.y-e.h-18,t:'СЕТЬ ЗАРЯЖЕНА',l:.85,c:'#a9ffff'});
  }
  const _sa31Fire=fire;
  fire=function(e){
    if(e&&['chain','split','enet'].includes(e.wp)){sa31FireCustom(e,e.wp);return}
    const key=e&&e.wp;
    _sa31Fire(e);
    if(key==='tesla')sa31ChargeNets(e);
  };
  const _sa31Gun=gun;
  gun=function(w,e){
    if(w==='chain'){cx.save();cx.rotate(-.08);rr(-10,-5,23,10,'#4b4d52',cx,3);rr(8,-3,12,6,'#a9a28d',cx,2);cx.strokeStyle='#e4d4a9';cx.lineWidth=2;cx.beginPath();cx.moveTo(19,0);cx.lineTo(28,-6);cx.lineTo(32,0);cx.lineTo(27,6);cx.stroke();cx.restore();return}
    if(w==='split'){cx.save();cx.rotate(.12);cx.fillStyle='#8c6b3f';cx.strokeStyle='#f7d58d';cx.lineWidth=2;cx.beginPath();cx.moveTo(-9,-7);cx.lineTo(13,0);cx.lineTo(-9,7);cx.closePath();cx.fill();cx.stroke();cx.beginPath();cx.arc(-2,0,3,0,Math.PI*2);cx.fillStyle='#fff0c4';cx.fill();cx.restore();return}
    if(w==='enet'){cx.save();rr(-12,-7,26,14,'#274b5b',cx,5);cx.strokeStyle='#83edff';cx.lineWidth=2;cx.beginPath();cx.arc(1,0,7,0,Math.PI*2);cx.stroke();cx.beginPath();cx.moveTo(8,-4);cx.lineTo(17,-9);cx.moveTo(8,4);cx.lineTo(17,9);cx.stroke();cx.restore();return}
    _sa31Gun(w,e);
  };

  function sa31UpdateHook(h,dt){
    if(!h.src||h.src.hp<=0){h.life=0;return}
    h.age+=dt;h.life-=dt;
    if(h.type==='fly'){
      const ox=h.x,oy=h.y;h.x+=h.vx*dt;h.y+=h.vy*dt;
      let target=null,bd=1e9;
      for(const o of ents){if(o.hp<=0||o.cl||o.tm===h.tm||o.bat>0)continue;const d=sa31DistancePointSegment(o.x,o.y-o.h*.55,ox,oy,h.x,h.y);if(d<o.w*.5+12&&d<bd){bd=d;target=o}}
      if(target){h.type='pullTarget';h.target=target;h.life=.58;hit(target,h.damage,h.src,Math.sign(h.src.x-target.x)*170,0,1,h.aid);target.sa31Hooked=1;TX.push({x:target.x,y:target.y-target.h-18,t:'ЗАЦЕПЛЕН',l:.7,c:SA31_COLORS.chain});return}
      let platform=null;for(const p of M.pl){if(h.x>=p[0]-8&&h.x<=p[0]+p[2]+8&&Math.abs(h.y-(p[1]-30))<24){platform={x:p[0],y:p[1],w:p[2]};break}}if(!platform)for(const p of DY.pl||[]){if(p.solid&&h.x>=p.x-8&&h.x<=p.x+p.w+8&&Math.abs(h.y-(p.y-30))<24){platform={x:p.x,y:p.y,w:p.w};break}}
      if(platform||h.y>=GY-45){const pt=platform?{x:h.x,y:platform.y-30}:{x:h.x,y:GY-30};h.type='pullPlayer';h.anchor=pt;h.life=.58;h.x=pt.x;h.y=pt.y;TX.push({x:pt.x,y:pt.y-20,t:'ЗАЦЕПЛЕНИЕ',l:.7,c:SA31_COLORS.chain});return}
      if(h.x<0||h.x>W||h.y<0)h.life=0;
    }else if(h.type==='pullTarget'){
      const o=h.target,src=h.src;if(!o||o.hp<=0){h.life=0;return}
      const dx=src.x-o.x,dy=(src.y-src.h*.55)-(o.y-o.h*.55),dir=Math.sign(dx)||1;
      o.vx+=(dir*560-o.vx)*Math.min(1,dt*5);
      o.vy+=(sa31Clamp(dy*1.65,-280,280)-o.vy)*Math.min(1,dt*2.7);
      if(Math.hypot(dx,dy)<54)h.life=0;
    }else if(h.type==='pullPlayer'){
      const e=h.src,dx=h.anchor.x-e.x,dy=(h.anchor.y-18)-(e.y-e.h*.55);
      e.vx+=(sa31Clamp(dx*3.2,-780,780)-e.vx)*Math.min(1,dt*7);
      e.vy+=(sa31Clamp(dy*2.2,-570,570)-e.vy)*Math.min(1,dt*5);
      e.wallKick=Math.max(e.wallKick||0,.12);
      if(Math.hypot(dx,dy)<55)h.life=0;
    }
  }
  function sa31UpdateDisks(dt){
    for(const d of SA31_DISKS){d.age+=dt;d.life-=dt;if(d.life<=0)continue;
      if(d.phase==='ready'&&d.age>=.28){d.phase='split';const angles=[-.42,0,.42];for(const a of angles){const ang=a+(d.dir>0?0:Math.PI);d.children.push({x:d.x,y:d.y,vx:Math.cos(ang)*790,vy:Math.sin(ang)*790,age:0,life:1.55,charged:false})}fx(d.x,d.y,14,SA31_COLORS.split,210)}
      if(d.phase==='split')for(const c of d.children){if(c.life<=0)continue;const ox=c.x,oy=c.y;c.age+=dt;c.life-=dt;c.x+=c.vx*dt;c.y+=c.vy*dt;
        for(const n of SA31_NETS)if(n.life>0&&n.tm===d.tm&&sa31DistanceSegments(ox,oy,c.x,c.y,n.ax,n.ay,n.bx,n.by)<18){if(!c.charged&&d.src&&d.src.pi!=null){const st=sa31Stat(d.src.pi);if(st)st.weaponInteractions++}c.charged=true;if(n.chargedUntil<=sa31Now())sa31Event('Диск зарядил электросеть',d.src&&d.src.pi,'#9ffcff');n.chargedUntil=Math.max(n.chargedUntil,sa31Now()+1.1)}
        for(const o of ents){if(o.hp<=0||o.cl||o.tm===d.tm||d.hit.has(o))continue;if(sa31DistancePointSegment(o.x,o.y-o.h*.55,ox,oy,c.x,c.y)<o.w*.5+10){d.hit.add(o);const damage=d.damage+(c.charged?9:0);hit(o,damage,d.src,Math.sign(c.vx)*160,0,1,d.aid);fx(c.x,c.y,9,c.charged?'#aaffff':SA31_COLORS.split,180);break}}
        if(c.x<-40||c.x>W+40||c.y<-240||c.y>H+240)c.life=0;
      }
    }
    for(let i=SA31_DISKS.length-1;i>=0;i--)if(SA31_DISKS[i].life<=0)SA31_DISKS.splice(i,1);
  }
  function sa31UpdateNets(dt){
    for(const n of SA31_NETS){n.life-=dt;if(n.life<=0)continue;
      for(const e of ents){if(e.hp<=0||e.cl||e.tm===n.tm||e.bat>0)continue;const d=sa31DistancePointSegment(e.x,e.y-e.h*.55,n.ax,n.ay,n.bx,n.by);if(d>e.w*.5+12)continue;
        const until=n.nextHit.get(e)||0;if(sa31Now()<until)continue;n.nextHit.set(e,sa31Now()+.72);const charged=n.chargedUntil>sa31Now();hit(e,n.damage+(charged?10:0),n.src,Math.sign(e.x-(n.ax+n.bx)*.5)*90,0,1,n.aid);e.tslow=Math.max(e.tslow||0,charged?.42:.2);fx(e.x,e.y-e.h*.5,charged?15:8,charged?'#c5ffff':SA31_COLORS.net,220);
        if(charged&&typeof chainBolt==='function')chainBolt(n.src,e,8,n.aid,{ox:(n.ax+n.bx)*.5,oy:(n.ay+n.by)*.5,n:2,range:180,fall:.65});
      }
    }
    for(let i=SA31_NETS.length-1;i>=0;i--)if(SA31_NETS[i].life<=0)SA31_NETS.splice(i,1);
  }
  function sa31Update(dt){
    for(const h of SA31_HOOKS)sa31UpdateHook(h,dt);
    for(let i=SA31_HOOKS.length-1;i>=0;i--)if(SA31_HOOKS[i].life<=0)SA31_HOOKS.splice(i,1);
    sa31UpdateDisks(dt);sa31UpdateNets(dt);
    if(G&&G.sa31Mode==='swap'&&G.sa31SwapAt!=null&&sa31Now()>=G.sa31SwapAt)sa31SwapBodies();
  }
  const _sa31UpdP=updP;
  updP=function(dt){const before=new Map(P.map(p=>[p,{x:p.x,y:p.y}]));_sa31UpdP(dt);for(const p of P){if(p.t!=='q'||p.sa31Charged)continue;const old=before.get(p)||{x:p.x,y:p.y};for(const n of SA31_NETS){if(n.life>0&&n.tm===p.tm&&sa31DistanceSegments(old.x,old.y,p.x,p.y,n.ax,n.ay,n.bx,n.by)<23){p.sa31Charged=1;p.dm*=1.25;if(p.src&&p.src.pi!=null){const st=sa31Stat(p.src.pi);if(st)st.weaponInteractions++}if(n.chargedUntil<=sa31Now())sa31Event('Бумеранг зарядился от электросети',p.src&&p.src.pi,'#9ffcff');n.chargedUntil=Math.max(n.chargedUntil,sa31Now()+1.2);fx(p.x,p.y,12,'#baffff',190);break}}}};
  const _sa31UpdOB=updOB;
  updOB=function(dt){_sa31UpdOB(dt);for(const mine of OB)if(!mine.dead&&mine.k==='mine'&&mine.sa31ChargeAt!=null&&sa31Now()>=mine.sa31ChargeAt)explodeProp(mine);OB=OB.filter(o=>!o.dead)};
  const _sa31Step=step;
  step=function(dt){_sa31Step(dt);if(G&&!G.pause&&!G.end)sa31Update(dt);if(G&&G.sa31Mode==='last'&&G.sa31Core&&G.sa31Core.hp<=0&&!G.sa31CoreDefeated&&!G.demo){G.sa31CoreDefeated=1;G.ov=1.8;G.bt=1.8;G.lost=1;G.bn='ЯДРО УНИЧТОЖЕНО';sa31Event('Реактор уничтожен',-1,'#ff6464')}};

  const _sa31ZTarget=zTgt;
  zTgt=function(e){
    if(G&&G.sa31Mode==='last'&&G.sa31Core&&G.sa31Core.hp>0){
      if(e.sa31CoreTarget==null)e.sa31CoreTarget=R()<.38?1:0;
      if(e.sa31CoreTarget)return G.sa31Core;
      const t=_sa31ZTarget(e);return t||G.sa31Core;
    }
    return _sa31ZTarget(e);
  };
  const _sa31HitTur=hitTur;
  hitTur=function(t,d,s){
    if(t&&t.sa31Core){if(t.hp<=0||d<=0)return;const before=t.hp;t.hp=Math.max(0,t.hp-d);if(G)G.sa31CoreDamage=(G.sa31CoreDamage||0)+(before-t.hp);t.fl=.1;fx(t.x+(R()-.5)*24,t.y-30,5,'#8ef4e5',180);if(R()<.55)TX.push({x:t.x+(R()-.5)*26,y:t.y-66,t:'-'+Math.round(d),l:.6,c:'#bafff4'});const owner=credOf(s);if(owner&&owner.pi!=null){const st=sa31Stat(owner.pi);if(st){st.damage+=d;st.objectiveDamage+=d;st.hits++;const ws=sa31WeaponStat(owner.pi,owner.wp);if(ws){ws.damage+=d;ws.hits++}}}if(t.hp<=0)sa31Event('Реактор разрушен',-1,'#ff6464');return}
    _sa31HitTur(t,d,s);
  };

  const SA31_ATTACK_WEAPONS=new Map();
  const _sa31Hit=hit;
  hit=function(o,d,s,kx,fz,np,aid){
    if(!o)return;
    const owner=credOf(s),targetBefore=o.hp,ownerBefore=owner&&owner.hp,weaponId=aid!=null&&SA31_ATTACK_WEAPONS.has(aid)?SA31_ATTACK_WEAPONS.get(aid):owner&&owner.wp,previousWeapon=owner&&owner.wp;
    const acroDodge=o.ch===10&&(o.acroDodge||0)>0;
    if(owner&&weaponId)owner.wp=weaponId;
    try{_sa31Hit(o,d,s,kx,fz,np,aid)}finally{if(owner&&weaponId)owner.wp=previousWeapon};
    if(acroDodge&&o.hp>0&&o.pi!=null){const st=sa31Stat(o.pi);if(st)st.successfulDodges++}
    if(acroDodge&&o.hp>0&&owner&&owner.tm!==o.tm&&o.ev&&o.ev.sa31AirIntercept){o.sa31AirWindow=1.25;o.sa31AirSource=owner;TX.push({x:o.x,y:o.y-o.h-24,t:'ОТКРЫТО ОКНО ПЕРЕХВАТА',l:.85,c:'#a9efff'});fx(o.x,o.y-o.h*.5,12,'#a9efff',210)}
    if(owner&&owner!==o&&owner.hp>0&&owner.pi!=null){
      const dealt=Math.max(0,targetBefore-Math.max(0,o.hp));
      if(dealt>0){const st=sa31Stat(owner.pi),ws=sa31WeaponStat(owner.pi,weaponId||owner.wp);if(st){st.damage+=dealt;st.hits++;if(owner.ch===11)st.critStreakBest=Math.max(st.critStreakBest,owner.critStreak||0);if(o.B)st.bossDamage+=dealt;if(ws){ws.hits++;ws.damage+=dealt}}}
      if(owner.ev&&owner.ev.sa31BloodDebt&&dealt>0){owner.sa31BloodDebt=Math.min(owner.mh*.35,(owner.sa31BloodDebt||0)+dealt*.18)}
      if(owner.ch===11&&owner.ev&&owner.ev.sa31BrawlerWave&&dealt>0&&!owner.sa31BrawlerWaveGuard){const streak=owner.critStreak||0;if(streak>=3&&streak%3===0&&owner.sa31BrawlerWaveLast!==streak){owner.sa31BrawlerWaveLast=streak;owner.sa31BrawlerWaveGuard=1;const rad=138,burst=Math.max(7,Math.min(34,dealt*.34));animeT('ring',o.x,o.y-o.h*.5,'#ffd166',{r:rad,d:.42});animeT('lines',o.x,o.y-o.h*.5,'#fff0bb',{r:rad*.8,d:.32,n:16});for(const q of ents)if(q!==o&&q.hp>0&&q.tm!==owner.tm&&Math.hypot(q.x-o.x,q.y-q.h*.5-(o.y-o.h*.5))<rad)hit(q,burst,owner,Math.sign(q.x-o.x)*180,0,1,aid);owner.sa31BrawlerWaveGuard=0;TX.push({x:o.x,y:o.y-o.h-30,t:'СОКРУШАЮЩАЯ СЕРИЯ',l:.8,c:'#ffd166'})}}
    }
    if(o&&o.pi!=null){const st=sa31Stat(o.pi);if(st){const taken=Math.max(0,targetBefore-Math.max(0,o.hp));st.damageTaken+=taken}}
    if(o&&o.hp>0&&o.ch===8&&o.ev&&o.ev.sa31CounterLunge&&owner&&owner!==o&&owner.tm!==o.tm&&owner.mark>0&&owner.markTeam===o.tm&&(o.sa31CounterCd||0)<=0){o.sa31CounterTarget=owner;o.sa31CounterT=.24;o.sa31CounterCd=7;o.invuln=Math.max(o.invuln||0,.12);TX.push({x:o.x,y:o.y-o.h-22,t:'ОТВЕТНЫЙ ВЫПАД',l:.8,c:'#b5f5ff'});fx(o.x,o.y-o.h*.5,12,'#b5f5ff',210)}
    if(owner&&owner.ch===6&&owner.sa31NoVampHeal>0&&owner.hp>ownerBefore&&Number.isFinite(ownerBefore))owner.hp=ownerBefore;
    if(owner&&owner.pi!=null&&Number.isFinite(ownerBefore)&&owner.hp>ownerBefore){const st=sa31Stat(owner.pi);if(st)st.healing+=owner.hp-ownerBefore}
  };

  const _sa31Die=die;
  die=function(o){
    const alive=o&&o.hp>0,source=o&&credOf(o.lastHitSource),victimPi=o&&o.pi;
    _sa31Die(o);
    if(!alive||!o||o.hp>0||!G||G.demo)return;
    if(victimPi!=null){const st=sa31Stat(victimPi);if(st){st.deaths++;st.deathPositions.push({x:sa31Clamp(o.x/W,0,1),y:sa31Clamp(o.y/GY,0,1)});if(st.deathPositions.length>30)st.deathPositions.shift();sa31Event('Игрок '+(victimPi+1)+' погиб',victimPi,'#ff7373')}if(source&&source.pi!=null&&source.pi!==victimPi){const ks=sa31Stat(source.pi);if(ks){ks.kills++;ks.playerKills++}sa31Event('Игрок '+(source.pi+1)+' убил игрока '+(victimPi+1),source.pi,'#ffcf6e')}}
    else if(source&&source.pi!=null){const st=sa31Stat(source.pi);if(st){st.kills++;if(o.B)st.bossKills++;else if(o.z)st.zombieKills++}sa31Event(o.B?'Босс побеждён':o.z?'Зомби уничтожен':'Противник уничтожен',source.pi,o.B?'#d7a2ff':'#9ee3a4');if(o.dmgBy){for(const [idx,amount] of Object.entries(o.dmgBy)){const pi=+idx;if(pi===source.pi||pi<0||pi>2||amount<Math.max(20,o.mh*.16))continue;const ast=sa31Stat(pi);if(ast){ast.assists++;sa31Event('Помощь в устранении цели',pi,'#9cc8ff')}}}}
  };

  const _sa31Upd=upd;
  upd=function(e,dt){
    if(!e)return;
    const hasBlood=!!(e.ev&&e.ev.sa31BloodDebt),hasAcro=!!(e.ev&&e.ev.sa31AirIntercept),pressed=!!(e.in&&e.in.m&&!e.pm),ready=e.kc<=0&&e.hp>0&&!e.cl&&!e.z&&!e.B;
    const oldHP=e.hp,oldM=e.mh;
    e.sa31NoVampHeal=Math.max(0,(e.sa31NoVampHeal||0)-dt);
    e.sa31CounterCd=Math.max(0,(e.sa31CounterCd||0)-dt);
    e.sa31AirWindow=Math.max(0,(e.sa31AirWindow||0)-dt);
    if(e.sa31CounterT>0&&e.sa31CounterTarget&&e.sa31CounterTarget.hp>0){const t=e.sa31CounterTarget,dx=t.x-e.x,dy=(t.y-t.h*.5)-(e.y-e.h*.5);e.vx+=(Math.sign(dx||1)*1030-e.vx)*Math.min(1,dt*9);if(Math.abs(dy)>22)e.vy+=(sa31Clamp(dy*2,-280,280)-e.vy)*Math.min(1,dt*3);e.invuln=Math.max(e.invuln||0,.08);e.wallKick=Math.max(e.wallKick||0,.25)}
    if(e.sa31AirDashT>0&&e.sa31AirTarget&&e.sa31AirTarget.hp>0){const t=e.sa31AirTarget,dx=t.x-e.x,dy=(t.y-t.h*.5)-(e.y-e.h*.5);e.vx+=(Math.sign(dx||1)*920-e.vx)*Math.min(1,dt*8);e.vy+=(sa31Clamp(dy*2.2,-440,440)-e.vy)*Math.min(1,dt*5);e.wallKick=Math.max(e.wallKick||0,.2)}
    if(hasAcro&&pressed&&ready&&e.sa31AirWindow>0){e.in.m=0;}
    if(hasBlood&&pressed&&ready)e.in.m=0;
    _sa31Upd(e,dt);
    if(hasBlood&&pressed&&ready){
      const missing=e.mh-e.hp,debt=e.sa31BloodDebt||0;
      if(debt>1&&missing>1){const heal=Math.min(missing,debt);e.hp+=heal;e.sa31BloodDebt-=heal;e.sa31NoVampHeal=3;e.kc=20;e.kcMax=20;e.pm=1;fx(e.x,e.y-e.h*.5,24,'#c1121f',320);animeT('ring',e.x,e.y-e.h*.5,'#ff667d',{r:110,d:.55});TX.push({x:e.x,y:e.y-e.h-22,t:'ДОЛГ ВОЗВРАЩЁН · +'+Math.round(heal),l:1,c:'#ff8292'});sa31Event('Вампир вернул кровавый долг',e.pi,'#ff8292')}
      else if(debt<=1)TX.push({x:e.x,y:e.y-e.h-20,t:'НЕТ НАКОПЛЕННОЙ КРОВИ',l:.7,c:'#ff9ba7'});
      else TX.push({x:e.x,y:e.y-e.h-20,t:'ЗДОРОВЬЕ УЖЕ ПОЛНОЕ',l:.7,c:'#ff9ba7'});e.pm=1;
    }
    if(hasAcro&&pressed&&ready&&e.sa31AirWindow>0){
      const target=ents.filter(o=>o.hp>0&&o.tm!==e.tm&&!o.cl&&o!==e).sort((a,b)=>Math.hypot(a.x-e.x,a.y-e.y)-Math.hypot(b.x-e.x,b.y-e.y))[0];
      if(target&&Math.hypot(target.x-e.x,target.y-e.y)<620){e.sa31AirTarget=target;e.sa31AirDashT=.24;e.sa31AirWindow=0;e.sa31AirHit=0;e.invuln=Math.max(e.invuln||0,.16);e.kc=1.15;e.kcMax=1.15;e.pm=1;TX.push({x:e.x,y:e.y-e.h-22,t:'ВОЗДУШНЫЙ ПЕРЕХВАТ',l:.8,c:'#a9efff'});sa31Event('Акробат выполнил воздушный перехват',e.pi,'#a9efff')}
      else TX.push({x:e.x,y:e.y-e.h-20,t:'НЕТ ЦЕЛИ ДЛЯ ПЕРЕХВАТА',l:.65,c:'#ffb5a8'});
    }
    if(e.sa31CounterT>0){e.sa31CounterT=Math.max(0,e.sa31CounterT-dt);const t=e.sa31CounterTarget;if(t&&t.hp>0&&!e.sa31CounterDone&&Math.hypot(t.x-e.x,(t.y-t.h*.5)-(e.y-e.h*.5))<76){e.sa31CounterDone=1;hit(t,24*(e.dm||1),e,Math.sign(t.x-e.x)*260,0,1);const st=sa31Stat(e.pi);if(st)st.counterHits++;fx(t.x,t.y-t.h*.5,16,'#a7f1ff',230)}if(e.sa31CounterT<=0){e.sa31CounterTarget=null;e.sa31CounterDone=0}}
    if(e.sa31AirDashT>0){e.sa31AirDashT=Math.max(0,e.sa31AirDashT-dt);const t=e.sa31AirTarget;if(t&&t.hp>0){const dx=t.x-e.x,dy=(t.y-t.h*.5)-(e.y-e.h*.5);if(!e.sa31AirHit&&Math.hypot(dx,dy)<68){e.sa31AirHit=1;hit(t,20*(e.dm||1),e,Math.sign(dx||1)*280,0,1);const st=sa31Stat(e.pi);if(st)st.airInterceptHits++;fx(t.x,t.y-t.h*.5,14,'#9feaff',240);e.sa31AirDashT=0}}else e.sa31AirDashT=0}
    if(e.sa31AirDashT<=0)e.sa31AirTarget=null;
    if(e.pi!=null&&e.ev&&e.ev.sa31BloodDebt){const debt=e.sa31BloodDebt||0;if(debt>0)e.sa31BloodDebt=Math.min(e.mh*.35,debt)}
    if(e.pi!=null&&e.sa31StatsShotPressed){e.sa31StatsShotPressed=0}
    if(e.pi!=null&&pressed&&ready){const st=sa31Stat(e.pi);if(st)st.abilities++}
    if(e.hp>oldHP&&e.pi!=null){const st=sa31Stat(e.pi);if(st)st.healing+=e.hp-oldHP}
  };

  const _sa31FireStats=fire;
  fire=function(e){
    const weapon=e&&e.wp;
    if(e&&e.pi!=null&&G&&!G.demo){const st=sa31Stat(e.pi);if(st){st.shots++;const ws=sa31WeaponStat(e.pi,weapon);if(ws)ws.shots++}}
    _sa31FireStats(e);
    if(e&&e.attackId!=null&&weapon)SA31_ATTACK_WEAPONS.set(e.attackId,weapon);
    if(SA31_ATTACK_WEAPONS.size>600){const first=SA31_ATTACK_WEAPONS.keys().next().value;SA31_ATTACK_WEAPONS.delete(first)}
  };
  const _sa31UpdIT=updIT;
  updIT=function(dt){
    if(G&&G.sa31Mode==='arsenal')for(const item of IT)if(!item.kit&&!item.perk)item.life=0;
    const before=ents.filter(e=>e.pi!=null&&!e.cl).map(e=>[e,e.hp]);
    _sa31UpdIT(dt);
    for(const [e,hp] of before)if(e.hp>hp&&e.pi!=null){const st=sa31Stat(e.pi);if(st)st.healing+=e.hp-hp}
  };

  const _sa31DrawEvent=drawEvent;
  drawEvent=function(){_sa31DrawEvent();sa31DrawWorld()};
  const _sa31DrawScreen=drawEventScreen;
  drawEventScreen=function(){
    _sa31DrawScreen();
    if(!G||G.demo||!G.sa31Mode)return;
    cx.save();cx.setTransform(sc,0,0,sc,0,0);cx.textAlign='center';cx.font='bold 14px system-ui';cx.lineWidth=4;cx.strokeStyle='#07101c';cx.fillStyle='#f5eaff';
    if(G.sa31Mode==='swap'){const left=Math.max(0,(G.sa31SwapAt||sa31Now())-sa31Now());const t='ОБМЕН ТЕЛАМИ · '+left.toFixed(1)+' СЕК';cx.strokeText(t,VW/2,VH-58);cx.fillText(t,VW/2,VH-58)}
    if(G.sa31Mode==='arsenal'&&G.sa31Arsenal){const t='АРСЕНАЛ · '+WP[G.sa31Arsenal].n;cx.strokeText(t,VW/2,VH-58);cx.fillStyle=WP[G.sa31Arsenal].c;cx.fillText(t,VW/2,VH-58)}
    if(G.sa31Mode==='last'&&G.sa31Core){const c=G.sa31Core,t='РЕАКТОР · '+Math.ceil(c.hp)+' / '+c.mh;cx.strokeText(t,VW/2,VH-58);cx.fillStyle=SA31_COLORS.core;cx.fillText(t,VW/2,VH-58)}
    cx.restore();
  };
  const _sa31DrawE=drawE;
  drawE=function(e){_sa31DrawE(e);if(!e||e.hp<=0)return;if(e.sa31BloodDebt>0||e.sa31AirWindow>0){cx.save();cx.globalAlpha=.7+.2*Math.sin(G.t*12);cx.strokeStyle=e.sa31BloodDebt>0?'#ff7186':'#a9efff';cx.lineWidth=2.5;cx.beginPath();cx.arc(e.x,e.y-e.h*.5,24+Math.sin(G.t*8)*2,0,Math.PI*2);cx.stroke();cx.restore()}};

  function sa31Esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
  function sa31FmtTime(t){const s=Math.max(0,Math.floor(t||0));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
  function sa31SortedWeapons(st){return Object.entries(st.weapons||{}).map(([id,v])=>({id,...v})).sort((a,b)=>b.damage-a.damage)}
  function sa31ReportHTML(tab){
    const data=G&&G.sa31Stats;if(!data)return '';
    const active=data.players.map((p,i)=>({p,i})).filter(x=>x.p.participated||x.p.shots||x.p.damage||x.p.kills||x.p.deaths||x.p.healing||x.p.abilities||x.p.successfulDodges);
    const totalDamage=active.reduce((a,x)=>a+x.p.damage,0),totalHealing=active.reduce((a,x)=>a+x.p.healing,0),duration=sa31Now()-data.started;
    const mapPlatforms=[...(M&&M.pl||[]).map(p=>({x:p[0],y:p[1],w:p[2]})),...(DY&&DY.pl||[]).map(p=>({x:p.x,y:p.y,w:p.w}))].map(p=>'<span style="left:'+(p.x/W*100).toFixed(2)+'%;top:'+(p.y/GY*100).toFixed(2)+'%;width:'+(p.w/W*100).toFixed(2)+'%"></span>').join('');
    const ranked=active.length?active:data.players.map((p,i)=>({p,i}));
    const tabs=[['overview','Обзор'],['weapons','Оружие'],['timeline','Хронология']];
    let html='<div class="sa31-report"><div class="sa31-report-head"><b>БОЕВОЙ ОТЧЁТ'+(sa31ModeLabel()?' · '+sa31Esc(sa31ModeLabel().toUpperCase()):'')+'</b><span>'+sa31FmtTime(duration)+'</span></div><div class="sa31-report-tabs">'+tabs.map(([id,n])=>'<button class="'+(tab===id?'active':'')+'" onclick="sa31ReportTab(\''+id+'\')">'+n+'</button>').join('')+'</div>';
    if(tab==='weapons'){
      html+='<div class="sa31-report-scroll"><table><thead><tr><th>Игрок</th><th>Оружие</th><th>Выстрелы</th><th>Попадания</th><th>Попаданий на выстрел</th><th>Урон</th></tr></thead><tbody>';
      for(const {p,i} of active)for(const w of sa31SortedWeapons(p))html+='<tr><td>Игрок '+(i+1)+'</td><td><span class="sa31-dot" style="background:'+sa31Esc(WP[w.id]?.c||'#aaa')+'"></span>'+sa31Esc(WP[w.id]?.n||w.id)+'</td><td>'+w.shots+'</td><td>'+w.hits+'</td><td>'+(w.shots?(w.hits/w.shots).toFixed(2):'0.00')+'</td><td>'+Math.round(w.damage)+'</td></tr>';
      html+='</tbody></table></div>';
    }else if(tab==='timeline'){
      html+='<div class="sa31-report-scroll"><div class="sa31-timeline">'+(data.events.length?data.events.slice().reverse().map(ev=>'<div class="sa31-event"><time>'+sa31FmtTime(ev.t)+'</time><i style="background:'+sa31Esc(ev.color)+'"></i><span>'+sa31Esc(ev.label)+(ev.pi>=0?' · Игрок '+(ev.pi+1):'')+'</span></div>').join(''):'<p>Важных событий пока нет.</p>')+'</div></div>';
    }else{
      html+='<div class="sa31-summary-grid"><div><small>Общий урон</small><b>'+Math.round(totalDamage)+'</b></div><div><small>Общее лечение</small><b>'+Math.round(totalHealing)+'</b></div><div><small>Урон боссам</small><b>'+Math.round(data.players.reduce((a,p)=>a+p.bossDamage,0))+'</b></div>'+(data.mode==='last'?'<div><small>Урон по реактору</small><b>'+Math.round(G.sa31CoreDamage||0)+'</b></div>':'')+'<div><small>Время матча</small><b>'+sa31FmtTime(duration)+'</b></div></div><div class="sa31-report-scroll"><table><thead><tr><th>Игрок</th><th>Урон</th><th>DPS</th><th>Получено</th><th>Боссам</th><th>Убийства</th><th>Смерти</th><th>Помощь</th><th>Лечение</th></tr></thead><tbody>';
      data.players.forEach((p,i)=>{if(!p.participated&&!p.shots&&!p.damage&&!p.kills&&!p.deaths&&!p.healing)return;html+='<tr><td>Игрок '+(i+1)+'</td><td>'+Math.round(p.damage)+'</td><td>'+(duration>0?(p.damage/duration).toFixed(1):'0.0')+'</td><td>'+Math.round(p.damageTaken)+'</td><td>'+Math.round(p.bossDamage)+'</td><td>'+p.kills+'</td><td>'+p.deaths+'</td><td>'+p.assists+'</td><td>'+Math.round(p.healing)+'</td></tr>'});
      const bestDamage=ranked.slice().sort((a,b)=>b.p.damage-a.p.damage)[0],bestSupport=ranked.slice().sort((a,b)=>(b.p.healing+b.p.assists*25)-(a.p.healing+a.p.assists*25))[0],bestBoss=ranked.slice().sort((a,b)=>b.p.bossDamage-a.p.bossDamage)[0];
      html+='</tbody></table></div><div class="sa31-highlights"><div><b>Лучший урон</b><span>Игрок '+(bestDamage.i+1)+' · '+Math.round(bestDamage.p.damage)+' урона</span></div><div><b>Лучшая поддержка</b><span>Игрок '+(bestSupport.i+1)+' · '+Math.round(bestSupport.p.healing)+' лечения · '+bestSupport.p.assists+' помощи</span></div>';
      if(bestBoss.p.bossDamage>0)html+='<div><b>Охотник на боссов</b><span>Игрок '+(bestBoss.i+1)+' · '+Math.round(bestBoss.p.bossDamage)+' урона боссам</span></div>';
      for(const {p,i} of active)html+='<div><b>Игрок '+(i+1)+'</b><span>'+p.playerKills+' PvP · '+p.zombieKills+' зомби · '+p.bossKills+' боссов · '+p.abilities+' способностей · '+p.weaponInteractions+' взаимодействий оружия · '+p.successfulDodges+' уклонений · перехватов '+p.airInterceptHits+' · ответных выпадов '+p.counterHits+' · лучшая серия критов '+p.critStreakBest+'</span></div>';
      html+='</div><div class="sa31-deathmap"><b>Карта смертей</b><div class="sa31-deathmap-field">'+mapPlatforms+active.map(({p,i})=>p.deathPositions.map(pos=>'<i title="Игрок '+(i+1)+'" style="left:'+(pos.x*100).toFixed(1)+'%;top:'+(pos.y*100).toFixed(1)+'%;background:'+sa31Esc(COL[S.p[i]?.c]||'#fff')+'"></i>').join('')).join('')+'</div><small>Платформы показаны схематично; точки — места гибели игроков.</small></div>';
    }
    html+='</div>';return html;
  }
  function sa31RenderReport(tab){const el=$('sa31Report');if(el)el.innerHTML=sa31ReportHTML(tab||'overview')}
  function sa31UpdateEndLabel(){if(!G||G.sa31Mode!=='last')return;const title=$('et'),summary=$('es'),core=G.sa31Core;if(title)title.textContent=G.sa31CoreDefeated?'ОБОРОНА ПРОВАЛЕНА':'ПОРАЖЕНИЕ';if(summary)summary.textContent='Волн пройдено: '+Math.max(0,(G.wv||1)-1)+' · Реактор: '+Math.ceil(core?core.hp:0)+' / '+(core?core.mh:1850)}
  window.sa31ReportTab=function(tab){sa31RenderReport(['overview','weapons','timeline'].includes(tab)?tab:'overview')};
  const _sa31EndMatch=endMatch;
  endMatch=function(){_sa31EndMatch();sa31Event('Матч завершён',-1,'#ffd166');sa31UpdateEndLabel();sa31RenderReport('overview')};

  const _sa31EvoRender=evoRender;
  evoRender=function(){_sa31EvoRender();const el=$('eb');if(!el)return;const s=EV_UI.slot,pts=evoPts(s),entries=Object.entries(SA31_SIGNATURES);let h='<h2 style="margin:18px 0 6px">ПЕРСОНАЛЬНЫЕ ФИНАЛЬНЫЕ ЭВОЛЮЦИИ</h2><p style="margin:0 0 8px;color:#aeb8d0">У каждого класса будет собственная финальная механика. Сейчас персональные узлы доступны Дуэлянту, Вампиру, Акробату и Рукопашнику.</p><div class="evg">';for(const [ch,sig] of entries){const selected=evoSel(s,ch),owned=!!(selected&&selected.subs.includes('sa31_signature')),unlocked=!!selected,activeClass=EV_UI.ch===+ch;h+='<div class="evc '+(owned?'own':activeClass?'free':'free')+'"><div class="evh"><b>'+CH[ch].n+' · '+sig.name+'</b><span class="evcost">14 PTS</span></div><p class="evu">'+sig.up+'</p><p class="evd">Открывается в пятом ярусе выбранной ветки класса</p>'+(owned?'<small>Уже открыта</small>':unlocked&&pts>=14?'<small>Найди узел в пятом ярусе выбранной ветки</small>':'<small>Нужны выбранная ветка класса и 14 PTS</small>')+'</div>'}h+='</div>';$('eb').insertAdjacentHTML('beforeend',h)};

  const _sa31Help=hlp;
  hlp=function(){_sa31Help();const el=$('hb');if(el)el.insertAdjacentHTML('beforeend','<h2>Оружие версии 3.1</h2><p>Цепной ловец подтягивает врага к владельцу или владельца к платформе. Диск-разделитель распадается на три пробивающих диска. Электросеть ставится двумя узлами: Тесла заряжает её и может дистанционно активировать мины, а диски и бумеранги получают электрический заряд при пересечении.</p><h2>Режимы версии 3.1</h2><p>Обмен телами меняет классы игроков каждые 25 секунд. Арсенал выдаёт всем участникам одно случайное оружие на раунд. Последний рубеж — кооперативная защита реактора от зомби.</p><h2>Персональные финальные эволюции</h2><p>Дуэлянт получает ответный выпад по помеченному атакующему; Вампир копит часть нанесённого урона и может превратить запас в лечение; Акробат открывает воздушный перехват после успешного уклонения прыжком; Рукопашник выпускает ударную волну на каждом третьем критическом ударе серии.</p>')};
  window.sa31GetState=()=>({weapons:Object.keys(WP).filter(k=>['chain','split','enet'].includes(k)),modes:SA31_MODES.slice(),uniqueEvolutions:Object.keys(SA31_SIGNATURES).map(k=>({class:CH[+k].n,name:SA31_SIGNATURES[k].name})),report:!!G.sa31Stats});
})();
