(()=>{
  const SA32_MASTERY_ROM=['—','I','II','III','IV','V'];
  const SA32_MASTERY_DM=[0,4,8,12,16,22];
  const SA32_MASTERY_CD=[0,2,4,6,8,12];
  const SA32_MASTERY_AM=[0,5,10,15,20,25];
  let SA32_MASTERY_RETURN='menu';
  let SA32_MASTERY_FILTER='all';
  let SA32_MASTERY_SLOT=0;

  function sa32StartBrawlerDash(e){
    if(!e||!CH[e.ch]?.brawler||e.hp<=0||e.brawlerDash)return;
    const dir=e.f||1,targets=ents.filter(o=>o&&o!==e&&o.hp>0&&o.tm!==e.tm&&!o.cl&&(o.bat||0)<=0&&(o.x-e.x)*dir>8&&Math.abs((o.y-o.h*.5)-(e.y-e.h*.5))<165&&Math.abs(o.x-e.x)<=570);
    targets.sort((a,b)=>Math.hypot(a.x-e.x,a.y-a.h*.5-(e.y-e.h*.5))-Math.hypot(b.x-e.x,b.y-b.h*.5-(e.y-e.h*.5)));
    const target=targets[0];
    if(!target){TX.push({x:e.x,y:e.y-e.h-20,t:'НЕТ ЦЕЛИ ВПЕРЕДИ',l:.7,c:'#ffb6a8'});return}
    const distance=Math.max(70,Math.abs(target.x-e.x));
    e.brawlerDash={target,dir,speed:1260,t:0,duration:Math.min(.52,distance/1260+.10),hit:0};
    e.f=dir;e.vx=dir*1260;e.kc=16;e.kcMax=16;
    if(typeof slimeRecordAbility==='function')slimeRecordAbility(e,'brawlerDash',16);
    animeT('lines',e.x,e.y-e.h*.55,'#ffd166',{r:92,d:.3,n:12});
    TX.push({x:e.x,y:e.y-e.h-20,t:'ПРЯМОЙ РЫВОК',l:.8,c:'#ffd166',s:18});
  }

  function sa32ResolveBrawlerDash(e,x1,y1,x2,y2,dt){
    const dash=e&&e.brawlerDash;if(!dash)return;
    const target=dash.target;
    if(!target||target.hp<=0){e.brawlerDash=null;e.vx*=.3;return}
    const px=target.x,py=target.y-target.h*.5,ax=x1,ay=y1-e.h*.5,bx=x2,by=y2-e.h*.5,dx=bx-ax,dy=by-ay,len=dx*dx+dy*dy;
    const q=len>0?Math.max(0,Math.min(1,((px-ax)*dx+(py-ay)*dy)/len)):0;
    const distance=Math.hypot(px-(ax+dx*q),py-(ay+dy*q));
    if(distance<target.w*.5+e.w*.42+15){
      dash.hit=1;e.brawlerDash=null;e.vx=dash.dir*260;
      const tx=target.x,ty=target.y-target.h*.5;
      hit(target,34*(e.dm||1),e,dash.dir*180,0,0);
      const wx=tx-dash.dir*48,wy=ty,rad=172;
      animeT('ring',wx,wy,'#ffd166',{r:rad,d:.52});
      animeT('lines',wx,wy,'#fff0bd',{r:rad*.86,d:.38,n:22});
      animeT('slash',wx,wy,'#ffe7a0',{a:dash.dir>0?0:Math.PI,r:112,d:.35});
      for(const o of ents){
        if(!o||o===e||o.hp<=0||o.tm===e.tm)continue;
        const oy=o.y-o.h*.5,dd=Math.hypot(o.x-wx,oy-wy);
        if(dd>rad)continue;
        const fall=1-dd/rad,sign=Math.sign(o.x-wx)||dash.dir,scale=o.ch===11?.25:1;
        o.stun=Math.max(o.stun||0,.7);
        o.vx+=sign*(250+310*fall)*scale;
        o.vy-=(95+125*fall)*scale;
        if(o.B){o.atk=null;o.tel=null;o.contactWindup=0;o.contactTarget=null;o.rushT=0}
      }
      G.sh=Math.max(G.sh,10);G.hs=.065;
      TX.push({x:tx,y:ty-target.h*.5-34,t:'УДАРНАЯ ВОЛНА · СТАН 0,7 С',l:1,c:'#ffe08c',s:18});
      return;
    }
    dash.t+=dt;
    if(dash.t>=dash.duration){e.brawlerDash=null;e.vx*=.25;TX.push({x:e.x,y:e.y-e.h-18,t:'ЦЕЛЬ УШЛА ОТ РЫВКА',l:.7,c:'#ffca9b'})}
  }

  function sa32MasteryBar(id,slot){
    const xp=mastXp(slot,id),level=mastLvl(slot,id),start=level?MAST_T[level-1]:0,next=level<5?MAST_T[level]:MAST_T[4],progress=level>=5?100:Math.max(0,Math.min(100,(xp-start)/Math.max(1,next-start)*100));
    const weapon=WP[id],current=level>=5?'МАКСИМУМ':xp.toLocaleString('ru-RU')+' / '+next.toLocaleString('ru-RU')+' XP',kind=weapon.t==='k'?'melee':['b','n','p','q','s'].includes(weapon.t)?'ranged':'special',kindText=kind==='melee'?'ближнее рукопашное':kind==='ranged'?'стрелковое дальнее':'особое специальное',search=(weapon.n+' '+id+' '+kindText).toLocaleLowerCase('ru-RU').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
    const nextLabel=level>=5?'Все улучшения открыты':'До уровня '+SA32_MASTERY_ROM[level+1]+' осталось '+Math.max(0,next-xp).toLocaleString('ru-RU')+' XP';
    return '<article class="sa32-mastery-card" data-search="'+search+'" data-kind="'+kind+'" data-level="'+level+'" data-xp="'+xp+'" data-name="'+search+'"><div class="sa32-mastery-top"><b><i style="background:'+weapon.c+'"></i><span>'+weapon.n+'</span></b><strong>'+SA32_MASTERY_ROM[level]+'</strong></div><div class="sa32-mastery-track" role="progressbar" aria-valuenow="'+progress.toFixed(0)+'" aria-valuemin="0" aria-valuemax="100"><span style="width:'+progress.toFixed(1)+'%"></span></div><div class="sa32-mastery-meta"><small>'+current+'</small><small>'+progress.toFixed(0)+'%</small></div><div class="sa32-mastery-next">'+nextLabel+'</div><p><span>Урон <b>+'+SA32_MASTERY_DM[level]+'%</b></span><span>Перезарядка <b>−'+SA32_MASTERY_CD[level]+'%</b></span><span>Патроны <b>+'+SA32_MASTERY_AM[level]+'%</b></span></p></article>';
  }

  function sa32MasterySummary(slot){
    const entries=Object.keys(WP).filter(id=>id!=='fist'&&mastLvl(slot,id)>0).map(id=>({id,level:mastLvl(slot,id),xp:mastXp(slot,id)})).sort((a,b)=>b.level-a.level||b.xp-a.xp).slice(0,3);
    return entries.length?entries.map(x=>WP[x.id].n+' '+SA32_MASTERY_ROM[x.level]).join(' · '):'Пока нет прокачанного оружия';
  }

  function sa32RenderMastery(slot){
    const el=$('masteryBox');if(!el)return;SA32_MASTERY_SLOT=slot;SA32_MASTERY_FILTER='all';
    const ids=Object.keys(WP).filter(id=>id!=='fist').sort((a,b)=>mastLvl(slot,b)-mastLvl(slot,a)||mastXp(slot,b)-mastXp(slot,a)||WP[a].n.localeCompare(WP[b].n,'ru'));
    const levels=ids.filter(id=>mastLvl(slot,id)>0).length,maxed=ids.filter(id=>mastLvl(slot,id)>=5).length,totalXp=ids.reduce((sum,id)=>sum+mastXp(slot,id),0);
    el.innerHTML='<header class="sa32-mastery-header"><div><span class="sa32-kicker">АРСЕНАЛ · ПРОГРЕСС</span><h1>МАСТЕРСТВО ОРУЖИЯ</h1><p>Каждое оружие развивается отдельно. Используй его в бою, чтобы открывать постоянные улучшения.</p></div><div class="sa32-mastery-total"><strong>'+levels+'<i>/</i>'+ids.length+'</strong><span>освоено</span><small>'+maxed+' на максимуме · '+totalXp.toLocaleString('ru-RU')+' XP всего</small></div></header><nav class="sa32-mastery-tabs" aria-label="Выбор игрока">'+[0,1,2].map(i=>'<button class="ch s '+(slot===i?'on':'')+'" onclick="sa32OpenMastery('+i+')">Игрок '+(i+1)+'</button>').join('')+'</nav><div class="sa32-mastery-tools"><label class="sa32-mastery-search"><span>НАЙТИ</span><input id="sa32MasterySearch" type="search" placeholder="Название или тип оружия" autocomplete="off" oninput="sa32FilterMastery()"></label><div class="sa32-mastery-filters" role="group" aria-label="Категория оружия"><button class="active" data-mastery-filter="all" onclick="sa32MasterySetFilter(this.dataset.masteryFilter,this)">Все</button><button data-mastery-filter="melee" onclick="sa32MasterySetFilter(this.dataset.masteryFilter,this)">Ближнее</button><button data-mastery-filter="ranged" onclick="sa32MasterySetFilter(this.dataset.masteryFilter,this)">Стрелковое</button><button data-mastery-filter="special" onclick="sa32MasterySetFilter(this.dataset.masteryFilter,this)">Особое</button></div><label class="sa32-mastery-sort"><span>СОРТИРОВКА</span><select id="sa32MasterySort" onchange="sa32SortMastery()"><option value="level">По уровню</option><option value="xp">По опыту</option><option value="name">По названию</option></select></label></div><div class="sa32-mastery-grid" id="sa32MasteryGrid">'+ids.map(id=>sa32MasteryBar(id,slot)).join('')+'</div><div class="sa32-mastery-empty" id="sa32MasteryEmpty">Ничего не найдено. Попробуй изменить запрос или категорию.</div><footer class="sa32-mastery-foot"><span class="sa32-foot-mark">V</span><div><b>Максимальное мастерство</b><small>Урон +22% · перезарядка −12% · патроны +25%. Бонус к патронам не действует на оружие без боезапаса.</small></div></footer><div class="bar"><button class="bt" onclick="sa32BackMastery()">Назад</button><button class="bt big" onclick="show(\'setup\');rs()">К настройкам</button></div>';
    sa32SortMastery();
  }

  function sa32FilterMastery(){
    const grid=$('sa32MasteryGrid');if(!grid)return;const query=($('sa32MasterySearch')?.value||'').trim().toLocaleLowerCase('ru-RU');let shown=0;
    for(const card of grid.children){const kind=card.dataset.kind,search=card.dataset.search||'',ok=(SA32_MASTERY_FILTER==='all'||kind===SA32_MASTERY_FILTER)&&(!query||search.includes(query));card.hidden=!ok;if(ok)shown++}
    const empty=$('sa32MasteryEmpty');if(empty)empty.classList.toggle('on',shown===0);
  }
  function sa32MasterySetFilter(filter,button){
    SA32_MASTERY_FILTER=filter;const root=$('masteryBox');if(root)for(const item of root.querySelectorAll('[data-mastery-filter]'))item.classList.toggle('active',item===button);sa32FilterMastery();
  }
  function sa32SortMastery(){
    const grid=$('sa32MasteryGrid'),sort=$('sa32MasterySort')?.value||'level';if(!grid)return;const cards=Array.from(grid.children);
    cards.sort((a,b)=>sort==='name'?(a.dataset.name||'').localeCompare(b.dataset.name||'','ru'):sort==='xp'?(Number(b.dataset.xp)-Number(a.dataset.xp))||(Number(b.dataset.level)-Number(a.dataset.level)):(Number(b.dataset.level)-Number(a.dataset.level))||(Number(b.dataset.xp)-Number(a.dataset.xp))||(a.dataset.name||'').localeCompare(b.dataset.name||'','ru'));
    const fragment=document.createDocumentFragment();for(const card of cards)fragment.appendChild(card);grid.appendChild(fragment);sa32FilterMastery();
  }

  window.sa32OpenMastery=function(slot=0){mastSave();slot=Math.max(0,Math.min(2,slot|0));if(cur!=='mastery')SA32_MASTERY_RETURN=cur==='setup'?'setup':'menu';show('mastery');sa32RenderMastery(slot)};
  window.sa32BackMastery=function(){show(SA32_MASTERY_RETURN);if(SA32_MASTERY_RETURN==='setup')rs()};
  window.sa32FilterMastery=sa32FilterMastery;
  window.sa32MasterySetFilter=sa32MasterySetFilter;
  window.sa32SortMastery=sa32SortMastery;

  window.sa32StartBrawlerDash=sa32StartBrawlerDash;
  window.sa32ResolveBrawlerDash=sa32ResolveBrawlerDash;

  const _sa32Rs=rs;
  rs=function(){_sa32Rs();const el=$('sb');if(!el||el.querySelector('.sa32-mastery-entry'))return;const count=S.t3?3:2;const row='<div class="sa32-mastery-entry"><b>Мастерство оружия</b>'+Array.from({length:count},(_,i)=>'<button class="ch s" onclick="sa32OpenMastery('+i+')">Игрок '+(i+1)+' · '+sa32MasterySummary(i)+'</button>').join('')+'</div>';const bar=el.querySelector('.bar');if(bar)bar.insertAdjacentHTML('beforebegin',row);else el.insertAdjacentHTML('beforeend',row)};
})();
