/* ===================================================================
   v2.9 — ЭЛИТНЫЕ ПРИСТАВКИ И МАСТЕРСТВО ОРУЖИЯ
   =================================================================== */
const AFF={fire:{n:'ОГНЕННЫЙ',c:'#ff7a2a'},ice:{n:'ЛЕДЯНОЙ',c:'#9fe3ff'},vamp:{n:'ВАМПИРНЫЙ',c:'#e0305a'},boom:{n:'ВЗРЫВНОЙ',c:'#ffb347'},shield:{n:'ЩИТОВОЙ',c:'#cbd3e6'},swift:{n:'ПРОВОРНЫЙ',c:'#b8ff5a'}};
const AFFK=Object.keys(AFF);
function affixInit(e){const k=AFFK[R()*AFFK.length|0];e.aff=k;if(k=='shield')e.shl=Math.round(e.mh*.45);if(k=='swift')e.spm=(e.spm||1)*1.25}
function affixHit(e,t){const k=e.aff;if(k=='fire')st(t,'bn',2.5);else if(k=='ice')st(t,'sl',1.8);else if(k=='vamp'){e.hp=Math.min(e.mh,e.hp+e.dmg*.6);fx(e.x,e.y-e.h*.6,4,'#e0305a',120)}}
function affixDeath(o){const k=o.aff,x=o.x,y=o.y-o.h*.5;
 if(k=='fire'){const z=zone(x,o.y,90,.1,3.5,o.tm,o,4,'#ff8a3a',0);z.bn=1;fx(x,y,18,'#ff7a2a',300)}
 else if(k=='ice'){for(const e of ents)if(e.hp>0&&e.tm!=o.tm&&Math.hypot(e.x-x,e.y-e.h*.5-y)<170)hit(e,6,o,(Math.sign(e.x-x)||1)*200,.9,1);fx(x,y,22,'#9fe3ff',320);animeT('ring',x,y,'#bfeaff',{r:170,d:.45})}
 else if(k=='boom'){blastArea(x,y,115,Math.max(24,o.dmg*3.2),o,o.tm,null,420);fx(x,y,30,'#ffb347',420);G.sh=Math.max(G.sh,7);RG.push({x,y,l:.35})}}
function drawAffix(e){const A=AFF[e.aff];drawGlow(e.x,e.y-e.h*.5,e.h*.7,A.c,.22);cx.save();cx.font='bold 11px system-ui,sans-serif';cx.textAlign='center';cx.lineWidth=3;cx.strokeStyle='#000';cx.strokeText(A.n,e.x,e.y-e.h-16);cx.fillStyle=A.c;cx.fillText(A.n,e.x,e.y-e.h-16);
 if(e.shl>0){cx.strokeStyle='#cbd3e6';cx.globalAlpha=.4+.3*Math.min(1,e.shl/(e.mh*.45));cx.lineWidth=2.5;cx.beginPath();cx.arc(e.x,e.y-e.h*.5,e.h*.62,0,7);cx.stroke()}cx.restore()}
/* ---------- мастерство оружия ---------- */
const MAST_KEY='sa_mast_v1',MAST_T=[30,90,200,380,650],ROM=['','I','II','III','IV','V'];
let MAST={},MAST_D=0;try{MAST=JSON.parse(localStorage.getItem(MAST_KEY)||'{}')||{}}catch(e){}
const mastXp=(s,w)=>(MAST[s]&&MAST[s][w])||0;
function mastLvl(s,w){const x=mastXp(s,w);let l=0;while(l<5&&x>=MAST_T[l])l++;return l}
function mastOf(e){return e&&e.pi!=null&&e.wp&&!G.demo?mastLvl(e.pi,e.wp):0}
const mastDm=e=>1+[0,.04,.08,.12,.16,.22][mastOf(e)],mastCd=e=>[1,.98,.96,.94,.92,.88][mastOf(e)],mastAmmo=e=>1+[0,.05,.1,.15,.2,.25][mastOf(e)];
function mastTag(e){const l=mastOf(e);return l?' · М'+ROM[l]:''}
function mastAdd(s,w,x){if(G.demo||s==null||!w||!WP[w]||w=='fist')return;const m=MAST[s]||(MAST[s]={}),l0=mastLvl(s,w);m[w]=(m[w]||0)+x;MAST_D=1;const l1=mastLvl(s,w);
 if(l1>l0){const e=ents.find(o=>o.pi===s);if(e){TX.push({x:e.x,y:e.y-e.h-34,t:'МАСТЕРСТВО: '+WP[w].n+' '+ROM[l1],l:1.8,c:'#ffd166',s:20});animeT('star',e.x,e.y-e.h*.5,'#ffe08a',{r:50,d:.5});animeT('ring',e.x,e.y-e.h*.5,'#ffd166',{r:80,d:.5})}}}
function mastSave(){if(!MAST_D)return;MAST_D=0;try{localStorage.setItem(MAST_KEY,JSON.stringify(MAST))}catch(e){}}
setInterval(mastSave,5000);addEventListener('pagehide',mastSave);
