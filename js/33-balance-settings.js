/* ===================================================================
   v3.3 — баланс (Рукопашник, Вампир, Слизь в зомби-режимах, Некромант),
   настройки раунда (HP, урон, скорость, кулдауны, патроны, частота оружия),
   «второй игрок = слот 3», прогресс только своим персонажам.
   =================================================================== */
CH[11].sp=+(CH[11].sp*1.15).toFixed(3);CH[11].d+=' Бафф: скорость +15%, шанс крита +5%, регенерация начинается раньше (8 с) и даёт +2 HP за такт.';
CH[6].sp=+(CH[6].sp*.85).toFixed(3);CH[6].jm=+((CH[6].jm||1)*.85).toFixed(3);CH[6].d+=' Нерф: скорость −15%, прыжок −15%, способность медленнее на 3 с (23 с).';
CH[NECRO_CH].d+=' Вне зомби-режимов души идут чаще: каждые 5–6 с, а при HP ниже 50% каждые 4–5 с.';
/* Слизь: в зомби-режимах слабее */
const _swa=slimeWeaponAmmo;
slimeWeaponAmmo=function(e,id,c){const a=_swa(e,id,c);return CH[e.ch].slime&&zmMode()&&a<1e8?Math.max(1,Math.floor(a/1.5)):a};
slimeAttackMultiplier=function(e){const z=zmMode();return Math.max(.06,((e.copyWeaponPower>0?e.copyWeaponPower*(z?.8:1):(z?.35:.7)))+(e.slimeBonus||0))};
const _srd=slimeRewardOnDeath;
slimeRewardOnDeath=function(o){if(!zmMode())return _srd(o);const b=ents.filter(s=>s.ch==12&&s.pi!=null).map(s=>[s,s.slimeBonus||0]);_srd(o);for(const [s,b0] of b){const d=(s.slimeBonus||0)-b0;if(d>0)s.slimeBonus=b0+d*(o.B?.6:.5)}};

/* ---------- настройки раунда ---------- */
const RX={hp:1,dm:1,sp:1,cd:1,ammo:0,drop:1,sec3:0,prog:[1,1,1]};
try{const v=JSON.parse(localStorage.getItem('sa_rx')||'null');if(v)Object.assign(RX,v)}catch(e){}
const rxSave=()=>{try{localStorage.setItem('sa_rx',JSON.stringify(RX))}catch(e){}};
const dropMul=()=>RX.drop||1;
const progOk=s=>s==null||RX.prog[s]!==0;
const _ek=evoKill;evoKill=function(s){if(progOk(s))_ek(s)};
const _ma=mastAdd;mastAdd=function(s,w,x){if(progOk(s))_ma(s,w,x)};
const _ec=evoCalc;evoCalc=function(s,ch){return _ec(G&&G.rm&&s==1?2:s,ch)};
const SEC3_MODES=['duel','v12','v22','zomb','boss'];
const _nr33=nextRound;
nextRound=function(){
 const sw=RX.sec3&&!S.t3&&!G.demo&&SEC3_MODES.includes(G.mode);
 if(sw){[S.p[1],S.p[2]]=[S.p[2],S.p[1]];G.rm=1}
 try{_nr33()}finally{if(sw){[S.p[1],S.p[2]]=[S.p[2],S.p[1]];G.rm=0}}
 if(sw)for(const e of ents)if(e.pi==1)e.pi=2;
 if(G.demo||G.mode=='train')return;
 for(const e of ents){if(e.z||e.B||e.cl||e.nmin)continue;
  if(RX.hp!=1){e.mh=Math.round(e.mh*RX.hp);e.hp=e.mh}if(RX.dm!=1)e.dm=(e.dm||1)*RX.dm;if(RX.sp!=1)e.spm=(e.spm||1)*RX.sp}};
const _ut33=updTurrets;
updTurrets=function(dt){_ut33(dt);if(G.demo)return;
 for(const e of ents){if(e.pi==null||e.hp<=0)continue;
  if(RX.cd===0)e.kc=0;else if(RX.cd<1&&e.kc>0)e.kc=Math.max(0,e.kc-dt*(1/RX.cd-1));
  if(RX.ammo&&e.wp&&e.wp!='fist'&&e.wp!='katana'&&e.am<1e8)e.am=1e9}};
const _rs33=rs;
rs=function(){_rs33();try{const sb=document.getElementById('sb');if(!sb)return;const old=document.getElementById('rx');if(old)old.remove();
 const B=(l,k,v)=>`<button class="ch s ${RX[k]===v?'on':''}" onclick="RX.${k}=${v};rxSave();rs()">${l}</button>`,
  row=(t,h)=>`<div style="margin:6px 0"><b>${t}</b><div class="row">${h}</div></div>`;
 const pr=[0,1,2].slice(0,S.t3?3:2).map(i=>`<button class="ch s ${RX.prog[i]!==0?'on':''}" onclick="RX.prog[${i}]=RX.prog[${i}]===0?1:0;rxSave();rs()">Игрок ${i+1}: ${RX.prog[i]!==0?'копит':'не копит'}</button>`).join('');
 sb.insertAdjacentHTML('beforeend',`<div id="rx" class="pn" style="display:block;margin-top:10px"><h3>Настройки раунда</h3>`+
  row('HP бойцов',[[.5,'50%'],[1,'100%'],[1.5,'150%'],[2,'200%'],[3,'300%']].map(a=>B(a[1],'hp',a[0])).join(''))+
  row('Урон',[[.5,'×0,5'],[1,'×1'],[1.5,'×1,5'],[2,'×2']].map(a=>B(a[1],'dm',a[0])).join(''))+
  row('Скорость',[[.8,'−20%'],[1,'обычная'],[1.2,'+20%'],[1.4,'+40%']].map(a=>B(a[1],'sp',a[0])).join(''))+
  row('Способности',[[1,'обычные'],[.5,'вдвое быстрее'],[0,'без кулдауна']].map(a=>B(a[1],'cd',a[0])).join(''))+
  row('Патроны',B('обычные','ammo',0)+B('бесконечные','ammo',1))+
  row('Выпадение оружия',[[.6,'реже'],[1,'обычно'],[1.6,'чаще'],[2.5,'очень часто']].map(a=>B(a[1],'drop',a[0])).join(''))+
  row('Второй игрок играет за',B('слот Игрока 2','sec3',0)+B('слот Игрока 3','sec3',1))+
  row('Прогресс (эволюции, мастерство)',pr)+
  `<small>Прогресс копится только у тех, кто отмечен «копит». «Слот Игрока 3»: второй человек использует класс, цвет, управление и прогресс третьего слота (когда третий игрок выключен).</small></div>`)}catch(e){}};
