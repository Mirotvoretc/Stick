/* ===================================================================
   v2.8 — РЕЖИМ «ВЫЖИВАНИЕ» · КОНТРАКТЫ · ХАОС УСИЛИВАЕТ БОССОВ
   =================================================================== */
MD.surv='Выживание';
/* ---------- контракты: риск ради ускоренных PTS ---------- */
const CONTRACTS=[
{id:'tough',n:'Закалённые враги',d:'враги и боссы +30% HP',mul:.25},
{id:'glass',n:'Стеклянная пушка',d:'ты получаешь на 35% больше урона',mul:.3},
{id:'swift',n:'Бешеный темп',d:'враги и боссы быстрее на 20%',mul:.2},
{id:'noreg',n:'Без регенерации',d:'нет пассивного восстановления здоровья',mul:.15},
{id:'scarce',n:'Скудные патроны',d:'подобранное оружие — с вдвое меньшим боезапасом',mul:.15},
{id:'fog',n:'Туман войны',d:'видно только вокруг бойцов',mul:.2},
{id:'elite',n:'Элитная охота',d:'элитных зомби в 2,5 раза больше, боссы бьют на 15% сильнее',mul:.25}];
function ctxBuild(){const a=new Set(S.ct||[]),o={};if(a.has('tough'))o.eHp=1.3;if(a.has('glass'))o.pDmg=1.35;if(a.has('swift'))o.eSp=1.2;if(a.has('noreg'))o.noRegen=1;if(a.has('scarce'))o.ammo=.5;if(a.has('fog'))o.dark=1;if(a.has('elite'))o.elite=2.5;return o}
function ctxMul(){if(G.demo)return 1;let m=1;for(const id of S.ct||[]){const c=CONTRACTS.find(x=>x.id==id);if(c)m+=c.mul}return m}
function toggleCt(id){const a=S.ct,i=a.indexOf(id);i<0?a.push(id):a.splice(i,1);rs()}
/* ---------- выживание ---------- */
const PERKS={hp:{n:'Живучесть',g:'HP',c:'#7ee08a',d:'+25 макс. HP и лечение'},dm:{n:'Ярость',g:'УР',c:'#ff7a5a',d:'урон +12%'},sp:{n:'Ускорение',g:'СК',c:'#7fd0ff',d:'скорость +6%'},cd:{n:'Скорострельность',g:'ТМ',c:'#ffd166',d:'оружие на 6% быстрее'},df:{n:'Броня',g:'БР',c:'#c9d3e6',d:'получаемый урон −7%'},am:{n:'Боезапас',g:'ПТ',c:'#d6a45a',d:'патроны восстановлены'},rv:{n:'Сердце',g:'♥',c:'#ff5a8a',d:'возрождает павшего союзника'}};
function applyPerk(e,id){const P0=PERKS[id];e.ev=e.ev||{};
 if(id=='hp'){e.mh+=25;e.hp=Math.min(e.mh,e.hp+e.mh*.4)}else if(id=='dm')e.dm=(e.dm||1)*1.12;else if(id=='sp')e.spm=(e.spm||1)*1.06;else if(id=='cd')e.ev.cdm=(e.ev.cdm||1)*.94;else if(id=='df')e.ev.def=(e.ev.def||1)*.93;
 else if(id=='am'){const w=WP[e.wp];if(w&&w.am<1e8)e.am=w.am}
 else if(id=='rv'){const d=ents.find(o=>o.pi!=null&&o.hp<=0);if(d){d.hp=d.mh*.5;d.dd=0;d.x=cl(e.x+30,60,W-60);d.y=e.y;d.vx=d.vy=0;d.invuln=2;fx(d.x,d.y-30,20,'#ff5a8a',300);animeT('ring',d.x,d.y-30,'#ff5a8a',{r:90,d:.6});TX.push({x:d.x,y:d.y-d.h-20,t:'ВОЗВРАЩЁН В БОЙ',l:1.4,c:'#ff8aa8'})}else{e.hp=Math.min(e.mh,e.hp+e.mh*.5)}}
 TX.push({x:e.x,y:e.y-e.h-20,t:P0.n+': '+P0.d,l:1.3,c:P0.c});fx(e.x,e.y-e.h*.5,12,P0.c,240)}
function dropPerks(){const keys=['hp','dm','sp','cd','df','am'],n=Math.max(2,ents.filter(e=>e.pi!=null).length),dead=ents.some(e=>e.pi!=null&&e.hp<=0);
 for(let i=0;i<n;i++){const id=dead&&i==0&&R()<.7?'rv':keys[R()*keys.length|0];IT.push({x:160+R()*(W-320),y:-60,vy:0,perk:id,life:45})}}
function survWave(){G.wv++;G.q=Math.min(64,6+Math.round(G.wv*2.2));if(G.wv%5==0){spawnMini(G.wv);G.q=Math.round(G.q*.7)}G.zt=1.1;G.bn='ВОЛНА '+G.wv;G.bt=1.6;
 for(const e of ents)if(e.pi!=null&&e.hp>0)e.hp=Math.min(e.mh,e.hp+e.mh*.12);
 if(G.wv>1){dropPerks();TX.push({x:W/2,y:240,t:'СНАБЖЕНИЕ СБРОШЕНО',l:1.6,c:'#ffd166',s:22})}}
function survSummary(){const k=G.kills||0,w=Math.max(0,G.wv-1),t=Math.round(G.t),score=Math.round((w*100+k*4)*ctxMul());let best={};try{best=JSON.parse(localStorage.getItem('sa_surv_best')||'{}')}catch(e){}
 const nb=score>(best.score||0);if(nb){try{localStorage.setItem('sa_surv_best',JSON.stringify({score,w,k}))}catch(e){}}
 return `Выживание: волна ${w} · убийств ${k} · время ${Math.floor(t/60)}:${String(t%60).padStart(2,'0')} · очки ${score}${nb?' · НОВЫЙ РЕКОРД!':best.score?' · рекорд '+best.score:''}`}
function survHud(W,y,F){if(!G.surv||G.demo)return;const t=Math.round(G.t);cx.save();cx.font='14px '+F;cx.textAlign='left';const s='ВЫЖИВАНИЕ · убийств '+(G.kills||0)+' · '+Math.floor(t/60)+':'+String(t%60).padStart(2,'0')+(S.ct&&S.ct.length?' · контракты ×'+ctxMul().toFixed(2):'');cx.lineWidth=4;cx.strokeStyle='#000';cx.strokeText(s,56,122);cx.fillStyle='#ffd166';cx.fillText(s,56,122);cx.restore()}
/* ---------- хаос усиливает боссов ---------- */
function drawChaosAura(){if(!S.chaos||!G.chx||!G.chx.cur||G.demo)return;for(const e of ents)if(e.B&&e.hp>0)drawGlow(e.x,e.y-e.h*.5,e.h*.85,G.chx.cur.c,.22)}
