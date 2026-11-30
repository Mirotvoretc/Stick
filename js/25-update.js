/* Stick Arena 3.0 update layer */
(()=>{
  const SA30_COOP_COST=5;
  const SA30_COOP={
    vanguard:{name:'Передний край',owner:'Штурмовик',ally:'Рукопашник',desc:'Оба получают на 18% меньше урона. При совместной способности — общий защитный импульс.',def:.82,skill:'ward'},
    crossfire:{name:'Перекрёстный огонь',owner:'Стрелок',ally:'Инженер',desc:'Оба наносят на 18% больше урона. Совместная способность выпускает залп по ближайшим врагам.',dm:1.18,skill:'volley'},
    bloodpact:{name:'Кровавый договор',owner:'Вампир',ally:'Берсерк',desc:'Оба восстанавливают 2 HP/с и наносят на 12% больше урона. Совместная способность создаёт кровавый взрыв.',dm:1.12,heal:2,skill:'blood'},
    afterimage:{name:'Следом за тенью',owner:'Призрак',ally:'Дуэлянт',desc:'Оба быстрее двигаются на 12%, а перезарядка способности сокращается на 15%. Совместная способность даёт короткий двойной рывок.',spd:1.12,cd:1.15,skill:'dash'},
    twinlink:{name:'Зеркальная связка',owner:'Двойник',ally:'Акробат',desc:'Оба наносят на 15% больше урона в воздухе и получают +10% скорости. Совместная способность создаёт отвлекающие копии.',dm:1.15,spd:1.10,skill:'decoy'},
    lifeline:{name:'Линия спасения',owner:'Медик',ally:'Шаман',desc:'Оба получают на 15% меньше урона и лечатся на 2,5 HP/с. Совместная способность лечит союзников рядом.',def:.85,heal:2.5,skill:'heal'},
    stormcall:{name:'Грозовой резонанс',owner:'Шаман',ally:'Бард',desc:'Оба наносят на 16% больше урона электричеством и получают +10% к скорости перезарядки.',dm:1.16,cd:1.10,skill:'storm'},
    ironbeat:{name:'Железный ритм',owner:'Рукопашник',ally:'Бард',desc:'Оба получают +15% к урону. Рукопашник дополнительно получает +10% к сопротивлению отбрасыванию. Совместная способность усиливает команду.',dm:1.15,skill:'rally'},
    huntmark:{name:'Метка добычи',owner:'Киллер',ally:'Стрелок',desc:'Оба наносят на 16% больше урона одной выбранной цели. Совместная способность помечает ближайших врагов.',dm:1.16,skill:'mark'},
    siege:{name:'Осадный протокол',owner:'Инженер',ally:'Штурмовик',desc:'Турель и барьер получают на 35% больше прочности, оба владельца наносят на 10% больше урона. Совместная способность ремонтирует конструкции.',dm:1.10,skill:'repair'},
    soulguard:{name:'Страж душ',owner:'Шаман',ally:'Вампир',desc:'Оба лечатся на 2 HP/с, а получаемый урон снижается на 12%. Совместная способность выпускает волну духов.',def:.88,heal:2,skill:'soul'},
    laststand:{name:'Последний рубеж',owner:'Классик',ally:'Медик',desc:'Оба получают на 22% меньше урона. При совместной способности создаётся мощная зона восстановления.',def:.78,skill:'sanctuary'}
  };
  const sa30ClassIndex=name=>CH.findIndex(c=>c.n===name);


  CH.push({n:'Бард',hp:285,sp:1.04,dm:1,bard:1,d:'285 HP. Способность начинает ритм из трёх ударов: нажимай способность в такт. Два точных попадания дают команде +10% урона и скорости, три — +15% на 9 секунд. Перезарядка 16 секунд.'});
  EVO[16]=mkEvo(
    EV('Купол гармонии','HP +25%, защита +8%',{hp:1.25,def:.92}),
    EV('Звёздный аккорд','урон +25%, усиление ритма',{dm:1.25,bardPow:1.1}),
    EV('Скоростная кода','ритм на 20% чаще, скорость +10%',{kcm:.8,sp:1.1})
  );
  if(!Array.isArray(EVOS.coop))EVOS.coop=[null,null,null];
  try{const saved=JSON.parse(localStorage.getItem(EVO_KEY)||'null');if(saved&&Array.isArray(saved.coop))EVOS.coop=saved.coop.slice(0,3)}catch(e){}
  EVOS.coop=EVOS.coop.map((id,i)=>{if(SA30_COOP[id])return id;if(['guard','tempo','spirit'].includes(id)){EVOS.spent[i]=Math.max(0,(EVOS.spent[i]||0)-4)}return null});evoSave();

  for(const key of Object.keys(EVO)){
    const D=EVO[key];
    for(const main of D.mains){
      const type=main.id==='dmg'?'bankai':main.id==='vit'?'domain':'awakening';
      const names={bankai:['Банкай: рассекающий мир','Каждый пятый успешный удар выпускает широкую волну клинка'],domain:['Расширение территории','Создаёт вокруг тебя домен: враги замедляются и получают периодический урон'],awakening:['Пробуждение предела','При 30% HP один раз за матч входит в пробуждение: +25% урона и +15% скорости на 5 секунд']}[type];
      if(!D.subs[main.id].some(n=>n.tier===5))D.subs[main.id].push({id:'t4a',tier:5,cost:14,n:names[0],up:names[1],dn:'Открывается после 4-го яруса',m:{animeUlt:type}});
    }
  }

  const _sa30BigMap=bigMap;
  bigMap=function(m){if(m&&m.fixedLayout)return;return _sa30BigMap(m)};

  MP.push(
    {n:'Плотина',g:['#142a3a','#6e9a9c'],h:'#344f5b',d:'n',s:12,p:'#627d86',t:'#a7e8e4',fixedLayout:1,pl:[[110,830,300],[420,690,260],[720,555,270],[1030,420,260],[1340,560,270],[1650,700,260],[1960,555,270],[2270,690,260],[2570,830,230],[760,300,220],[1900,300,220]]},
    {n:'Парк аттракционов',g:['#261744','#f18ab6'],h:'#44305f',d:'o',s:13,p:'#76466f',t:'#ffc2a3',fixedLayout:1,pl:[[90,830,290],[410,685,245],[700,535,245],[1010,395,230],[1650,395,230],[1940,535,245],[2250,685,245],[2520,830,270],[1050,760,190],[1780,760,190],[1380,320,180],[1510,320,180]]}
  );

  const _sa30LoadS=loadS;
  loadS=function(){_sa30LoadS();try{const v=JSON.parse(localStorage.getItem('sa_settings')||'null');if(v&&Array.isArray(v.maps)&&((v.maps.length===12&&v.maps.every((x,i)=>x===i))||(v.maps.length===13&&v.maps.every((x,i)=>x===i))))S.maps=Array.from({length:MP.length},(_,i)=>i)}catch(e){}};

  const _sa30BuildIX=buildIX;
  buildIX=function(){_sa30BuildIX();if(M.s!==13)return;const cx0=W*.5,cy0=555,rx=235,ry=165,n=6;DY.pl=DY.pl.filter(p=>p.k!=='ride');for(let i=0;i<n;i++){const a=i*Math.PI*2/n;DY.pl.push({k:'ride',id:i,solid:1,dx:0,dy:0,h:18,w:96,x:cx0+Math.cos(a)*rx-48,y:cy0+Math.sin(a)*ry,x0:cx0+Math.cos(a)*rx-48,y0:cy0+Math.sin(a)*ry,angle:a})}};
  const _sa30UpdIX=updIX;
  updIX=function(dt){_sa30UpdIX(dt);if(M.s!==13)return;const cx0=W*.5,cy0=555,rx=235,ry=165,period=18;for(const p of DY.pl){if(p.k!=='ride')continue;const ox=p.x,oy=p.y,a=G.t*Math.PI*2/period+p.id*Math.PI*2/6;p.x=cx0+Math.cos(a)*rx-p.w/2;p.y=cy0+Math.sin(a)*ry;p.dx=p.x-ox;p.dy=p.y-oy;p.angle=a}};
  const _sa30DrawIX=drawIX;
  drawIX=function(){if(M.s!==13){_sa30DrawIX();return}const all=DY.pl,rides=all.filter(p=>p.k==='ride');DY.pl=all.filter(p=>p.k!=='ride');_sa30DrawIX();DY.pl=all;for(const p of rides){cx.save();cx.translate(p.x+p.w/2,p.y+7);cx.rotate(Math.sin(p.angle)*.12);rr(-p.w/2,-8,p.w,16,'#633c69',cx,6);rr(-p.w/2+4,-7,p.w-8,5,'#ffb4a1',cx,4);cx.strokeStyle='#ffe0b6';cx.lineWidth=2;cx.beginPath();cx.moveTo(-p.w/2+10,-5);cx.lineTo(-p.w/2+10,-19);cx.lineTo(p.w/2-10,-19);cx.lineTo(p.w/2-10,-5);cx.stroke();cx.restore()}};

  const _sa30BgScene=bgScene;
  bgScene=function(c,s,q,Z){
    _sa30BgScene(c,s,q,Z);
    if(s===12){
      c.save();c.fillStyle='#455865';c.fillRect(800,235,1280,720);c.fillStyle='#667b85';c.fillRect(835,250,1210,680);c.fillStyle='#263f50';c.fillRect(860,290,1160,590);
      c.fillStyle='#718b91';c.beginPath();c.moveTo(800,270);c.lineTo(950,175);c.lineTo(1930,175);c.lineTo(2080,270);c.closePath();c.fill();
      c.fillStyle='#324955';c.fillRect(900,350,1120,60);c.fillStyle='#a5bbc0';for(let x=920;x<2000;x+=90)c.fillRect(x,330,24,90);
      c.fillStyle='#172c3a';c.fillRect(1080,470,720,360);c.fillStyle='#3d6c7d';for(let x=1110;x<1780;x+=100){c.fillRect(x,500,54,300);c.fillStyle='#8fd7dc55';c.fillRect(x+8,500,14,300);c.fillStyle='#3d6c7d'}
      c.fillStyle='#7ed6dc';c.globalAlpha=.4;c.fillRect(0,GY-110,W,120);c.globalAlpha=1;c.strokeStyle='#b9ffff';c.lineWidth=4;c.beginPath();c.moveTo(0,GY-108);c.lineTo(W,GY-108);c.stroke();c.restore();
    }else if(s===13){
      c.save();const x=W*.5,y=555,rx=235,ry=165;c.strokeStyle='#b98ac9';c.lineWidth=17;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.stroke();c.strokeStyle='#f7c5e0';c.lineWidth=5;c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.stroke();
      for(let i=0;i<6;i++){const a=i*Math.PI/3;c.strokeStyle='#b9a2c2';c.lineWidth=7;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*rx,y+Math.sin(a)*ry);c.stroke();c.fillStyle='#ffb3a5';c.beginPath();c.arc(x+Math.cos(a)*rx,y+Math.sin(a)*ry,13,0,Math.PI*2);c.fill()}
      c.fillStyle='#f6d4a9';c.beginPath();c.arc(x,y,23,0,Math.PI*2);c.fill();c.strokeStyle='#6d4c77';c.lineWidth=7;c.stroke();
      c.strokeStyle='#624d83';c.lineWidth=20;c.beginPath();c.moveTo(260,GY-90);c.quadraticCurveTo(520,GY-300,790,GY-105);c.quadraticCurveTo(1030,GY+25,1260,GY-145);c.quadraticCurveTo(1500,GY-330,1800,GY-115);c.quadraticCurveTo(2110,GY+10,2570,GY-210);c.stroke();
      c.strokeStyle='#ffb9cf';c.lineWidth=5;c.beginPath();c.moveTo(260,GY-90);c.quadraticCurveTo(520,GY-300,790,GY-105);c.quadraticCurveTo(1030,GY+25,1260,GY-145);c.quadraticCurveTo(1500,GY-330,1800,GY-115);c.quadraticCurveTo(2110,GY+10,2570,GY-210);c.stroke();
      for(let i=0;i<12;i++){const ax=170+i*225,hy=240+(i%3)*47;c.fillStyle=i%2?'#ff8b89':'#f8cb86';c.beginPath();c.moveTo(ax,hy+28);c.lineTo(ax+20,hy-8);c.lineTo(ax+40,hy+28);c.closePath();c.fill();c.fillStyle='#fff0c4';c.fillRect(ax+17,hy+8,6,12)}c.restore();
    }
  };

  function sa30DamSurface(){const t=(G.t||0)%32,low=1060,high=645;if(t<9)return low;if(t<16)return low+(high-low)*((t-9)/7);if(t<21)return high;if(t<29)return high+(low-high)*((t-21)/8);return low}
  function sa30DamWarning(){const t=(G.t||0)%32;return t>=7&&t<9}
  const _sa30Step=step;
  step=function(dt){const old=G.t||0;_sa30Step(dt);const elapsed=Math.max(0,(G.t||0)-old);if(M.s!==12||G.demo||!elapsed){if(M.s!==12&&G.damSurface!=null)G.damSurface=null;return}const surface=sa30DamSurface();G.damSurface=surface;for(const e of ents){if(e.hp<=0||e.B&&e.bat>0)continue;if(e.y>surface+8){e.damWater=(e.damWater||0)+elapsed;e.vy=Math.min(e.vy,-30*elapsed);if(e.damWater>=1){e.damWater-=1;hit(e,5,null,0,0,1)}}else e.damWater=0}};
  const _sa30DrawEvent=drawEvent;
  drawEvent=function(){_sa30DrawEvent();if(M.s!==12||G.demo)return;const y=G.damSurface==null?sa30DamSurface():G.damSurface;cx.save();const gr=cx.createLinearGradient(0,y,0,H);gr.addColorStop(0,'rgba(96,221,225,.34)');gr.addColorStop(1,'rgba(19,93,135,.62)');cx.fillStyle=gr;cx.fillRect(0,y,W,H-y);cx.strokeStyle='#c2ffff';cx.lineWidth=3;cx.beginPath();for(let x=0;x<=W;x+=20){const yy=y+Math.sin(x*.018+G.t*3)*5; if(x===0)cx.moveTo(x,yy);else cx.lineTo(x,yy)}cx.stroke();cx.restore()};
  const _sa30DrawEventScreen=drawEventScreen;
  drawEventScreen=function(){_sa30DrawEventScreen();if(M.s!==12||G.demo)return;const t=(G.t||0)%32,y=sa30DamSurface();cx.save();cx.textAlign='center';cx.font='bold 17px system-ui';cx.lineWidth=4;cx.strokeStyle='#09131d';const label=sa30DamWarning()?'ПЛОТИНА: ВОДА ПОДНИМЕТСЯ!':t>=9&&t<29?'ПОДЪЁМ ВОДЫ · ИЩИ ВЫСОТУ':'ПЛОТИНА · УРОВЕНЬ ВОДЫ НИЗКИЙ';cx.strokeText(label,VW/2,VH-34);cx.fillStyle=sa30DamWarning()?'#ffe08a':'#b9f4f4';cx.fillText(label,VW/2,VH-34);cx.restore()};

  const _sa30CredOf=credOf;
  credOf=function(s){if(s&&s.cl&&s.own)return s.own;return _sa30CredOf(s)};
  const _sa30Hit=hit;
  hit=function(o,d,s,kx,fz,np,aid){
    if(o&&o.ch===10&&(o.acroDodge||0)>0){if(R()<.5)fx(o.x,o.y-o.h*.55,5,'#9eeaff',110);return}
    const owner=credOf(s);let dmg=d;
    if(owner&&owner!==o){
      if(owner.ch===10&&(!owner.og||(owner.acroAirDamageT||0)>0))dmg*=1.1;
      if((owner.stormBuffT||0)>0)dmg*=1.15;
      if((owner.bardBuffT||0)>0)dmg*=owner.bardBuffMul||1.1;
      if(owner.coopDm)dmg*=owner.coopDm;if(owner.coopRallyT>0)dmg*=owner.coopRallyDm||1.28;
      if(owner.animeWakeT>0)dmg*=1.25;
      if(owner.ch===4){const clone=ents.find(x=>x.cl&&x.own===owner&&x.hp>0);if(clone&&Math.abs(owner.y-clone.y)<180&&Math.abs(o.y-owner.y)<180&&Math.abs(o.y-clone.y)<180&&(owner.x-o.x)*(clone.x-o.x)<0&&Math.abs(owner.x-o.x)<440&&Math.abs(clone.x-o.x)<440)dmg*=1.2}
    }
    if(o&&o.coopDef)dmg*=o.coopDef;
    const before=o?o.hp:0;_sa30Hit(o,dmg,s,kx,fz,np,aid);
    if(owner&&owner.hp>0&&owner.ev&&owner.ev.animeUlt==='bankai'&&!owner.sa30BankaiGuard&&o&&o.hp<before&&o.tm!==owner.tm){
      owner.sa30BankaiHits=(owner.sa30BankaiHits||0)+1;
      if(owner.sa30BankaiHits>=5){owner.sa30BankaiHits=0;owner.sa30BankaiGuard=1;const wave=Math.max(8,Math.round(dmg*.34));animeT('slash',o.x,o.y-o.h*.5,'#e6c6ff',{a:0,r:220,d:.5});animeT('lines',o.x,o.y-o.h*.5,'#ffffff',{r:190,d:.38,n:24});cutIn('БАНКАЙ','РАССЕКАЮЩИЙ МИР','#c9a4ff');for(const q of ents)if(q.hp>0&&q.tm!==owner.tm&&q!==o&&Math.hypot(q.x-o.x,q.y-q.h*.5-(o.y-o.h*.5))<210)_sa30Hit(q,wave,owner,Math.sign(q.x-o.x)*120,0,1,aid);owner.sa30BankaiGuard=0}
    }
  };

  const _sa30Phase=phase;
  phase=function(p,o){const had=!!(p.gp&&p.gp.includes(o)),v=_sa30Phase(p,o);if(v&&!had&&o.ch===3){o.ghostSpeedT=1;TX.push({x:o.x,y:o.y-o.h-22,t:'+20% СКОРОСТИ',l:.75,c:'#bfeaff'});fx(o.x,o.y-o.h*.5,12,'#bfeaff',190)}return v};

  const _sa30Die=die;
  die=function(o){if(o&&o.cl&&o.own&&!o.sa30CloneBurst){o.sa30CloneBurst=1;fx(o.x,o.y-o.h*.5,24,'#8deaff',270);animeT('ring',o.x,o.y-o.h*.5,'#a8eeff',{r:88,d:.45});for(const q of ents)if(q.hp>0&&q.tm!==o.tm&&Math.hypot(q.x-o.x,q.y-q.h*.5-(o.y-o.h*.5))<92)_sa30Hit(q,18,o.own,Math.sign(q.x-o.x)*110,0,1)}return _sa30Die(o)};

  function sa30BrawlerCrit(e){const streak=e.critStreak||0,hpRatio=e.mh>0?cl(e.hp/e.mh,0,1):1,lowHpBonus=(1-hpRatio)*.20,chance=Math.min(.8,.25+((e.ev&&e.ev.crit)||0)+streak*.02+lowHpBonus);if(R()<chance){e.critStreak=streak+1;const mult=1+Math.min(5,streak)*.2;e.brawlerCritMult=mult;if(streak>0)TX.push({x:e.x,y:e.y-e.h-39,t:'СЕРИЯ КРИТА ×'+mult.toFixed(1),l:.8,c:'#ffd166'});return true}e.critStreak=0;e.brawlerCritMult=1;return false}

  function sa30CoopStats(e){
    const out={dm:1,cd:1,def:1,spd:1,heal:0,skill:null};
    if(!e||e.pi==null||!Array.isArray(EVOS.coop))return out;
    const seen=new Set();
    for(const owner of ents){
      if(owner.hp<=0||owner.pi==null||owner.cl)continue;
      const cfg=SA30_COOP[EVOS.coop[owner.pi]];
      if(!cfg||owner.ch!==sa30ClassIndex(cfg.owner))continue;
      let ally=null,nearest=520;
      for(const q of ents){
        if(q.hp<=0||q.pi==null||q.cl||q===owner||q.tm!==owner.tm||q.ch!==sa30ClassIndex(cfg.ally))continue;
        const d=Math.hypot(q.x-owner.x,(q.y-q.h*.5)-(owner.y-owner.h*.5));
        if(d<=nearest){nearest=d;ally=q}
      }
      if(!ally||(e!==owner&&e!==ally))continue;
      const pair=cfg.owner+':'+cfg.ally+':'+Math.min(owner.pi,ally.pi)+':'+Math.max(owner.pi,ally.pi);
      if(seen.has(pair))continue;seen.add(pair);
      if(cfg.dm)out.dm=Math.max(out.dm,cfg.dm);
      if(cfg.cd)out.cd=Math.max(out.cd,cfg.cd);
      if(cfg.def)out.def=Math.min(out.def,cfg.def);
      if(cfg.spd)out.spd=Math.max(out.spd,cfg.spd);
      if(cfg.heal)out.heal+=cfg.heal;
      out.skill=cfg.skill;
    }
    return out;
  }
  function sa30CoopPulse(e){
    if(!e||e.pi==null)return;
    const direct=SA30_COOP[EVOS.coop[e.pi]];
    if(!direct||e.ch!==sa30ClassIndex(direct.owner)){
      for(const owner of ents){if(owner===e||owner.hp<=0||owner.pi==null||owner.cl)continue;const link=SA30_COOP[EVOS.coop[owner.pi]];if(!link||owner.ch!==sa30ClassIndex(link.owner))continue;if(e.ch!==sa30ClassIndex(link.ally)||e.tm!==owner.tm)continue;sa30CoopPulse(owner);return}
      return;
    }
    const cfg=direct;
    let ally=null,dist=520;
    for(const q of ents){if(q===e||q.hp<=0||q.pi==null||q.cl||q.tm!==e.tm||q.ch!==sa30ClassIndex(cfg.ally))continue;const d=Math.hypot(q.x-e.x,(q.y-q.h*.5)-(e.y-e.h*.5));if(d<dist){dist=d;ally=q}}
    if(!ally)return;
    if(e.sa30AbilityStamp==null||ally.sa30AbilityStamp==null)return;
    if(Math.abs(e.sa30AbilityStamp-ally.sa30AbilityStamp)>2.4)return;
    if((e.sa30CoopCd||0)>0||(ally.sa30CoopCd||0)>0)return;
    e.sa30CoopCd=ally.sa30CoopCd=24;e.sa30AbilityStamp=ally.sa30AbilityStamp=0;
    const midX=(e.x+ally.x)*.5,midY=(e.y+ally.y)*.5;
    const foes=ents.filter(o=>o.hp>0&&o.tm!==e.tm&&!o.cl);
    const pulse=(color,r)=>{animeT('ring',midX,midY,color,{r,d:.7});animeT('lines',midX,midY,'#fff',{r:r*.78,d:.45,n:24});G.sh=Math.max(G.sh,7)};
    if(cfg.skill==='ward'){for(const q of[e,ally]){q.invuln=Math.max(q.invuln||0,.9);q.coopShieldT=5}pulse('#9bd8ff',220)}
    else if(cfg.skill==='volley'||cfg.skill==='blood'||cfg.skill==='storm'||cfg.skill==='soul'){const radius=cfg.skill==='storm'?390:300;for(const o of foes){const d=Math.hypot(o.x-midX,o.y-o.h*.5-midY);if(d>radius)continue;const dmg=cfg.skill==='blood'?58:cfg.skill==='storm'?48:cfg.skill==='soul'?42:50;hit(o,dmg,e,Math.sign(o.x-midX||1)*260,-110,1)}pulse(cfg.skill==='blood'?'#d34b65':cfg.skill==='storm'?'#7fe8ff':cfg.skill==='soul'?'#b58cff':'#f3d28a',radius)}
    else if(cfg.skill==='heal'||cfg.skill==='sanctuary'){for(const q of ents){if(q.hp<=0||q.tm!==e.tm||q.cl||Math.hypot(q.x-midX,q.y-q.h*.5-midY)>300)continue;q.hp=Math.min(q.mh,q.hp+(cfg.skill==='sanctuary'?65:48));q.stun=0;q.bn=0;q.br=0;TX.push({x:q.x,y:q.y-q.h-15,t:'+ЛЕЧЕНИЕ',l:.8,c:'#8de6a0'})}pulse('#8de6a0',300)}
    else if(cfg.skill==='dash'){for(const q of[e,ally]){q.invuln=Math.max(q.invuln||0,.35);q.vx=(q.f||1)*720;q.vy=-180}pulse('#b9c9ff',190)}
    else if(cfg.skill==='decoy'){for(const q of[e,ally]){q.coopDecoyT=5;fx(q.x,q.y-q.h*.5,24,'#b4eaff',300)}pulse('#b4eaff',210)}
    else if(cfg.skill==='rally'||cfg.skill==='mark'){for(const q of[e,ally]){q.coopRallyT=8;q.coopRallyDm=1.28}if(cfg.skill==='mark'){const target=foes.sort((a,b)=>Math.hypot(a.x-midX,a.y-midY)-Math.hypot(b.x-midX,b.y-midY)).slice(0,4);for(const o of target){o.mark=5;o.markTeam=e.tm}}pulse('#ffd166',250)}
    else if(cfg.skill==='repair'){for(const t of TUR)if(t.hp>0&&t.tm===e.tm&&Math.hypot(t.x-midX,t.y-midY)<420)t.hp=Math.min(t.mh,t.hp+55);for(const w of WALLS)if(w.hp>0&&w.tm===e.tm&&Math.hypot(w.x-midX,w.y-midY)<420)w.hp=Math.min(w.mh,w.hp+45);pulse('#a7d6bf',250)}
    TX.push({x:midX,y:midY-70,t:'СОВМЕСТНЫЙ НАВЫК · '+cfg.name.toUpperCase(),l:1.35,c:'#ffe2a1',s:18});
  }


  function sa30BardPulse(e){if(!e||!e.bardSeq)return;const s=e.bardSeqT||0;if(s>(e.bardNext||.65)+.22){e.bardSeq++;e.bardNext=(e.bardNext||.65)+.72;TX.push({x:e.x,y:e.y-e.h-22,t:'МИМО',l:.55,c:'#ff9d9d'});if(e.bardSeq>3)sa30BardFinish(e)}}
  function sa30BardFinish(e){const hits=e.bardHits||0;e.bardSeq=0;e.bardSeqT=0;if(hits>=2){const duration=hits===3?9:7,mul=hits===3?1.15:1.10;for(const a of ents)if(a.hp>0&&a.pi!=null&&!a.cl&&a.tm===e.tm&&Math.hypot(a.x-e.x,a.y-a.h*.5-(e.y-e.h*.5))<560){a.bardBuffT=duration;a.bardBuffMul=mul;a.bardSpeedMul=mul;fx(a.x,a.y-a.h*.55,12,'#e8a9ff',210)}TX.push({x:e.x,y:e.y-e.h-20,t:hits===3?'ИДЕАЛЬНАЯ ГАРМОНИЯ!':'ГАРМОНИЯ!',l:1.3,c:'#f0b5ff',s:22});cutIn(hits===3?'ИДЕАЛЬНЫЙ РИТМ':'ГАРМОНИЯ','БАРД',hits===3?'#f0b5ff':'#b9d8ff')}else{TX.push({x:e.x,y:e.y-e.h-20,t:'РИТМ НЕ СЛОЖИЛСЯ',l:1,c:'#ff9999'})}}
  function sa30BardInput(e,pressed,held,dt){if(!e.bardSeq&&pressed&&e.kc<=0){e.bardSeq=1;e.bardSeqT=0;e.bardNext=.65;e.bardHits=0;e.kc=16;e.kcMax=16;animeT('ring',e.x,e.y-e.h*.5,'#e8a9ff',{r:120,d:.5});TX.push({x:e.x,y:e.y-e.h-18,t:'ПОЙМАЙ РИТМ · 3 УДАРА',l:1,c:'#e8a9ff',s:18})}else if(e.bardSeq&&pressed){const delta=Math.abs((e.bardSeqT||0)-(e.bardNext||.65));if(delta<=.2){e.bardHits=(e.bardHits||0)+1;e.bardSeq++;e.bardNext=(e.bardNext||.65)+.72;animeT('star',e.x,e.y-e.h*.7,'#f3d0ff',{r:42,d:.3});TX.push({x:e.x,y:e.y-e.h-24,t:'В ТАКТ! '+e.bardHits+'/3',l:.65,c:'#e8b6ff'});if(e.bardSeq>3)sa30BardFinish(e)}else if((e.bardSeqT||0)<(e.bardNext||.65)-.2)TX.push({x:e.x,y:e.y-e.h-20,t:'РАНО!',l:.5,c:'#ffbc83'})}if(e.bardSeq){e.bardSeqT=(e.bardSeqT||0)+dt;sa30BardPulse(e)}}

  const _sa30Upd=upd;
  upd=function(e,dt){
    if(!e)return;const ch=CH[e.ch],abilityHeld=!!(e.in&&e.in.m),abilityPressed=abilityHeld&&!e.sa30CoopAbilityDown,held=!!(ch&&ch.bard&&e.in&&e.in.m),pressed=held&&!e.sa30BardDown;e.sa30CoopAbilityDown=abilityHeld;if(abilityPressed&&e.pi!=null)e.sa30AbilityStamp=G.t||0;e.sa30CoopCd=Math.max(0,(e.sa30CoopCd||0)-dt);
    if(ch&&ch.bard){e.sa30BardDown=held;if(e.in&&held)e.in.m=0;sa30BardInput(e,pressed,held,dt)}
    e.ghostSpeedT=Math.max(0,(e.ghostSpeedT||0)-dt);e.acroDodge=Math.max(0,(e.acroDodge||0)-dt);e.acroAirDamageT=Math.max(0,(e.acroAirDamageT||0)-dt);e.stormBuffT=Math.max(0,(e.stormBuffT||0)-dt);e.bardBuffT=Math.max(0,(e.bardBuffT||0)-dt);e.kitRegenT=Math.max(0,(e.kitRegenT||0)-dt);e.sirenT=Math.max(0,(e.sirenT||0)-dt);e.coopRallyT=Math.max(0,(e.coopRallyT||0)-dt);e.coopShieldT=Math.max(0,(e.coopShieldT||0)-dt);e.coopDecoyT=Math.max(0,(e.coopDecoyT||0)-dt);
    const cs=sa30CoopStats(e);e.coopDm=cs.dm;e.coopCd=cs.cd;e.coopDef=cs.def*(e.coopShieldT>0?.72:1);e.coopSpd=cs.spd;e.coopHeal=cs.heal;
      if(e.ev&&e.ev.animeUlt==='awakening'&&!e.animeAwakened&&e.hp>0&&e.hp<=e.mh*.3){e.animeAwakened=1;e.animeWakeT=5;e.invuln=Math.max(e.invuln||0,.35);animeT('ring',e.x,e.y-e.h*.5,'#ffcf70',{r:190,d:.8});animeT('star',e.x,e.y-e.h*.5,'#fff0b0',{r:100,d:.65});cutIn('ПРОБУЖДЕНИЕ','ПРЕДЕЛ СНЯТ','#ffd176');TX.push({x:e.x,y:e.y-e.h-18,t:'УРОН +25% · СКОРОСТЬ +15%',l:1.3,c:'#ffd176'})}
    e.animeWakeT=Math.max(0,(e.animeWakeT||0)-dt);
    if(e.ev&&e.ev.animeUlt==='domain'){
      e.animeDomainCd=e.animeDomainCd==null?7:Math.max(0,e.animeDomainCd-dt);e.animeDomainT=Math.max(0,(e.animeDomainT||0)-dt);e.animeDomainPulse=(e.animeDomainPulse||0)+dt;
      if(e.animeDomainT<=0&&e.animeDomainCd<=0&&ents.some(o=>o.hp>0&&o.tm!==e.tm&&Math.hypot(o.x-e.x,o.y-o.h*.5-(e.y-e.h*.5))<430)){e.animeDomainT=4.5;e.animeDomainCd=23;e.animeDomainPulse=1;animeT('ring',e.x,e.y-e.h*.5,'#a68cff',{r:270,d:.9});cutIn('РАСШИРЕНИЕ ТЕРРИТОРИИ','ДОМЕН','#a68cff')}
      if(e.animeDomainT>0&&e.animeDomainPulse>=.8){e.animeDomainPulse=0;for(const o of ents)if(o.hp>0&&o.tm!==e.tm&&Math.hypot(o.x-e.x,o.y-o.h*.5-(e.y-e.h*.5))<255){o.tslow=Math.max(o.tslow||0,.9);_sa30Hit(o,7,e,0,0,1)}}
    }
    const oldSpm=e.spm,spd=(e.ghostSpeedT>0?1.2:1)*(e.bardBuffT>0?(e.bardSpeedMul||1.1):1)*(e.animeWakeT>0?1.15:1)*(cs.spd||1);if(spd!==1)e.spm=(oldSpm||1)*spd;
    const oldX=e.x,oldY=e.y;
    if(ch&&ch.bard&&e.in&&held)e.in.m=0;
    _sa30Upd(e,dt);
    if(ch&&ch.bard&&e.in)e.in.m=held;
    e.spm=oldSpm;
    if(e.kitRegenT>0&&e.hp>0&&e.hp<e.mh){e.kitRegenClock=(e.kitRegenClock||0)+dt*6;if(e.kitRegenClock>=1){const n=Math.floor(e.kitRegenClock);e.kitRegenClock-=n;e.hp=Math.min(e.mh,e.hp+n);if(n>0)TX.push({x:e.x,y:e.y-e.h-12,t:'+'+n,l:.55,c:'#7ee08a'})}}else e.kitRegenClock=0;
    if(cs.heal>0&&e.hp>0)e.hp=Math.min(e.mh,e.hp+cs.heal*dt);if(e.coopRallyT>0)e.coopDm=Math.max(e.coopDm||1,e.coopRallyDm||1.28);if(abilityPressed)sa30CoopPulse(e);
    if(e.hp>0&&!e.cl&&!e.z&&!e.B){for(const w of WALLS){if(w.hp<=0||w.tm!==e.tm||w.src===e||!w.src||w.src.ch!==9)continue;const vertical=e.y>w.y-8&&e.y-e.h<w.bottom+8,cross=((oldX-w.x)*(e.x-w.x)<=0)&&Math.abs(e.x-oldX)>2&&Math.min(Math.abs(oldX-w.x),Math.abs(e.x-w.x))<112;if(cross&&vertical){e.stormBuffT=3;TX.push({x:e.x,y:e.y-e.h-18,t:'+15% УРОНА',l:1,c:'#ffbd7b'});fx(e.x,e.y-e.h*.5,12,'#ffbd7b',210);break}}}
  };

  const _sa30Fire=fire;
  fire=function(e){
    if(e&&e.wp==='siren'){
      const w=WP.siren,aid=typeof slimeNewAttack==='function'?slimeNewAttack(e,'siren'):null;e.attackId=aid;e.cd=w.cd*(e.ev&&e.ev.cdm||1)*mastCd(e);e.rc=.18;
      let count=0;for(const o of ents)if(o.hp>0&&o.tm!==e.tm&&Math.hypot(o.x-e.x,o.y-o.h*.5-(e.y-e.h*.5))<330){o.stun=Math.max(o.stun||0,.7);if(o.z){o.sirenT=4;o.sirenTarget=e}count++}
      animeT('ring',e.x,e.y-e.h*.5,'#ff9cdb',{r:350,d:.65});animeT('lines',e.x,e.y-e.h*.5,'#ffe0f4',{r:240,d:.45,n:28});fx(e.x,e.y-e.h*.5,25,'#ff9cdb',360);G.sh=Math.max(G.sh,4);TX.push({x:e.x,y:e.y-e.h-18,t:'СИРЕНА · '+count+' ЦЕЛЕЙ',l:1,c:'#ffb8e4',s:20});use(e);return;
    }
    const weapon=e&&e.wp,before=P.length;if(e&&e.ch===10&&!e.og)e.acroAirDamageT=Math.max(e.acroAirDamageT||0,.65);_sa30Fire(e);if(weapon==='dual'&&P.length>before){const p=P[before];P.push({...p,x:e.x-e.f*22*e.sz,vx:-p.vx,vy:p.vy})}
  };
  const _sa30ZTarget=zTgt;
  zTgt=function(e){if(e.sirenT>0&&e.sirenTarget&&e.sirenTarget.hp>0)return e.sirenTarget;return _sa30ZTarget(e)};
  const _sa30Gun=gun;
  gun=function(w,e){if(w==='dual'){cx.save();_sa30Gun('pistol',e);cx.translate(0,-9);cx.rotate(-.08);_sa30Gun('pistol',e);cx.restore();return}if(w==='siren'){cx.save();rr(-15,-8,31,16,'#743d70',cx,7);rr(-11,-5,23,10,'#ed9bd3',cx,5);cx.strokeStyle='#ffe4f6';cx.lineWidth=2;cx.beginPath();cx.arc(0,0,7,0,Math.PI*2);cx.stroke();cx.restore();return}_sa30Gun(w,e)};

  const _sa30DrawE=drawE;
  drawE=function(e){_sa30DrawE(e);if(e.animeDomainT>0){cx.save();cx.globalAlpha=.24+.12*Math.sin(G.t*9);cx.strokeStyle='#b8a0ff';cx.lineWidth=5;cx.setLineDash([14,10]);cx.beginPath();cx.arc(e.x,e.y-e.h*.5,255,0,Math.PI*2);cx.stroke();cx.setLineDash([]);cx.globalAlpha=.1;cx.fillStyle='#a68cff';cx.beginPath();cx.arc(e.x,e.y-e.h*.5,255,0,Math.PI*2);cx.fill();cx.restore()}};

  const _sa30Draw=draw;
  draw=function(){_sa30Draw();let active=0;for(const e of ents)if(e.ch===16&&e.bardSeq>0&&e.hp>0)active++;if(!active)return;cx.save();cx.setTransform(sc,0,0,sc,0,0);let index=0;for(const e of ents){if(e.ch!==16||e.bardSeq<=0||e.hp<=0)continue;const x=VW/2,y=VH-130-index*45;index++;rr(x-150,y-20,300,40,'#170f25dd',cx,12);cx.strokeStyle='#e6a9ff';cx.lineWidth=2;cx.strokeRect(x-138,y-7,276,12);const t=cl((e.bardSeqT||0)/2.8,0,1);cx.fillStyle='#9a70c9';cx.fillRect(x-138,y-7,276*t,12);const bx=x-138+276*cl((e.bardNext||.65)/2.8,0,1);cx.fillStyle='#fff0ff';cx.beginPath();cx.arc(bx,y-1,7,0,Math.PI*2);cx.fill();cx.textAlign='center';cx.font='bold 13px system-ui';cx.fillStyle='#f1d4ff';cx.fillText('РИТМ · '+(e.bardHits||0)+'/3 · нажми в момент импульса',x,y+27)}cx.restore()};

  const _sa30EvoRender=evoRender;
  window.sa30CoopToggle=function(id){const s=EV_UI.slot;if(!SA30_COOP[id]||s<0||s>2)return;const cur=EVOS.coop[s]||null;if(cur===id){EVOS.coop[s]=null;EVOS.spent[s]=Math.max(0,(EVOS.spent[s]||0)-SA30_COOP_COST)}else if(cur){EVOS.coop[s]=id}else if(evoPts(s)>=SA30_COOP_COST){EVOS.coop[s]=id;EVOS.spent[s]=(EVOS.spent[s]||0)+SA30_COOP_COST}else{TX.push({x:W/2,y:300,t:'НУЖНО 5 PTS',l:1,c:'#ffd166'})}evoSave();evoRender()};
  evoRender=function(){_sa30EvoRender();const el=$('eb');if(!el)return;const s=EV_UI.slot,pts=evoPts(s),current=EVOS.coop[s]||null,ownClass=CH[S.p[s]?.ch??0]?.n||'Классик';let h='<section class="sa30-coop"><h2>СВЯЗКИ КЛАССОВ</h2><p class="sa30-coop-intro">Выбери узел под класс текущего игрока. Он активируется только если рядом живой союзник указанного класса из той же команды (520 единиц). Оба получают пассивный бонус. Если оба применят способность в течение 2,4 секунды — сработает общий навык. Стоимость узла: 5 PTS.</p><div class="evg">';for(const id of Object.keys(SA30_COOP)){const n=SA30_COOP[id],owned=current===id,validOwner=ownClass===n.owner,can=pts>=SA30_COOP_COST||!!current;h+=`<article class="evc sa30-coop-card ${owned?'own':''} ${validOwner?'':'lock'}"><div class="evh"><b>${n.name}</b><span class="evcost">${SA30_COOP_COST} PTS</span></div><div class="sa30-coop-pair"><span>${n.owner}</span><i>+</i><span>${n.ally}</span></div><p class="evu">${n.desc}</p><p class="evd">Твой класс: ${ownClass===n.owner?'подходит':n.owner+' — узел недоступен для этого класса'}</p><p class="sa30-coop-skill">Совместный навык: <b>${({ward:'Общий заслон',volley:'Перекрёстный залп',blood:'Кровавый взрыв',dash:'Двойной рывок',decoy:'Ложные цели',heal:'Экстренное лечение',storm:'Грозовой резонанс',rally:'Боевой марш',mark:'Коллективная метка',repair:'Аварийный ремонт',soul:'Волна духов',sanctuary:'Святилище'}[n.skill])}</b></p>${owned?`<button class="ch s" onclick="sa30CoopToggle('${id}')">Снять узел</button>`:validOwner&&can?`<button class="ch s" onclick="sa30CoopToggle('${id}')">${current?'Заменить узел':'Открыть связку'}</button>`:!validOwner?'<small>Выбери соответствующий класс игрока</small>':'<small>Не хватает PTS</small>'}</article>`}h+='</div></section>';$('eb').insertAdjacentHTML('beforeend',h)};

  if(typeof window!=='undefined')window.sa30BrawlerCrit=sa30BrawlerCrit;
})();
