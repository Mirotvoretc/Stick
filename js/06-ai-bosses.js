function botMain(e,dt){const I=e.in={};e.at=(e.at||0)-dt;e.ai=e.ai||['aggressive','cautious','collector'][R()*3|0];e.aiJumpCd=Math.max(0,(e.aiJumpCd||0)-dt);
 if(e.at<=0){e.at=.16+R()*.16;e.tg=near(e);e.pk=null;let best=1e9;for(const i of IT){if(i.perk||(e.ch==11&&!i.kit))continue;const d=Math.abs(i.x-e.x)+Math.abs(i.y-e.y)*.65;const useful=i.kit?e.hp<e.mh*.82:(e.wp=='fist'||e.am<=2||e.ai=='collector');if(useful&&d<best&&d<1600){best=d;e.pk=i}}}
 const t=e.tg&&e.tg.hp>0?e.tg:near(e),item=e.pk&&IT.includes(e.pk)?e.pk:null;
 const needsItem=item&&(e.ai=='collector'||e.wp=='fist'||e.am<=2||item.kit&&e.hp<e.mh*.82);
 if(needsItem&&(!t||e.ai=='collector'||e.wp=='fist')){const dx=item.x-e.x,dy=item.y-e.y;e.fo=Math.sign(dx)||e.f;const nav=aiNavigate(e,item.x,item.y,I,dt);if(!nav&&Math.abs(dx)>28)(dx>0?I.r=1:I.l=1);if(Math.abs(dx)<38&&Math.abs(dy)<90){if(item.kit&&e.hp<e.mh*.7)I.j=0;else if(item.wp&&item.wp=='rain')I.j=0}return}
 if(!t)return;const dx=t.x-e.x,dy=t.y-e.y,ad=Math.abs(dx),weapon=e.wp,melee=['fist','katana','hamm','saw'].includes(weapon),short=['shot','fire','tesla','harpoon','boomerang'].includes(weapon),range=melee?58:short?190:weapon=='snip'||weapon=='laser'?470:350;
 e.fo=Math.sign(dx)||e.f;const navigating=aiNavigate(e,t.x,t.y,I,dt);
 if(!navigating&&e.ai=='cautious'){
  if(ad<range*.72){dx>0?I.l=1:I.r=1}else if(ad>range*1.05){dx>0?I.r=1:I.l=1}
  if(ad<150&&e.og&&e.aiJumpCd<=0&&Math.abs(dy)<55&&R()<dt*1.2){I.j=1;e.aiJumpCd=.75}
 }else if(!navigating&&e.ai=='collector'){
  if(ad>range*.9){dx>0?I.r=1:I.l=1}else if(ad<range*.5&&melee){dx>0?I.r=1:I.l=1}
  if(ad<90&&e.og&&e.aiJumpCd<=0&&Math.abs(dy)<55&&R()<dt*.8){I.j=1;e.aiJumpCd=.8}
 }else if(!navigating){
  if(ad>range*.8){dx>0?I.r=1:I.l=1}else if(ad<range*.35&&melee){dx>0?I.l=1:I.r=1}
  if(ad<130&&e.og&&e.aiJumpCd<=0&&Math.abs(dy)<55&&R()<dt*1.2){I.j=1;e.aiJumpCd=.75}
 }
 if(!navigating&&dy>90&&e.og&&e.y<GY-12)I.d=1;
 const vertical=Math.abs(dy)<(melee?100:170);if(vertical&&ad<(melee?95:range+80)&&e.cd<=0)I.s=1;
 if(e.ch==5&&e.hp<e.mh*.72&&e.kc<=0)I.m=1;
 if(e.ch==7&&e.kc<=0&&ad>90&&ad<430)I.m=1;
 if(e.ch==8&&e.kc<=0&&P.some(p=>p.tm!=e.tm&&Math.hypot(p.x-e.x,p.y-e.y)<190))I.m=1;
 if(e.ch==9&&e.kc<=0&&ad<range*1.35)I.m=1;if(e.ch==6&&e.kc<=0&&(e.hp<e.mh*.45||P.some(p=>p.tm!=e.tm&&Math.hypot(p.x-e.x,p.y-e.y)<170)))I.m=1;if(e.ch==11&&e.kc<=0&&ad<520&&ad>65&&Math.abs(dy)<145)I.m=1;
}
function zomBase(e,dt){const I=e.in={},t=zTgt(e);if(!t)return;e.wcd=(e.wcd||0)-dt;if(e.wcd<=0&&wallAttack(e,2))e.wcd=1.1;if((e.zRecoil||0)>0){e.zRecoil=Math.max(0,e.zRecoil-dt);return}const dx=t.x-e.x;const nav=aiNavigate(e,t.x,t.y,I,dt);if(!nav){dx>0?I.r=1:I.l=1}e.zJumpCd=Math.max(0,(e.zJumpCd||0)-dt);if(t.y-e.y<-52&&e.og&&e.zJumpCd<=0){I.j=1;e.zJumpCd=.78}if(t.y-e.y>75&&e.y<GY&&e.og&&e.zDropCd<=0){I.d=1;e.zDropCd=.7}else e.zDropCd=Math.max(0,(e.zDropCd||0)-dt);
 if(Math.abs(dx)<12+e.w/2&&t.y>e.y-e.h&&t.y-t.h<e.y&&e.cd<=0){e.cd=1.45;e.zRecoil=.42;if(t.isTur)hitTur(t,e.dmg*1.4,e);else{hit(t,e.dmg,e,e.f*540);t.vy-=165;if(e.aff)affixHit(e,t)}e.vx=-e.f*165;if(e.zk=='i')st(t,'sl',1.1);if(e.zk=='f')st(t,'bn',.95)}}
const ATKN={nova:'ТЕНЕВАЯ НОВА',rift:'РАЗЛОМ БЕЗДНЫ',blink:'ТЕНЕВОЙ РЫВОК',leap:'СОКРУШАЮЩИЙ ПРЫЖОК',stomp:'ТОПОТ ТИТАНА',rocks:'ОБВАЛ',throw:'БРОСОК ВАЛУНА',souls:'ПОЖИРАТЕЛИ ДУШ',circles:'КРУГИ СМЕРТИ',step:'КОШМАРНЫЙ ШАГ',strike:'УДАР МОЛНИИ',chain:'ЦЕПНАЯ МОЛНИЯ',field:'ЭЛЕКТРОПОЛЕ',wave:'ЭЛЕКТРОВОЛНА'};
function bMove(e,I,t,near,far,dt){const dx=t.x-e.x,ad=Math.abs(dx),d=dx>0?1:-1;let left=0,right=0,ld=1e9,rd=1e9;for(const o of ents){if(o.hp<=0||o.tm===e.tm)continue;const gap=o.x-e.x,dist=Math.abs(gap);if(dist>=330)continue;if(gap<0){left++;if(dist<ld)ld=dist}else if(gap>0){right++;if(dist<rd)rd=dist}}e.moveLockT=Math.max(0,(e.moveLockT||0)-dt);if(!e.moveLockT||!e.moveDir){let w=ad>far+34?d:ad<near-26?-d:0;if(left&&right){if(ld<rd-24)w=1;else if(rd<ld-24)w=-1;else w=e.x<W/2?-1:1}if(w&&((e.x<145&&w<0)||(e.x>W-145&&w>0)))w=-w;e.moveDir=w;e.moveLockT=.68}let w=e.moveDir||0;if(w&&((e.x<90&&w<0)||(e.x>W-90&&w>0)))w=0;if(w>0)I.r=1;else if(w<0)I.l=1;if(e.og&&e.jc<=0&&((e.x<120&&w<0)||(e.x>W-120&&w>0))){I.j=1;e.jc=.85}}
function foes(e){return ents.filter(o=>o.hp>0&&o.tm!=e.tm)}
function zone(x,y,r,wt,dur,tm,src,dm,c,sl,aid){const z={k:'zone',x,y,r,wt,dur,tm,src,dm,c,sl,aid,tk:0,t:0};HZ.push(z);return z}
function hwave(x,y,dir,sp,life,tm,src,dm,c,aid){HZ.push({k:'wave',x,y,dir,sp,life,tm,src,dm,c,aid,t:0,hit:[]})}
function rockAt(x,y,wt,tm,src,dm,c,kind,aid){HZ.push({k:'rock',x,y,fy:-160,prevFy:-160,vy:0,wt,tm,src,dm,c,kind,aid,t:0,hit:0,dead:0})}
function bossLevel(){return Math.max(1,Math.floor(G.lv||1))}
function bossLevelExtra(step=2,cap=8){return Math.min(cap,Math.floor((bossLevel()-1)/step))}
function bossDamage(base){return Math.round(base*(1+Math.min(.8,(bossLevel()-1)*.035))*(G.bo&&G.bo.rg2?1.18:1))}
function bossProjectileCount(base,step=2,cap=8){return base+bossLevelExtra(step,cap)+(G.bo&&G.bo.rg2?1:0)}
function bossAbilityRate(){return 1.2+Math.min(.8,(bossLevel()-1)*.025)+(G.bo&&G.bo.rg2?.16:0)}
function bossPhaseStart(e,name){if(!e||e.phase2Shown)return;e.phase2Shown=1;e.rg2=1;G.bossPhaseNotice={t:2.5,L:2.5,title:'ФАЗА 2',sub:(name||'БОСС').toUpperCase()+' · АТАКИ УСИЛЕНЫ',c:'#ff4f5e'};G.sh=Math.max(G.sh,17);G.fl=Math.max(G.fl||0,.18);fx(e.x,e.y-e.h*.5,52,e.c||'#ff4f5e',560);animeT('lines',e.x,e.y-e.h*.5,'#ff6475',{r:235,d:.72,n:38});animeT('ring',e.x,e.y-4,'#ff4f5e',{r:260,sq:.23,d:.72})}
function bossContactTick(e,t,dt,rate,slow,rage,lv){
 e.contactCd=Math.max(0,(e.contactCd||0)-dt*rate*slow);
 if(e.contactWindup>0){
  e.contactWindup=Math.max(0,e.contactWindup-dt*slow);e.in.l=0;e.in.r=0;e.vx*=Math.max(0,1-dt*9);
  if(e.tel&&e.tel.k==='swing'){e.tel.x=e.x+e.contactDir*18;e.tel.y=e.y-e.h*.54;e.tel.p=1-e.contactWindup/(e.contactWindupMax||.68)}
  if(e.contactWindup<=0){const target=e.contactTarget;e.tel=null;if(target&&target.hp>0){const dx=target.x-e.x,dy=(target.y-target.h*.5)-(e.y-e.h*.5),reach=118+(target.w||30)*.45;if(Math.abs(dx)<=reach&&Math.abs(dy)<125){const dir=Math.sign(dx)||e.f;hit(target,bossDamage(rage?29:22),e,dir*(rage?520:430),0,0);if(!target.B)target.stun=Math.max(target.stun||0,.16);animeT('slash',target.x,target.y-target.h*.5,e.c,{a:dir>0?0:Math.PI,r:88,d:.32});fx(target.x,target.y-target.h*.5,16,e.c,260);G.sh=Math.max(G.sh,7);TX.push({x:target.x,y:target.y-target.h-20,t:'УДАР БОССА',l:.55,c:'#ff6475'})}else TX.push({x:e.x,y:e.y-e.h-20,t:'ПРОМАХ',l:.45,c:'#d4d8e6'})}e.contactTarget=null;e.contactCd=rage?1.05:1.45}
  return 1;
 }
 if(e.atk||(e.rushT||0)>0||e.contactCd>0||!t)return 0;
 const dx=t.x-e.x,dy=(t.y-t.h*.5)-(e.y-e.h*.5),reach=118+(t.w||30)*.45;
 if(Math.abs(dx)>reach||Math.abs(dy)>125)return 0;
 e.contactTarget=t;e.contactWindup=rage ? .52 : .68;e.contactWindupMax=e.contactWindup;e.contactDir=Math.sign(dx)||e.f;e.in.l=0;e.in.r=0;
 e.tel={k:'swing',x:e.x+e.contactDir*18,y:e.y-e.h*.54,dir:e.contactDir,w:reach+28,h:126,p:0,quick:1};return 1;
}
function bossAI(e,dt){
 if((e.stun||0)>0){e.in={};e.atk=null;e.tel=null;e.rushT=0;e.contactWindup=0;e.contactTarget=null;e.bt=Math.max(e.bt||0,.45);e.vx*=Math.max(0,1-dt*8);return}
 const lv=bossLevel(),rate=bossAbilityRate()*(e.shed?1.35:1)*(S.chaos&&G.chx&&G.chx.cur?1.2:1),I=e.in={},t=bossTarget(e)||near(e);if(!t)return;
 const spec=BOSS_TYPES.find(b=>b.id==e.btype)||BOSS_TYPES[0],rage=e.hp<e.mh*.48,slow=e.tslow>0?TS:1;
 e.fo=t.x>e.x?1:-1;e.spm=(spec.speed*(rage?1.12:1)+.004*Math.min(lv,8))*(e.shed?1.5:1);e.jc=Math.max(0,(e.jc||0)-dt);e.vul=Math.max(0,(e.vul||0)-dt);e.bt=(e.bt??spec.first)-dt*rate*slow;
 if(rage&&!e.rg2)bossPhaseStart(e,spec.n);
 if(e.btype=='spider')spiderTick(e,dt);else if(e.btype=='necromancer')necroTick(e,dt);
 bMove(e,I,t,spec.near,spec.far,dt);
 if(bossContactTick(e,t,dt,rate,slow,rage,lv))return;
 e.wcd=(e.wcd||0)-dt;if(e.wcd<=0&&wallAttack(e,3))e.wcd=1;
 e.rushCd=Math.max(0,(e.rushCd??4.6)-dt*rate*slow);e.rushT=Math.max(0,(e.rushT||0)-dt*slow);
 if(e.rushT>0){const dir=e.rushDir||e.f;I.l=dir<0?1:0;I.r=dir>0?1:0;e.spm=Math.max(e.spm,2.25+Math.min(.5,(lv-1)*.02));e.rushHit=e.rushHit||[];for(const o of foes(e))if(!e.rushHit.includes(o)&&Math.abs(o.x-e.x)<42+o.w/2&&Math.abs(o.y-e.y)<85){e.rushHit.push(o);hit(o,bossDamage(18),e,dir*420,0,1);G.sh=Math.max(G.sh,5)}}
 else if(!e.atk&&e.rushCd<=0&&Math.abs(t.x-e.x)>180&&Math.abs(t.x-e.x)<860){e.rushT=.38;e.rushDir=Math.sign(t.x-e.x)||e.f;e.rushCd=Math.max(2.6,5.3-(lv-1)*.07);e.rushHit=[];I.l=e.rushDir<0?1:0;I.r=e.rushDir>0?1:0;e.spm=Math.max(e.spm,2.25+Math.min(.5,(lv-1)*.02));TX.push({x:e.x,y:e.y-e.h-26,t:'РЫВОК!',l:.7,c:e.c});fx(e.x,e.y-e.h*.55,18,e.c,300)}
 if(e.slam>0&&(e.slam-=dt*slow)<=0)e.sl2=1;
 if(e.sl2&&e.og){e.sl2=0;G.sh=Math.max(G.sh,18);RG.push({x:e.x,y:e.y,l:.65,big:1});fx(e.x,e.y,42,'#e5c28d',520);for(const o of foes(e))if(Math.abs(o.x-e.x)<250&&o.y>e.y-48&&!blockEnemyBeam(e.x,e.y-32,o.x,o.y-o.h*.5))hit(o,bossDamage(32),e,(Math.sign(o.x-e.x)||1)*560,0,1);for(const d of[-1,1])hwave(e.x,e.y,d,430+bossLevelExtra(2,6)*18,1.1,e.tm,e,bossDamage(18),'#d7bd96')}
 if(e.dsT>0){e.dh=e.dh||[];for(const o of foes(e))if(!e.dh.includes(o)&&Math.abs(o.x-e.x)<36+o.w/2&&Math.abs(o.y-e.y)<70){e.dh.push(o);hit(o,bossDamage(16),e,e.f*320,0,1)}}else e.dh=null;
 if(e.btype=='necromancer'){
  e.summon=(e.summon??7)-dt*rate*slow;
  if(e.summon<=0){const alive=ents.filter(o=>o.z&&o.hp>0&&o.tm==e.tm).length,cap=Math.min(32,10+Math.floor((lv-1)*1.35));e.summon=rage?11:14;
   if(alive<cap){e.lastAbility={kind:'boss',id:'summon',time:G.t,cooldown:16};const n=Math.min(cap-alive,1+Math.floor((lv-1)/5)+(R()<.4?1:0));for(let i=0;i<n;i++)spawnZ(lv*1.5,cl(e.x+(i-(n-1)/2)*70,40,W-40),e.y);fx(e.x,e.y-48,40,'#a24dff',410);TX.push({x:e.x,y:e.y-e.h-24,t:'ПРИЗЫВ ДУХОВ · '+Math.min(cap,alive+n)+' / '+cap,l:1.1,c:'#d9a0ff'})}
  }
 }
 if(e.atk){e.atk.t+=dt*slow;ATK[e.btype](e,e.atk,t,rage);return}
 if(e.bt<=0){const ad2=Math.abs(t.x-e.x);let pool=spec.atk.concat((e.rg2||e.shed)&&spec.atk2?spec.atk2:[]).filter(k=>k!=e.last&&(e.btype!='spider'||spiderCan(e,k)));const filtered=ad2<220?pool.filter(k=>PREF[k]!=2):ad2>450?pool.filter(k=>PREF[k]!=1):pool;if(filtered.length)pool=filtered;if(!pool.length)pool=spec.atk;const dashWeight=1.65+Math.min(1,(lv-1)*.035),weights=pool.map(k=>(['blink','leap','step'].includes(k)?dashWeight:ULTS.has(k)?2.4:1)),total=weights.reduce((a,b)=>a+b,0);let pick=R()*total,k=pool[0];for(let i=0;i<pool.length;i++){pick-=weights[i];if(pick<=0){k=pool[i];break}}e.last=k;e.atk={k,t:0};e.lastAbility={kind:'boss',id:k,time:G.t,cooldown:spec.first+2.5}}
}
function atkWar(e,a,t,rage){const k=a.k,cy=e.y-e.h*.85,end=d=>{e.atk=null;e.tel=null;e.bt=d};
 if(k=='nova'){e.tel={k:'orb',x:e.x,y:cy,p:Math.min(1,a.t/1.3),c:'#b06bff'};const ring=o=>{const n=bossProjectileCount(14,2,10);for(let i=0;i<n;i++){const an=i/n*6.283+o;pr({x:e.x,y:cy,vx:Math.cos(an)*380,vy:Math.sin(an)*380,dm:bossDamage(11),tm:e.tm,col:'#9b67ef',src:e,t:'w',life:2.8})}fx(e.x,cy,40,'#ba8cff',420);G.sh=Math.max(G.sh,8)};
  if(a.t>=1.3&&!a.r1){a.r1=1;ring(0);e.tel=null}if(rage&&a.t>=1.75&&!a.r2){a.r2=1;ring(.22)}if(a.t>=(rage?2.1:1.6))end(rage?5.2:7)}
 else if(k=='rift'){if(!a.d){a.d=1;const fs=foes(e),n=bossProjectileCount(rage?6:4,2,8);for(let i=0;i<n;i++){const f=fs[i%Math.max(1,fs.length)]||t;if(f)rockAt(cl(f.x+(R()-.5)*(i<fs.length?30:300),60,W-60),f.y,1.25+i*.12,e.tm,e,bossDamage(14),'#a24dff','blade')}}if(a.t>2)end(rage?5.2:7)}
 else if(k=='blink'){const d=Math.sign(t.x-e.x)||e.f;if(a.t<.9){e.tel={k:'line',x1:e.x,y1:e.y-30,x2:e.x+d*520,y2:e.y-30,p:a.t/.9,c:'#b06bff'};e.fo=d}else if(!a.go){a.go=1;e.tel=null;e.dsT=.32;e.dvx=d*980;fx(e.x,e.y-50,30,'#8a4dff',400)}if(a.t>1.3){e.vul=1.2;end(rage?5:6.5)}}}
function atkCol(e,a,t,rage){const k=a.k,end=d=>{e.atk=null;e.tel=null;e.bt=d};
 if(k=='leap'){if(a.x==null)a.x=t.x;if(!a.air){e.tel={k:'spot',x:a.x,y:e.y,p:Math.min(1,a.t),c:'#e5c28d'};if(a.t>=1&&e.og){a.air=1;a.t=0;e.tel=null;e.vy=-900;e.slam=.85;fx(e.x,e.y,18,'#e5c28d',260)}}else{if(!e.og)e.vx=cl((a.x-e.x)*1.3,-520,520);if((a.t>.5&&e.og)||a.t>2.2)end(rage?2.4:3.6)}}
 else if(k=='stomp'){const r=rage?430:320;e.tel={k:'ring',r,p:Math.min(1,a.t/.9),c:'#e5c28d',arm:Math.min(1,a.t/.9)};if(a.t>=.9&&!a.go){a.go=1;e.tel=null;for(const d of[-1,1])hwave(e.x+d*30,e.y,d,660+bossLevelExtra(2,6)*18,rage?2:1.6,e.tm,e,bossDamage(24),'#cbb08a');if(rage)for(const d of[-1,1])hwave(e.x+d*30,e.y,d,430,2.4,e.tm,e,bossDamage(18),'#e5c28d');G.sh=Math.max(G.sh,16);fx(e.x,e.y,36,'#b9a88f',480);e.vul=2.2}if(a.t>1.2)end(rage?2.4:3.4)}
 else if(k=='rocks'){if(!a.d){a.d=1;const fs=foes(e),n=bossProjectileCount(rage?12:8,2,13);for(let i=0;i<n;i++){const f=fs[i%Math.max(1,fs.length)]||t;if(f)rockAt(cl(f.x+(R()-.5)*(i<fs.length?60:340),50,W-50),f.y,1.2+i*.14,e.tm,e,bossDamage(20),'#a89886','rock')}}if(a.t>2.1)end(rage?2.4:3.4)}
 else if(k=='throw'){e.tel={k:'orb',x:e.x+e.f*30,y:e.y-e.h*.95,p:Math.min(1,a.t/.8),c:'#e5c28d'};if(a.t>=.8&&!a.go){a.go=1;e.tel=null;const sx=e.x+e.f*34,sy=e.y-e.h*.9,T2=1.15,ty=t.y-t.h/2,n=2+bossLevelExtra(5,3);for(let i=0;i<n;i++){const tx=cl(t.x+(i-(n-1)/2)*90,40,W-40);pr({x:sx,y:sy,vx:(tx-sx)/T2,vy:(ty-sy-.5*900*T2*T2)/T2,dm:bossDamage(30),tm:e.tm,col:'#8a7a66',src:e,t:'g',big:1,g:900,life:2.4})}}if(a.t>1.1)end(rage?2.6:3.6)}}
function atkNec(e,a,t,rage){const k=a.k,end=d=>{e.atk=null;e.tel=null;e.bt=d};
 if(k=='souls'){e.tel={k:'orb',x:e.x+e.f*40,y:e.y-e.h*.9,p:Math.min(1,a.t/.75),c:'#7aff9a'};if(a.t>=.75&&!a.go){a.go=1;e.tel=null;const n=bossProjectileCount(rage?5:3,2,8),base=Math.atan2(t.y-t.h*.5-(e.y-100),t.x-e.x);for(let i=0;i<n;i++){const an=base+(i-(n-1)/2)*.26;pr({x:e.x+e.f*42,y:e.y-105,vx:Math.cos(an)*340,vy:Math.sin(an)*340,dm:bossDamage(18),tm:e.tm,col:'#b879ff',src:e,t:'c',life:4.5})}fx(e.x+e.f*40,e.y-110,22,'#c98cff',260)}if(a.t>1.1)end(rage?2.4:3.4)}
 else if(k=='circles'){if(!a.d){a.d=1;const fs=foes(e),n=bossProjectileCount(rage?3:2,3,5),r=95+bossLevelExtra(2,8)*5,dur=3.4+Math.min(1.5,(bossLevel()-1)*.06);for(let i=0;i<n;i++){const f=fs[i%Math.max(1,fs.length)]||t;if(f)zone(cl(f.x+(i>=fs.length?(R()-.5)*240:0),80,W-80),f.y,r,1.3,dur,e.tm,e,bossDamage(8),'#7aff9a',1)}}if(a.t>1.6)end(rage?2.6:3.6)}
 else if(k=='step'){e.tel={k:'ring',r:70,p:Math.min(1,a.t/.7),c:'#a24dff'};if(a.t>=.7&&!a.go){a.go=1;e.tel=null;fx(e.x,e.y-50,40,'#a24dff',420);const fs=foes(e);let nx=e.x;for(let i=0;i<14;i++){const c=120+R()*(W-240);nx=c;if(fs.every(o=>Math.abs(o.x-c)>330))break}e.x=nx;fx(e.x,e.y-50,40,'#a24dff',420)}if(a.t>1)end(2.6)}}
function atkEle(e,a,t,rage){const k=a.k,end=d=>{e.atk=null;e.tel=null;e.bt=d},sx=e.x,sy=e.y-e.h*.65;
 if(k=='strike'){if(a.t<.55){a.x=t.x;a.y=t.y-t.h*.5}if(a.x==null){a.x=t.x;a.y=t.y-t.h*.5}e.tel={k:'line',x1:sx,y1:sy,x2:a.x,y2:a.y,p:Math.min(1,a.t/.95),c:'#8feeff',mark:1};if(a.t>=.95&&!a.go){a.go=1;e.tel=null;if(!blockEnemyBeam(sx,sy,a.x,a.y)){ZP.push({x1:sx,y1:sy,x2:a.x,y2:a.y,life:.4,c:'#63eaff'});const bolts=bossProjectileCount(3,2,8);for(let q=0;q<bolts;q++){const off=(q-(bolts-1)/2)*(75+R()*35);ZP.push({x1:a.x,y1:a.y,x2:a.x+off,y2:GY,life:.32,c:'#b6f7ff'})}for(const o of foes(e))if(Math.hypot(o.x-a.x,o.y-o.h*.5-a.y)<95+bossLevelExtra(2,8)*8&&!blockEnemyBeam(a.x,a.y,o.x,o.y-o.h*.5))hit(o,bossDamage(30),e,(Math.sign(o.x-a.x)||1)*300,0,1);fx(a.x,a.y,36,'#63eaff',480);{let tn=null,bd2=420;for(const o of foes(e)){const dd=Math.hypot(o.x-a.x,o.y-o.h*.5-a.y);if(dd<bd2){bd2=dd;tn=o}}if(tn)chainBolt(e,tn,bossDamage(14),null,{ox:a.x,oy:a.y,n:4,range:300})}}else{fx(a.x,a.y,24,'#8eeeff',320);TX.push({x:a.x,y:a.y-18,t:'АТАКА ЗАБЛОКИРОВАНА',l:.7,c:'#8eeeff'})}G.sh=Math.max(G.sh,10)}if(a.t>1.25)end(rage?2.6:3.4)}
 else if(k=='chain'){e.tel={k:'line',x1:sx,y1:sy,x2:t.x,y2:t.y-t.h*.5,p:Math.min(1,a.t/.85),c:'#8feeff'};if(a.t>=.85&&!a.go){a.go=1;e.tel=null;if(!blockEnemyBeam(sx,sy,t.x,t.y-t.h*.5))chainBolt(e,t,bossDamage(16),null,{ox:sx,oy:sy,n:bossProjectileCount(rage?5:4,2,9),range:190,fall:.8});else ZP.push({x1:sx,y1:sy,x2:t.x,y2:t.y-t.h*.5,life:.3,c:'#63eaff'});G.sh=Math.max(G.sh,8)}if(a.t>1.1)end(rage?2.4:3.2)}
 else if(k=='field'){if(!a.d){a.d=1;const fs=foes(e),n=bossProjectileCount(rage?3:2,3,5),r=85+bossLevelExtra(2,8)*5,dur=3.6+Math.min(1.5,(bossLevel()-1)*.06);for(let i=0;i<n;i++){const f=fs[i%Math.max(1,fs.length)]||t;if(f)zone(cl(f.x+(R()-.5)*80,80,W-80),f.y,r,1.3,dur,e.tm,e,bossDamage(8),'#7fe8ff',1)}}if(a.t>1.5)end(rage?2.6:3.5)}
 else if(k=='wave'){e.tel={k:'ring',r:110,p:Math.min(1,a.t/.95),c:'#8feeff'};if(a.t>=.95&&!a.go){a.go=1;e.tel=null;const lanes=1+bossLevelExtra(4,3);for(let lane=0;lane<lanes;lane++)for(const d of[-1,1])hwave(e.x,e.y-lane*22,d,440+bossLevelExtra(2,6)*18,3.2,e.tm,e,bossDamage(20),'#7fe8ff');G.sh=Math.max(G.sh,10)}if(a.t>1.25)end(rage?2.6:3.4)}}
const ATK={warlord:atkWar,colossus:atkCol,necromancer:atkNec,electric:atkEle};
function bossFallingImpact(h,x,y){
 const blade=h.kind==='blade',rx=blade?48:98,ry=blade?78:106,dm=h.dm*(blade?1.08:1.12);
 for(const o of ents){if(o.hp<=0||o.tm===h.tm||o.bat>0)continue;const cy=o.y-o.h*.5;if(Math.abs(o.x-x)<rx+o.w*.5&&Math.abs(cy-y)<ry+o.h*.24){const dir=Math.sign(o.x-x)||((R()<.5)?-1:1);hit(o,dm,h.src,dir*(blade?390:470),0,1,h.aid);if(!blade){st(o,'bn',2.8);for(let i=0;i<5;i++)PT.push({x:o.x+(R()-.5)*18,y:o.y-o.h*.5+R()*o.h,vx:(R()-.5)*65,vy:-50-R()*95,g:80,l:.5+R()*.35,c:R()<.5?'#ff8b38':'#ffd05e',r:2+R()*2})}}}
 fx(x,y,blade?34:48,blade?'#d9b8ff':'#ff793b',blade?390:510);fx(x,y,blade?14:25,'#fff0cf',330);RG.push({x,y,l:.38,big:1});G.sh=Math.max(G.sh,blade?9:13);
 for(let i=0;i<(blade?12:20);i++)PT.push({x,y,vx:(R()-.5)*(blade?300:430),vy:-100-R()*(blade?300:420),g:650,l:.45+R()*.35,c:blade?'#d7b5ff':(R()<.5?'#ff8a3a':'#ffd05e'),r:2+R()*3});
}
function bossFallingStructureHit(h,fromY,toY){
 const blade=h.kind==='blade',pad=blade?205:32,top=Math.min(fromY,toY)-pad,bottom=Math.max(fromY,toY)+(blade?28:32),xpad=blade?18:34;
 const structures=[];
 for(const w of WALLS)if(w.hp>0&&w.tm!==h.tm&&h.x>=w.x-96-xpad&&h.x<=w.x+96+xpad&&bottom>=w.y&&top<=w.bottom)structures.push({kind:'wall',o:w,y:Math.max(w.y,top)});
 for(const t of TUR)if(t.hp>0&&t.tm!==h.tm&&Math.abs(h.x-t.x)<xpad+20&&bottom>=t.y-44&&top<=t.y+5)structures.push({kind:'turret',o:t,y:Math.max(t.y-44,top)});
 if(!structures.length)return false;structures.sort((a,b)=>a.y-b.y);const s=structures[0],iy=cl(s.y,Math.min(fromY,toY),Math.max(fromY,toY));
 const structureDamage=blade?Math.max(12,h.dm*1.35):Math.max(s.o.hp+5,h.dm*5);if(s.kind==='wall'){wallHurt(s.o,structureDamage);fx(h.x,iy,28,'#ff7b5f',360)}else{hitTur(s.o,structureDamage,h.src);fx(h.x,iy,28,'#ffb45e',360)}
 bossFallingImpact(h,h.x,iy);return true;
}
function bossFallingPlayerHit(h,fromY,toY){
 const blade=h.kind==='blade',xpad=blade?19:34,padTop=blade?205:32,padBottom=blade?28:32,top=Math.min(fromY,toY)-padTop,bottom=Math.max(fromY,toY)+padBottom;
 for(const o of ents){if(o.hp<=0||o.tm===h.tm||o.bat>0||Math.abs(o.x-h.x)>=xpad+o.w*.5)continue;const ot=o.y-o.h,ob=o.y;if(bottom<ot||top>ob)continue;const cy=o.y-o.h*.5,iy=blade?cl(cy,Math.min(fromY,toY)-205,Math.max(fromY,toY)+28):cl(cy,Math.min(fromY,toY),Math.max(fromY,toY));bossFallingImpact(h,h.x,iy);return true}return false;
}
function bossFallingTick(h,dt){
 if(h.t<h.wt)return;const old=h.fy;h.prevFy=old;h.vy=Math.min(h.kind==='blade'?3400:2900,h.vy+(h.kind==='blade'?3000:2600)*dt);h.fy+=h.vy*dt;
 if(bossFallingStructureHit(h,old,h.fy)){h.dead=1;return}
 if(bossFallingPlayerHit(h,old,h.fy)){h.dead=1;return}
 if(h.fy>=h.y){h.dead=1;bossFallingImpact(h,h.x,h.y)}
}
function updHZ(dt0){for(const h of HZ){const dt=dt0*(h.tm==null||!G.timeField?1:tsAt(h.x,h.y,h.tm));h.t+=dt;
 if(h.k=='zone'){if(h.t>=h.wt){h.tk-=dt;if(h.tk<=0){h.tk=.45;for(const e of ents)if(e.hp>0&&e.tm!=h.tm&&Math.abs(e.x-h.x)<h.r+e.w/2&&Math.abs(e.y-h.y)<38){hit(e,h.dm,h.src,0,0,1,h.aid);if(h.sl)st(e,'sl',1);if(h.bn)st(e,'bn',1.2);if(h.fz&&!e.B)e.fz=Math.max(e.fz,h.fz)}}if(R()<dt*45)PT.push({x:h.x+(R()-.5)*h.r*1.8,y:h.y-4,vx:(R()-.5)*20,vy:-60-R()*110,g:0,l:.7,c:h.c,r:2+R()*3})}if(h.t>h.wt+h.dur)h.dead=1}
 else if(h.k=='wave'){h.x+=h.dir*h.sp*dt;for(const e of ents)if(e.hp>0&&e.tm!=h.tm&&!h.hit.includes(e)&&Math.abs(e.x-h.x)<30+e.w/2&&Math.abs(e.y-h.y)<46){h.hit.push(e);hit(e,h.dm,h.src,h.dir*260,0,1,h.aid);e.vy=-380}if(R()<dt*70)PT.push({x:h.x,y:h.y-R()*24,vx:-h.dir*70,vy:-40,g:300,l:.4,c:h.c,r:2+R()*3});if(h.x<-60||h.x>W+60||h.t>h.life)h.dead=1}
 else if(h.k=='rock')bossFallingTick(h,dt)}
 for(const h of HZ){if(h.k=='beam')hzBeam(h,dt0);else if(h.k=='bolt')hzBolt(h,dt0)}
 compactInPlace(HZ,h=>!h.dead)}
function drawHZ(){const T=G.t;for(const h of HZ){if(h.k=='beam'||h.k=='bolt'){drawHZx(h);continue}cx.save();cx.lineCap='round';
 if(h.k=='zone'){const warn=h.t<h.wt,p=warn?h.t/h.wt:1,fade=Math.min(1,Math.max(0,(h.wt+h.dur-h.t)*2));cx.translate(h.x,h.y);cx.globalCompositeOperation='lighter';
  if(warn){const telegraphColor=h.src&&h.src.B?'#ff354f':h.c;cx.strokeStyle=telegraphColor;cx.globalAlpha=.4+.4*Math.abs(Math.sin(T*9));cx.lineWidth=4;cx.setLineDash([14,10]);cx.beginPath();cx.ellipse(0,0,h.r,h.r*.26,0,0,7);cx.stroke();cx.setLineDash([]);cx.globalAlpha=.25*p;cx.fillStyle=telegraphColor;const R2=h.r*(.4+p*.6);cx.beginPath();cx.ellipse(0,0,R2,R2*.26,0,0,7);cx.fill();cx.globalAlpha=.7;cx.beginPath();for(let i=0;i<3;i++){const a=T*1.5+i*2.094,x=Math.cos(a)*h.r*.8,y=Math.sin(a)*h.r*.2;i?cx.lineTo(x,y):cx.moveTo(x,y)}cx.closePath();cx.stroke()}
  else{const g=cx.createRadialGradient(0,-4,2,0,-4,h.r*1.1);g.addColorStop(0,h.c+'cc');g.addColorStop(1,h.c+'00');cx.globalAlpha=.85*fade;cx.fillStyle=g;cx.beginPath();cx.ellipse(0,0,h.r*1.1,h.r*.34,0,0,7);cx.fill();cx.strokeStyle=h.c;cx.lineWidth=3;cx.globalAlpha=.8*fade;for(let i=0;i<7;i++){const x=(i-3)*h.r*.28+Math.sin(T*9+i)*6,hh=40+Math.abs(Math.sin(T*7+i*1.7))*70;cx.beginPath();cx.moveTo(x,0);cx.quadraticCurveTo(x+Math.sin(T*11+i)*12,-hh*.5,x+Math.sin(T*6+i)*8,-hh);cx.stroke()}}}
 else if(h.k=='wave'){cx.translate(h.x,h.y);cx.globalCompositeOperation='lighter';const g=cx.createLinearGradient(0,-90,0,0);g.addColorStop(0,h.c+'00');g.addColorStop(1,h.c+'cc');cx.fillStyle=g;cx.fillRect(-20,-90,40,90);cx.beginPath();cx.moveTo(0,-4);cx.lineTo(-h.dir*150,-4);cx.lineTo(-h.dir*50,-56);cx.closePath();cx.globalAlpha=.5;cx.fill();cx.globalAlpha=1;cx.strokeStyle='#fff';cx.lineWidth=3;cx.beginPath();cx.moveTo(0,-6);for(let i=1;i<6;i++)cx.lineTo((R()-.5)*14,-6-i*13);cx.stroke()}
 else if(h.k=='rock')sa34DrawFallingHazard(h);cx.restore()}}
function drawTel(e){const k=e.tel,T=G.t,red='#ff354f',hot='#ff7887',pu=.5+.5*Math.sin(T*20),p=cl(k.p||0,0,1);cx.save();cx.lineCap='round';cx.lineJoin='round';cx.globalCompositeOperation='lighter';
 if(k.k=='ring'){const rx=k.r||220,ry=k.ry||Math.max(16,rx*.22),y=e.y-4;cx.globalAlpha=.11+.11*p;cx.fillStyle=red;cx.beginPath();cx.ellipse(e.x,y,rx,ry,0,0,7);cx.fill();cx.globalAlpha=.72+.25*pu;cx.strokeStyle=red;cx.lineWidth=4+2*p;cx.setLineDash([18,9]);cx.beginPath();cx.ellipse(e.x,y,rx,ry,0,0,7);cx.stroke();cx.setLineDash([]);cx.globalAlpha=.85;for(let i=0;i<12;i++){const a=i/12*Math.PI*2;cx.beginPath();cx.moveTo(e.x+Math.cos(a)*rx*.82,y+Math.sin(a)*ry*.82);cx.lineTo(e.x+Math.cos(a)*rx,y+Math.sin(a)*ry);cx.stroke()}cx.globalAlpha=.45+.35*pu;cx.fillStyle=hot;cx.beginPath();cx.ellipse(e.x,y,Math.max(4,rx*(.12+.18*p)),Math.max(3,ry*(.12+.18*p)),0,0,7);cx.fill()}
 else if(k.k=='spot'){const rx=k.r||90,ry=k.ry||Math.max(13,rx*.24),y=k.y-4;cx.globalAlpha=.14+.13*p;cx.fillStyle=red;cx.beginPath();cx.ellipse(k.x,y,rx,ry,0,0,7);cx.fill();cx.strokeStyle=red;cx.lineWidth=4;cx.globalAlpha=.72+.25*pu;cx.setLineDash([12,7]);cx.beginPath();cx.ellipse(k.x,y,rx,ry,0,0,7);cx.stroke();cx.setLineDash([]);for(const d of[-1,1]){cx.beginPath();cx.moveTo(k.x+d*rx,y-ry-12);cx.lineTo(k.x+d*rx,y-ry+3);cx.stroke();cx.moveTo(k.x+d*rx,y+ry-3);cx.lineTo(k.x+d*rx,y+ry+12);cx.stroke()}cx.globalAlpha=.7;cx.fillStyle=hot;cx.beginPath();cx.arc(k.x,y,3+3*p,0,7);cx.fill()}
 else if(k.k=='line'){cx.strokeStyle=red;cx.globalAlpha=.18+.2*p;cx.lineWidth=k.w||30;cx.beginPath();cx.moveTo(k.x1,k.y1);cx.lineTo(k.x2,k.y2);cx.stroke();cx.globalAlpha=.78+.2*pu;cx.lineWidth=3;cx.setLineDash([15,8]);cx.beginPath();cx.moveTo(k.x1,k.y1);cx.lineTo(k.x2,k.y2);cx.stroke();cx.setLineDash([]);cx.globalAlpha=.95;cx.strokeStyle=hot;cx.lineWidth=3;cx.beginPath();cx.arc(k.x2,k.y2,k.mark?26:9,0,7);cx.stroke();if(k.mark){cx.globalAlpha=.16;cx.fillStyle=red;cx.beginPath();cx.arc(k.x2,k.y2,26,0,7);cx.fill()}}
 else if(k.k=='swing'){const x=k.x,y=k.y,dir=k.dir||1,w=k.w||140,h=k.h||120;cx.save();cx.translate(x,y);cx.scale(dir,1);cx.globalAlpha=.16+.12*p;cx.fillStyle=red;cx.beginPath();cx.moveTo(0,0);cx.quadraticCurveTo(w*.55,-h,w,0);cx.quadraticCurveTo(w*.55,h,0,0);cx.closePath();cx.fill();cx.globalAlpha=.8+.2*pu;cx.strokeStyle=red;cx.lineWidth=4;cx.setLineDash([13,7]);cx.beginPath();cx.moveTo(0,-5);cx.quadraticCurveTo(w*.55,-h,w,0);cx.quadraticCurveTo(w*.55,h,0,5);cx.stroke();cx.setLineDash([]);cx.globalAlpha=.9;cx.strokeStyle=hot;cx.lineWidth=3;cx.beginPath();cx.arc(w*.55,0,h*.72,-1.15,1.15);cx.stroke();cx.restore()}
 else if(k.k=='orb'){const r=8+p*36,g=cx.createRadialGradient(k.x,k.y,0,k.x,k.y,r*2.5);g.addColorStop(0,'#fff');g.addColorStop(.28,hot);g.addColorStop(1,'#ff354f00');cx.fillStyle=g;cx.globalAlpha=.35+.65*p;cx.beginPath();cx.arc(k.x,k.y,r*2.5,0,7);cx.fill();cx.strokeStyle=red;cx.lineWidth=3;cx.globalAlpha=.8;cx.beginPath();cx.arc(k.x,k.y,r*(1.4+.25*Math.sin(T*22)),0,7);cx.stroke()}
 cx.restore()}
function drawBoss(e){if(e.btype=='spider')return drawSpiderBoss(e);const T=G.t,dead=e.hp<=0,u=e.h/120,id=e.btype,fl=e.fl>0,bob=Math.sin(T*2.2)*4,mv=Math.abs(e.vx)>20?Math.sin(T*8):0,C=a=>dead?'#a02a2f':fl?'#ffffff':a;
 cx.save();cx.translate(e.x,e.y);
 if(dead){cx.rotate(e.dk*Math.min(1,(1-e.dd/1.3)*2.4)*1.5);cx.globalAlpha=Math.min(1,e.dd*3)}
 else{const sg=cx.createRadialGradient(0,2,2,0,2,60*u);sg.addColorStop(0,'#000a');sg.addColorStop(1,'#0000');cx.fillStyle=sg;cx.beginPath();cx.ellipse(0,2,64*u,10*u,0,0,7);cx.fill()}
 cx.scale(e.f*u,u);cx.lineJoin='round';cx.lineCap='round';OL=1;cx.lineWidth=3;cx.strokeStyle='#0b0d17';
 if(id=='warlord'){const b=bob*1.3,au=cx.createRadialGradient(0,-70+b,10,0,-70+b,110);au.addColorStop(0,'#8a4dff44');au.addColorStop(1,'#8a4dff00');cx.fillStyle=au;cx.beginPath();cx.arc(0,-70+b,110,0,7);cx.fill();
  cx.beginPath();cx.moveTo(-18,-96+b);for(let i=0;i<=8;i++){cx.lineTo(-60+i*13+Math.sin(T*3+i)*4,-8+b+Math.sin(T*4+i*1.3)*7+(i%2?10:0))}cx.lineTo(14,-96+b);cx.closePath();const cg=cx.createLinearGradient(0,-96,0,0);cg.addColorStop(0,C('#2b1647'));cg.addColorStop(1,C('#0e0618'));cx.fillStyle=cg;cx.fill();cx.stroke();
  for(const s of[-1,1]){cx.beginPath();cx.moveTo(s*8-6,-40+b);cx.quadraticCurveTo(s*14,-20+b,s*10+Math.sin(T*5+s)*6,-2);cx.lineTo(s*8+6,-40+b);cx.fillStyle=C('#1d1033');cx.fill()}
  rr(-24,-100+b,48,56,C('#34285c'),cx,8);rr(-24,-100+b,48,12,C('#4a3a82'),cx,5);rr(-16,-74+b,32,8,C('#221a3d'),cx,3);
  cx.fillStyle=`rgba(190,120,255,${.6+.4*Math.sin(T*4)})`;cx.beginPath();cx.arc(0,-70+b,7,0,7);cx.fill();
  for(const s of[-1,1]){cx.beginPath();cx.moveTo(s*20,-96+b);cx.lineTo(s*44,-110+b);cx.lineTo(s*50,-92+b);cx.lineTo(s*38,-82+b);cx.lineTo(s*22,-84+b);cx.closePath();cx.fillStyle=C('#4a3a82');cx.fill();cx.stroke();cx.beginPath();cx.moveTo(s*38,-104+b);cx.lineTo(s*42,-126+b);cx.lineTo(s*46,-104+b);cx.fill();cx.stroke()}
  const ang=e.atk&&e.atk.k=='nova'?-1.9:-.6+mv*.15;cx.save();cx.translate(34,-84+b);cx.rotate(ang);rr(-4,-4,34,8,C('#34285c'),cx,3);cx.fillStyle=C('#cdbcff');cx.beginPath();cx.moveTo(30,-9);cx.lineTo(100,-1);cx.lineTo(30,9);cx.closePath();cx.fill();cx.stroke();cx.restore();
  rr(-13,-126+b,26,28,C('#2a2050'),cx,9);cx.beginPath();cx.moveTo(-12,-118+b);cx.quadraticCurveTo(-26,-132+b,-18,-148+b);cx.quadraticCurveTo(-12,-134+b,-6,-124+b);cx.moveTo(12,-118+b);cx.quadraticCurveTo(26,-132+b,18,-148+b);cx.quadraticCurveTo(12,-134+b,6,-124+b);cx.fillStyle=C('#4a3a82');cx.fill();cx.stroke();
  cx.fillStyle='#d8a8ff';cx.fillRect(1,-114+b,9,4);cx.fillRect(-9,-114+b,6,4)}
 else if(id=='colossus'){const wk=mv*6,arm=e.tel&&e.tel.arm!=null?e.tel.arm:0;
  rr(-34,-48,28,48+wk*.2,C('#6d7380'),cx,5);rr(6,-48,28,48-wk*.2,C('#6d7380'),cx,5);rr(-38,-8,34,10,C('#585e6a'),cx,3);rr(4,-8,34,10,C('#585e6a'),cx,3);
  rr(-46,-122,92,78,C('#8a909c'),cx,10);rr(-46,-122,92,16,C('#a0a6b2'),cx,8);
  cx.strokeStyle=C('#ff9a3c');cx.lineWidth=3;cx.beginPath();cx.moveTo(-30,-110);cx.lineTo(-20,-88);cx.lineTo(-30,-70);cx.moveTo(20,-114);cx.lineTo(28,-92);cx.lineTo(14,-74);cx.lineTo(24,-58);cx.moveTo(-6,-100);cx.lineTo(-2,-80);cx.stroke();cx.strokeStyle='#0b0d17';
  if(e.vul>0){const p=.6+.4*Math.sin(T*14),g=cx.createRadialGradient(0,-78,2,0,-78,26);g.addColorStop(0,`rgba(255,240,150,${p})`);g.addColorStop(1,'rgba(255,160,40,0)');cx.fillStyle=g;cx.beginPath();cx.arc(0,-78,26,0,7);cx.fill()}
  for(const s of[-1,1]){cx.save();cx.translate(s*54,-108);cx.rotate(s>0?-2.5*arm+mv*.2:.2-mv*.2);rr(-12,-4,24,52,C('#7a808c'),cx,6);rr(-16,44,32,30,C('#6a707c'),cx,6);cx.restore()}
  rr(-15,-146,30,26,C('#7a808c'),cx,7);cx.fillStyle='#ffb347';cx.fillRect(2,-136,9,5);cx.fillRect(-10,-136,7,5)}
 else if(id=='necromancer'){const b=bob*1.4;cx.beginPath();cx.moveTo(-16,-118+b);cx.quadraticCurveTo(-46,-60+b,-40,-6);for(let i=0;i<=6;i++)cx.lineTo(-40+i*13.3,-4+(i%2?10:0)+Math.sin(T*3+i)*3);cx.quadraticCurveTo(46,-60+b,16,-118+b);cx.closePath();const rg=cx.createLinearGradient(0,-118,0,0);rg.addColorStop(0,C('#33195a'));rg.addColorStop(1,C('#10081f'));cx.fillStyle=rg;cx.fill();cx.stroke();
  cx.strokeStyle='#7aff9a';cx.globalAlpha=.7;cx.lineWidth=2;cx.beginPath();cx.moveTo(-4,-100+b);cx.lineTo(-6,-10);cx.moveTo(4,-100+b);cx.lineTo(6,-10);cx.stroke();cx.globalAlpha=1;cx.strokeStyle='#0b0d17';cx.lineWidth=3;
  cx.beginPath();cx.arc(0,-124+b,19,0,7);cx.fillStyle=C('#1b0e33');cx.fill();cx.stroke();cx.fillStyle='#05020b';cx.beginPath();cx.ellipse(2,-122+b,11,13,0,0,7);cx.fill();
  cx.fillStyle='#7aff9a';cx.beginPath();cx.ellipse(-1,-124+b,2.6,3.4,0,0,7);cx.ellipse(8,-124+b,2.6,3.4,0,0,7);cx.fill();
  cx.strokeStyle='#5a3b22';cx.lineWidth=5;cx.beginPath();cx.moveTo(40,-20);cx.lineTo(40,-150+b);cx.stroke();cx.strokeStyle='#0b0d17';cx.lineWidth=3;
  const fg=cx.createRadialGradient(40,-160+b,2,40,-160+b,30);fg.addColorStop(0,'#caffd8');fg.addColorStop(.4,'rgba(76,255,138,.5)');fg.addColorStop(1,'rgba(76,255,138,0)');cx.fillStyle=fg;cx.beginPath();cx.arc(40,-160+b,30,0,7);cx.fill();rr(33,-168+b,14,13,'#e8f1de',cx,4);
  cx.fillStyle='#d8e6cd';for(const p of[[-30,-70+b],[34,-84+b]]){cx.beginPath();cx.arc(p[0],p[1],6,0,7);cx.fill();cx.stroke()}
  for(let i=0;i<3;i++){const a=T*2+i*2.1;cx.fillStyle='rgba(154,255,192,.5)';cx.beginPath();cx.arc(Math.cos(a)*50,-80+Math.sin(a*1.3)*30+b,5,0,7);cx.fill()}}
 else{const wk=mv*5;rr(-30,-50,24,50+wk*.2,C('#5d6b86'),cx,4);rr(6,-50,24,50-wk*.2,C('#5d6b86'),cx,4);rr(-34,-8,30,10,C('#46526b'),cx,3);rr(4,-8,30,10,C('#46526b'),cx,3);
  rr(-34,-118,68,72,C('#7b8aa6'),cx,10);rr(-34,-118,68,14,C('#9aa8c4'),cx,6);rr(-26,-98,20,10,C('#4a5873'),cx,2);rr(6,-98,20,10,C('#4a5873'),cx,2);rr(-26,-56,52,8,C('#4a5873'),cx,2);
  const p=.7+.3*Math.sin(T*10),cg=cx.createRadialGradient(0,-78,2,0,-78,24);cg.addColorStop(0,'#ffffff');cg.addColorStop(.4,`rgba(100,220,255,${p})`);cg.addColorStop(1,'rgba(60,160,255,0)');cx.fillStyle=cg;cx.beginPath();cx.arc(0,-78,24,0,7);cx.fill();
  for(const s of[-1,1]){cx.fillStyle=C('#3d4a63');cx.beginPath();cx.arc(s*42,-112,11,0,7);cx.fill();cx.stroke();cx.save();cx.globalCompositeOperation='lighter';cx.strokeStyle='#8feeff';cx.lineWidth=2;cx.beginPath();let x=s*42,y=-122;cx.moveTo(x,y);for(let i=0;i<5;i++){x+=(R()-.5)*22-s*4;y-=8+R()*10;cx.lineTo(x,y)}cx.stroke();cx.restore()}
  for(const s of[-1,1]){cx.save();cx.translate(s*40,-104);cx.rotate(s*.15+(s>0?mv*.15:-mv*.15));rr(-9,-2,18,46,C('#6a7894'),cx,5);rr(-13,40,26,24,C('#46526b'),cx,5);cx.restore()}
  rr(-15,-142,30,26,C('#6a7894'),cx,7);cx.fillStyle='#7be8ff';cx.fillRect(-10,-133,22,6);cx.strokeStyle='#8feeff';cx.lineWidth=2;cx.beginPath();cx.moveTo(0,-142);cx.lineTo(0,-156);cx.stroke()}
 OL=0;cx.restore();if(!dead&&e.tel)drawTel(e)}

function updP(dt0){for(const p of P){const dt=G.timeField?dt0*tsAt(p.x,p.y,p.tm):dt0;p.life-=dt;p.age+=dt;
 if(p.t=='r'||p.t=='c'){if(p.age>(p.t=='c'?.18:.35)){let tg=null,bd=1e9;for(const o of ents)if(o.hp>0&&o.tm!=p.tm){const d=Math.hypot(o.x-p.x,o.y-o.h/2-p.y);if(d<bd){bd=d;tg=o}}if(tg){const ca=Math.atan2(p.vy,p.vx);let da=Math.atan2(tg.y-tg.h/2-p.y,tg.x-p.x)-ca;da=Math.atan2(Math.sin(da),Math.cos(da));const na=ca+cl(da,p.t=='c'?-1.3*dt:-2.3*dt,p.t=='c'?1.3*dt:2.3*dt),sp=Math.min(p.t=='c'?370:460,Math.hypot(p.vx,p.vy)+(p.t=='c'?90:260)*dt);p.vx=Math.cos(na)*sp;p.vy=Math.sin(na)*sp}}PT.push({x:p.x,y:p.y,vx:R()*30-15,vy:R()*30-15,l:.45,c:p.col||'#c9c9c9',r:p.t=='c'?4+R()*2:3+R()*2})}
 if(p.t=='q'&&p.src){if(p.age>.48)p.returning=1;if(R()<dt*38)PT.push({x:p.x,y:p.y,vx:(R()-.5)*45,vy:(R()-.5)*45,l:.24,c:p.returning?'#ffe5b2':'#ff9c50',r:1.5+R()*2});if(p.returning){const dx=p.src.x-p.x,dy=(p.src.y-p.src.h*.5)-p.y,d=Math.hypot(dx,dy);if(d<25){p.life=0}else{const a=Math.atan2(dy,dx),sp=900;p.vx=Math.cos(a)*sp;p.vy=Math.sin(a)*sp}}}
 const ox=p.x,oy=p.y;p._sa34SweepTarget=null;p.vy+=(p.g||0)*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(blockEnemyProjectile(p,ox,oy))continue;if(sa34SweepGravityProjectile(p,ox,oy,p.x,p.y))continue;const sa34Contact=sa34FindProjectileEntityContact(p,ox,oy,p.x,p.y);if(sa34Contact){p._sa34SweepTarget=sa34Contact.o;p.x=sa34Contact.x;p.y=sa34Contact.y;if(p.t==='r'||p.t==='g'||p.t==='z'||p.big){p.life=0;p._sa34Impact=1;continue}}if(p.tpc>0)p.tpc-=dt;else if(DY.tp.length)ixProj(p);
 if(p.t=='h'){let floor=null;if(p.y>=GY)floor=GY;if(p.vy>0)for(const q of M.pl)if(p.x>q[0]&&p.x<q[0]+q[2]&&p.y>=q[1]&&p.y-p.vy*dt<=q[1])floor=floor==null?q[1]:Math.min(floor,q[1]);if(floor!=null){p.y=floor;p.life=0;IT.push({x:cl(p.x,24,W-24),y:floor,vy:0,wp:null,kit:true,tm:p.tm,life:24,air:false,medThrown:true,src:p.src,km:p.km||1});fx(p.x,floor-8,8,'#7ee08a',125);TX.push({x:p.x,y:floor-30,t:'АПТЕЧКА НА ЗЕМЛЕ',l:.8,c:'#7ee08a'})}continue}
 if(OB.length&&propHit(p))continue;
 for(const o of ents){if(o.hp<=0||o.bat>0||o.tm==p.tm||p.life<=0)continue;if(p._sa34SweepTarget&&o!==p._sa34SweepTarget)continue;if(!p._sa34SweepTarget&&(Math.abs(p.x-o.x)>=o.w/2+5||p.y<=o.y-o.h-5||p.y>=o.y+3))continue;
  if(o.ch==3&&!o.cl&&phase(p,o))continue;
  if(o.mirror>0&&!p.reflected){p.tm=o.tm;p.vx=-p.vx*1.12;p.vy=-p.vy*1.12;p.src=o;p.reflected=1;p.age=0;p.life=Math.max(p.life,1.25);o.sw=.3;fx(p.x,p.y,12,'#a8e9ff',260);ZP.push({x1:o.x,y1:o.y-o.h*.5,x2:p.x,y2:p.y,life:.2,c:'#a8e9ff'});break}
  if(o.wp=='katana'&&(o.katRefs||0)<5&&Math.sign(p.x-o.x)==o.f){p.tm=o.tm;p.vx=-p.vx*1.1;p.vy=-p.vy;p.src=o;p.age=0;p.life=Math.max(p.life,1.5);o.sw=.3;fx(p.x,p.y,10,'#fff',240);G.sh=Math.max(G.sh,4);
   o.rf=.12;o.katRefs=(o.katRefs||0)+1;if(o.katRefs>=5)brk(o);break}
  if(p.t=='q'){p.hitTargets=p.hitTargets||[];if(!p.hitTargets.includes(o)){p.hitTargets.push(o);hit(o,p.dm,p.src,Math.sign(p.vx)*130,p.fz,1,p.aid);fx(p.x,p.y,8,'#ffa85c',200)}continue}
  if(p.t=='p'){p.life=0;hit(o,p.dm,p.src,Math.sign(p.vx)*p.dm*3,p.fz,1,p.aid);if(p.src&&p.src.hp>0){o.vx+=(p.src.x-o.x)*.9;o.vy-=100}fx(p.x,p.y,14,'#e4c47a',260);break}
  if(p.pierce>0){if(p.hl&&p.hl.includes(o))continue;(p.hl=p.hl||[]).push(o);p.pierce--;hit(o,p.dm,p.src,Math.sign(p.vx)*p.dm*2,p.fz,1,p.aid);p.dm*=.8;fx(p.x,p.y,6,'#d9c8a0',160);continue}p.life=0;if(p.t!='r'&&p.t!='g'&&p.t!='z'){hit(o,p.dm,p.src,Math.sign(p.vx)*p.dm*3,p.fz,1,p.aid);if(p.t=='f')st(o,'bn',2.5);if(p.dot){st(o,'bn',p.dot);st(o,'sl',1.2)}if(p.t=='n')bleed(o)}break
 }
 if(p.life>0&&TUR.length&&p.t!='q')for(const t of TUR)if(t.hp>0&&t.tm!=p.tm&&Math.abs(p.x-t.x)<22&&p.y>t.y-44&&p.y<t.y+2){p.life=0;if(p.t!='r'&&p.t!='g'&&p.t!='z')hitTur(t,p.dm*(p.t=='f'?.5:1),p.src);break}
 if((p.t=='r'||p.t=='z')&&(p.x<2||p.x>W-2||M.pl.some(q=>p.x>q[0]&&p.x<q[0]+q[2]&&p.y>q[1]-4&&p.y<q[1]+18)))p.life=0;
 if(p.y>GY){if(p.t=='g'){p.y=GY;p.vy=-Math.abs(p.vy)*.5;p.vx*=.7}else if(p.t!='q')p.life=0}if(p.x<-60||p.x>W+60||p.y<-300){p.life=0;p.oob=1}}
 clash();compactInPlace(P,p=>{if(p.life>0)return true;if((p.t=='r'||p.t=='g'||p.t=='z'||p.big)&&!p.oob)boom(p);return false})}
function weightedDrop(){const entries=Object.entries(DROP_WEIGHTS),total=entries.reduce((n,v)=>n+v[1],0);let r=R()*total;for(const[k,w]of entries){r-=w;if(r<=0)return k}return 'pistol'}
function spawnIT(){const r=R(),kit=r<.10,rain=!kit&&r<.13,gravity=!kit&&!rain&&r<.14;IT.push({x:itemX(),y:-60,vy:0,wp:gravity?'gravity':rain?'rain':weightedDrop(),kit,life:26})}
