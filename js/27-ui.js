/* ===================================================================
   v3.0 — ИНТЕРФЕЙС: эволюции Барда, легендарные (аниме) эволюции,
   кооперативные узлы, экран мастерства оружия, анализ боя
   =================================================================== */

/* ---------- эволюции Барда + подписи ---------- */
Object.assign(EVN,{bdPow:'сила баффов барда',bdDur:'длительность баффов барда'});
EVO[BARD_CH]=mkEvo(
 EV('Песнь стойкости','HP +30%, баффы защиты на 15% сильнее',{hp:1.3,bdPow:1.15}),
 EV('Боевой гимн','урон +20%, все баффы на 25% сильнее',{dm:1.2,bdPow:1.25}),
 EV('Виртуоз','способность на 25% чаще, баффы на 30% дольше',{kcm:1.25,bdDur:1.3}));

/* ---------- легендарные эволюции (ярус 5) ---------- */
const LEG_KIND=[
 {id:'phoenix',th:'vit',t:'Раз за матч при смертельном ударе — воскрешение с 60% HP, взрыв вокруг и 2 с неуязвимости.'},
 {id:'blades',th:'dmg',t:'Каждые 9 с с неба падают 4 клинка на ближайших врагов (по 52 урона).'},
 {id:'overdrive',th:'util',t:'Способность включает «Предел»: 6 с урон +35%, скорость +25%, скорострельность +30%; перезарядка способности −30%.'}];
const LEG_RIDER={
 orbit:'Три клинка вращаются вокруг тебя и режут врагов рядом.',
 aura:'Вокруг тебя пылает аура: 7 урона/с врагам в радиусе.',
 shockwave:'Приземление после падения создаёт ударную волну.',
 timestop:'При HP ниже 35% время замирает: враги оглушены на 2 с (раз в 25 с).',
 chain:'Каждое 5-е попадание бьёт цепной молнией по трём целям.',
 afterimage:'20% шанс уйти от удара: оставляешь послеобраз и появляешься в 200 px.'};
const LEG_DATA={
 0:[['Воля героя','aura'],['Клинок героя','orbit'],['Пробуждение героя','shockwave']],
 2:[['Неукротимая ярость','shockwave'],['Кровавая жатва','aura'],['Режим берсерка','orbit']],
 3:[['Призрачная душа','afterimage'],['Тысяча теней','chain'],['Шаг сквозь миры','afterimage']],
 4:[['Воля обоих','orbit'],['Зеркальный клинок','chain'],['Теневой легион','afterimage']],
 5:[['Дыхание жизни','aura'],['Алый скальпель','orbit'],['Чудо исцеления','timestop']],
 6:[['Бессмертный граф','afterimage'],['Багровая луна','aura'],['Ночной владыка','timestop']],
 7:[['Мех-ядро','orbit'],['Орбитальный залп','chain'],['Протокол «Омега»','shockwave']],
 8:[['Клятва клинка','afterimage'],['Дождь мечей','orbit'],['Золотая дуэль','chain']],
 9:[['Несокрушимый бастион','aura'],['Штурм-протокол','shockwave'],['Железный марш','orbit']],
 10:[['Вечное падение','afterimage'],['Метеорный удар','shockwave'],['Танец ветра','chain']],
 11:[['Кулак судьбы','shockwave'],['Ураганные удары','chain'],['Пробуждение мастера','aura']],
 12:[['Вторая жизнь слизи','aura'],['Кислотный потоп','chain'],['Король слизи','orbit']],
 13:[['Мёртвая хватка','afterimage'],['Приговор','chain'],['Палач теней','timestop']],
 14:[['Дух предков','aura'],['Гнев небес','chain'],['Великий ритуал','timestop']],
 15:[['Ястребиный взор','afterimage'],['Выстрел-комета','chain'],['Охота без пощады','orbit']],
 16:[['Песнь жизни','aura'],['Симфония клинков','orbit'],['Финальный аккорд','timestop']]};
for(const ch in EVO){const D=EVO[ch],ld=LEG_DATA[ch];if(!ld)continue;
 LEG_KIND.forEach((k,i)=>{const [n,rid]=ld[i];D.subs[k.th].push({id:'L'+i,tier:5,cost:10,n:'★ '+n,up:k.t+' '+LEG_RIDER[rid],dn:'',m:{leg:k.id,rid}})})}

/* ---------- хранение коопов ---------- */
try{const v=JSON.parse(localStorage.getItem(EVO_KEY)||'null');EVOS.coop=(v&&v.coop)||{}}catch(x){EVOS.coop={}}
if(!EVOS.coop)EVOS.coop={};
function coopBuy(s,id){const n=COOPD[id];if(!n)return;const L=EVOS.coop[s]||(EVOS.coop[s]=[]);if(L.includes(id)||evoPts(s)<n.cost)return;L.push(id);EVOS.spent[s]+=n.cost;evoSave();evoRender()}
function coopSell(s,id){const n=COOPD[id],L=EVOS.coop[s]||[],i=L.indexOf(id);if(!n||i<0)return;L.splice(i,1);EVOS.spent[s]-=n.cost;evoSave();evoRender()}
const clsName=c=>c<0?'любой класс':CH[c].n;
const _evoRender0=evoRender;
evoRender=function(){_evoRender0();
 const eb=$('eb'),s=EV_UI.slot,ch=EV_UI.ch,D=EVO[ch],sel=evoSel(s,ch),pts=evoPts(s);
 if(sel&&D){const leg=(D.subs[sel.main]||[]).filter(x=>x.tier==5),have=sel.subs.some(x=>evoNode(ch,sel,x).tier==4);
  const hh=`<p style="margin:8px 0 4px"><b>★ Ярус 5 · Легендарные</b> <small>· 10 PTS · нужен ярус 4 · меняют стиль боя</small></p><div class="evg">`+leg.map(n=>{const own=sel.subs.includes(n.id);
   return `<div class="evc ${own?'own':''} leg"><div class="evh"><b>${n.n}</b><span class="evcost">${n.cost} PTS</span></div><p class="evu">▲ ${n.up}</p>${own?`<button class="ch s" onclick="evoDo('unsub','${n.id}')">Убрать (+${n.cost})</button>`:!have?'<small>нужен ярус 4</small>':pts>=n.cost?`<button class="ch s" onclick="evoDo('sub','${n.id}')">Взять</button>`:'<small>не хватает PTS</small>'}</div>`}).join('')+`</div>`;
  const rb=eb.querySelector('button[onclick="evoDo(\'reset\')"]');if(rb)rb.parentElement.insertAdjacentHTML('beforebegin',hh)}
 const list=COOP.filter(n=>n.a==ch||n.b==ch),own=EVOS.coop[s]||[];
 let ch2=`<h2 style="margin:16px 0 4px">Кооперативные узлы <small>(${CH[ch].n})</small></h2><p style="margin:0 0 8px"><small>Работают в команде: у тебя этот класс, а у союзника — нужный. Бонус получают оба, а особый НАВЫК срабатывает вместе с твоей способностью (раз в 14 с).</small></p>`;
 ch2+=list.length?`<div class="evg">`+list.map(n=>{const o=own.includes(n.id),need=n.a==ch?n.b:n.a;
  return `<div class="evc ${o?'own':''}"><div class="evh"><b>${n.n}</b><span class="evcost">${n.cost} PTS</span></div><p class="evu" style="margin:2px 0"><b>Нужен союзник:</b> ${clsName(need)}</p><p class="evu">${n.d}</p>${o?`<button class="ch s" onclick="coopSell(${s},'${n.id}')">Убрать (+${n.cost})</button>`:pts>=n.cost?`<button class="ch s" onclick="coopBuy(${s},'${n.id}')">Взять</button>`:'<small>не хватает PTS</small>'}</div>`}).join('')+`</div>`:`<p><small>Для этого класса пока нет кооперативных узлов.</small></p>`;
 const last=[...eb.children].pop();if(last)last.insertAdjacentHTML('beforebegin',ch2)};

/* ---------- мастерство оружия ---------- */
function mastScreen(){let el=document.getElementById('mast');if(!el){el=document.createElement('div');el.className='sc';el.id='mast';el.innerHTML='<div class="box" id="mb"></div>';document.body.appendChild(el)}
 MS_UI.back=cur=='mast'?MS_UI.back:cur;show('mast');mastRender()}
const MS_UI={slot:0,f:'all',back:'menu'};
function weaponIcon(w){const c=document.createElement('canvas');c.width=96;c.height=48;const o=cx;cx=c.getContext('2d');try{cx.translate(30,26);cx.scale(1.15,1.15);gun(w,{sw:0,f:1,sz:1,x:0,y:0})}catch(e){}cx=o;return c.toDataURL()}
const _wIc={};
function mastRender(){const s=MS_UI.slot,nS=S.t3?3:2,ws=Object.keys(WP).filter(w=>w!='fist'),rows=ws.map(w=>({w,xp:mastXp(s,w),l:mastLvl(s,w)}));
 const shown=rows.filter(r=>MS_UI.f=='all'||(MS_UI.f=='used'&&r.xp>0)||(MS_UI.f=='max'&&r.l>=5)).sort((a,b)=>b.xp-a.xp);
 const tot=rows.reduce((a,r)=>a+r.l,0),maxed=rows.filter(r=>r.l>=5).length;
 let h=`<h1 style="font-size:34px">МАСТЕРСТВО ОРУЖИЯ</h1><p style="margin:2px 0 10px">Чем больше урона и убийств оружием — тем выше уровень (I–V): растут урон, скорострельность и боезапас.</p>`;
 h+=`<div class="row" style="align-items:center;margin-bottom:8px">`+Array.from({length:nS},(_,i)=>`<button class="ch s ${i==s?'on':''}" onclick="MS_UI.slot=${i};mastRender()">Игрок ${i+1}</button>`).join('')+`<span style="margin-left:10px">Открыто уровней: <b>${tot}</b> / ${ws.length*5} · максимум: <b>${maxed}</b></span></div>`;
 h+=`<div class="row" style="margin-bottom:10px">`+[['all','Всё оружие'],['used','Только использованное'],['max','Максимум']].map(([k,n])=>`<button class="ch s ${MS_UI.f==k?'on':''}" onclick="MS_UI.f='${k}';mastRender()">${n}</button>`).join('')+`</div><div class="msg">`;
 h+=shown.map(r=>{const W=WP[r.w],l=r.l,lo=l?MAST_T[l-1]:0,hi=l<5?MAST_T[l]:MAST_T[4],pr=l>=5?100:Math.round((r.xp-lo)/(hi-lo)*100);if(!_wIc[r.w])_wIc[r.w]=weaponIcon(r.w);
  const dm=[0,4,8,12,16,22][l],cd=[0,2,4,6,8,12][l],am=[0,5,10,15,20,25][l];
  return `<div class="msc ${l>=5?'max':''}"><img src="${_wIc[r.w]}" width="72" height="36"><div style="flex:1"><div class="evh"><b>${W.n}</b><span class="evcost">${l?ROM[l]:'—'}</span></div><div class="mbar"><i style="width:${pr}%;background:${W.c}"></i></div><small>${l>=5?'МАКСИМУМ':Math.floor(r.xp)+' / '+hi+' опыта'} · урон +${dm}% · темп +${cd}% · патроны +${am}%</small></div></div>`}).join('')||'<p>Пока ничего нет.</p>';
 h+=`</div><div class="row" style="margin-top:14px"><button class="bt big" onclick="show(MS_UI.back||'menu')">Назад</button></div>`;$('mb').innerHTML=h}

/* ---------- анализ боя ---------- */
const _endMatch0=endMatch;
endMatch=function(){_endMatch0();try{analysisRender()}catch(e){console.warn(e)}};
function analysisRender(){const g=G.stats||{},ids=Object.keys(g).map(Number).sort();const box=document.querySelector('#end .box');let an=document.getElementById('an');if(!an){an=document.createElement('div');an.id='an';box.insertBefore(an,box.querySelector('.row'))}
 if(!ids.length){an.innerHTML='';return}
 const mx=k=>Math.max(1,...ids.map(i=>g[i][k])),nm=i=>'Игрок '+(i+1),fm=v=>Math.round(v).toLocaleString('ru'),tf=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
 const best=(k)=>{let b=null;for(const i of ids)if(g[i][k]>0&&(b==null||g[i][k]>g[b][k]))b=i;return b};
 const aw={};const add=(i,t)=>{if(i!=null&&ids.length>1)(aw[i]=aw[i]||[]).push(t)};
 add(best('dealt'),'⚔ Больше всего урона');add(best('taken'),'🛡 Принял удар');add(best('heal'),'✚ Лучший лекарь');add(best('kills'),'☠ Больше убийств');add(best('maxHit'),'💥 Самый сильный удар');add(best('boss'),'👑 Боссобой');
 const score=i=>g[i].dealt+g[i].kills*80+g[i].heal*.6-g[i].deaths*60,mvp=ids.slice().sort((a,b)=>score(b)-score(a))[0];
 const gainPts=i=>Math.floor((EVOS.kills[i]||0)/EVO_KILLS)-Math.floor(((G.evo0||[])[i]||0)/EVO_KILLS);
 const lv=(m,i,w)=>{const x=(m&&m[i]&&m[i][w])||0;let l=0;while(l<5&&x>=MAST_T[l])l++;return l};
 let h=`<h2 style="margin:14px 0 8px">Анализ боя</h2><div class="angrid">`;
 for(const i of ids){const q=g[i],col=COL[q.c]||'#999',wd=Object.entries(q.wd).sort((a,b)=>b[1]-a[1]).slice(0,4),wt=Object.values(q.wd).reduce((a,b)=>a+b,0)||1;
  const ups=Object.keys(WP).filter(w=>lv(MAST,i,w)>lv(G.mast0,i,w)).map(w=>`${WP[w].n} → ${ROM[lv(MAST,i,w)]}`);
  const bar=(k,lab,c)=>`<div class="anr"><span>${lab}</span><b>${fm(q[k])}</b><div class="mbar"><i style="width:${q[k]/mx(k)*100}%;background:${c}"></i></div></div>`;
  h+=`<div class="anc ${i==mvp&&ids.length>1?'mvp':''}"><div class="anh"><i style="background:${col}"></i><b>${nm(i)}</b> <span>${CH[q.ch]?CH[q.ch].n:''}</span>${i==mvp&&ids.length>1?'<em>MVP</em>':''}</div>`;
  h+=(aw[i]||[]).map(t=>`<span class="med">${t}</span>`).join('');
  h+=`<div style="margin-top:8px">${bar('dealt','Урон нанесён','#ff6a5a')}${bar('taken','Урон получен','#6aa7ff')}${bar('heal','Лечение','#4ade80')}</div>`;
  h+=`<div class="anstats"><div><b>${q.kills}</b><small>убийств</small></div><div><b>${q.deaths}</b><small>смертей</small></div><div><b>${q.maxHit}</b><small>макс. удар</small></div><div><b>${q.abil}</b><small>способностей</small></div><div><b>${q.shots}</b><small>выстрелов</small></div><div><b>${tf(q.alive)}</b><small>в живых</small></div></div>`;
  if(q.zk||q.boss)h+=`<small>Зомби убито: <b>${q.zk}</b>${q.boss?' · урон боссу: <b>'+fm(q.boss)+'</b>':''}</small><br>`;
  if(wd.length)h+=`<div style="margin-top:6px"><small><b>Урон по оружию</b></small>`+wd.map(([k,v])=>`<div class="anr"><span>${WP[k]?WP[k].n:k=='turret'?'Турель':k=='totem'?'Тотемы':'Кулаки'}</span><b>${Math.round(v/wt*100)}%</b><div class="mbar"><i style="width:${v/wt*100}%;background:${WP[k]?WP[k].c:'#b8a'}"></i></div></div>`).join('')+`</div>`;
  const pg=gainPts(i);if(pg>0||ups.length)h+=`<div style="margin-top:6px" class="med up">${pg>0?'+'+pg+' PTS ':''}${ups.length?'· мастерство: '+ups.join(', '):''}</div>`;
  h+=`</div>`}
 h+=`</div>`;an.innerHTML=h}

/* ---------- кнопки в меню ---------- */
(function(){const mn=document.querySelector('#menu .mn');if(mn){const b=document.createElement('button');b.className='bt';b.textContent='Мастерство оружия';b.onclick=()=>mastScreen();mn.appendChild(b)}})();
const _rs0=rs;
rs=function(){_rs0();try{const bs=document.querySelectorAll('#sb [onclick^="evoOpen("]');const last=bs[bs.length-1];if(last&&!document.getElementById('mastBtn'))last.insertAdjacentHTML('afterend','<button class="ch s" id="mastBtn" onclick="mastScreen()">Мастерство оружия</button>')}catch(e){}};
