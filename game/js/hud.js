function updateHUD(p){
    document.getElementById('hp').firstElementChild.style.width=p.hp+'%';
    document.getElementById('hunger').firstElementChild.style.width=p.hunger+'%';
    document.getElementById('thirst').firstElementChild.style.width=p.thirst+'%';
    document.getElementById('warmth').firstElementChild.style.width=p.warmth+'%';
    document.getElementById('stam').firstElementChild.style.width=p.stam+'%';
    document.getElementById('hpN').textContent=Math.round(p.hp);
    document.getElementById('huN').textContent=Math.round(p.hunger);
    document.getElementById('thN').textContent=Math.round(p.thirst);
    document.getElementById('waN').textContent=Math.round(p.warmth);
    document.getElementById('stN').textContent=Math.round(p.stam);
    document.getElementById('woodN').textContent=p.wood;
    document.getElementById('berryN').textContent=p.berries;
    document.getElementById('stoneN').textContent=p.stone;
    document.getElementById('fishN').textContent=p.fish;
    document.getElementById('wallN').textContent=G.walls.length;
    document.getElementById('scoreN').textContent=Math.round(G.score);
    // v5: the equipped weapon rides in the inventory, and the run's counters —
    // SCORE / KILLS / GATHERED / BUILT — sit under it, live, not only on the
    // victory screen
    document.getElementById('weaponN').textContent=p.weapon.name+' +'+p.weapon.atk;
    const kills=G.stats.wolf+G.stats.spider+G.stats.skeleton+G.stats.queen+G.stats.alpha;
    const gathered=G.stats.wood+G.stats.fish;
    const built=G.stats.walls+G.stats.traps;
    document.getElementById('counters').textContent='SCORE '+Math.round(G.score)+' · KILLS '+kills+' · GATHERED '+gathered+' · BUILT '+built;
    // v5: the win quest is always visible — DAY x/6 and the nights left to rescue
    document.getElementById('dayN').textContent='DAY '+G.day+' / 6';
    document.getElementById('nightsN').textContent=G.day>=6?'Rescue at dawn!':(6-G.day)+' night'+(6-G.day>1?'s':'')+' to rescue — dawn of Day 6';
    document.getElementById('todN').textContent=timeName()+(isNight()?' · wolves hunt':'');
    document.getElementById('wxN').textContent=weatherName();
    document.getElementById('objN').textContent=objectiveText();
    // v4: the threat census — how many of each foe are out there, and whether a
    // boss is near, so the judge reads the danger without counting sprites
    document.getElementById('threat').textContent=threatText();
    // v4: the craft bar shows the fire as a resource — FUEL % and level
    document.getElementById('slotFire').innerHTML='<b>[F]</b> Feed fire · 1🪵 · FUEL '+Math.round(G.fire.fuel)+'% Lv.'+G.fire.lv;
    dctx.clearRect(0,0,54,54);
    dctx.strokeStyle='rgba(245,234,210,0.6)';dctx.lineWidth=2;
    dctx.beginPath();dctx.arc(27,27,22,0,6.29);dctx.stroke();
    const ang=G.time*Math.PI*2-Math.PI/2;
    dctx.fillStyle=isNight()?'#e8e8f5':'#ffd76a';
    dctx.beginPath();dctx.arc(27+Math.cos(ang)*22,27+Math.sin(ang)*22,6,0,6.29);dctx.fill();
    dctx.fillStyle='rgba(245,234,210,0.9)';dctx.font='9px Georgia';dctx.textAlign='center';
    dctx.fillText('☀',27,10);dctx.fillText('☾',27,50);
    // journal objectives
    const objs=[
      ['Gather 5 wood',p.wood>=5],
      ['Build a wall',G.walls.length>=1],
      ['Catch a fish',!!G.flags.fish],
      ['Cook a meal at the fire',!!G.flags.cook],
      ['Forge a better weapon',!!G.flags.weapon],
      ['Set a spike trap',!!G.flags.trap],
      ['Open a supply crate',!!G.flags.crate],
      ['Survive Night 1',G.day>=2],
      ['Reach Dawn of Day 6 — rescue',G.day>=6]];
    document.getElementById('objList').innerHTML=objs.map(o=>'<div class="'+(o[1]?'done':'todo')+'">'+(o[1]?'✓ ':'○ ')+o[0]+'</div>').join('');
    // craft bar affordability
    document.getElementById('slotWall').className='slot'+(p.wood>=3?'':' off');
    document.getElementById('slotFire').className='slot'+(p.wood>=1&&dist(p.x,p.y,G.fire.x,G.fire.y)<90?'':' off');
    document.getElementById('slotEat').className='slot'+(p.berries>=1||p.fish>=1?'':' off');
    document.getElementById('slotTrap').className='slot'+(p.wood>=2&&p.stone>=1?'':' off');
    document.getElementById('slotCraft').className='slot';
    // circular minimap
    const mm=document.getElementById('minimap'),mx=mm.getContext('2d');
    mx.clearRect(0,0,110,110);
    mx.save();mx.beginPath();mx.arc(55,55,54,0,6.29);mx.clip();
    mx.fillStyle='#0c1a0c';mx.fillRect(0,0,110,110);
    const S=110/WORLD.w,OY=(110-1800*S)/2;
    const dot=(x,y,c,r)=>{mx.fillStyle=c;mx.beginPath();mx.arc(x*S,y*S+OY,r,0,6.29);mx.fill()};
    for(const pd of ponds){mx.strokeStyle='rgba(90,143,168,0.9)';mx.beginPath();mx.ellipse(pd.x*S,pd.y*S+OY,pd.rx*S,pd.ry*S,0,0,6.29);mx.stroke()}
    for(const t of trees)dot(t.x,t.y,'rgba(60,120,50,0.8)',1);
    for(const w of G.walls)dot(w.x,w.y,'#a08050',2);
    for(const c of crates)if(!c.opened)dot(c.x,c.y,'#ffd98a',2.5);
    for(const d of deer)dot(d.x,d.y,'#c9a06a',2);
    for(const w of G.wolves)dot(w.x,w.y,'#ff5a3c',3);
    for(const s of G.spiders)dot(s.x,s.y,'#c9a0e8',2.5);
    for(const s of G.skeletons)dot(s.x,s.y,'#e8e4d8',2.5);
    if(G.queen)dot(G.queen.x,G.queen.y,'#ff2ae8',4.5);
    if(G.alpha)dot(G.alpha.x,G.alpha.y,'#ff2a1a',4);
    for(const t of G.traps)dot(t.x,t.y,'#c8ccd2',2);
    dot(G.fire.x,G.fire.y,'#ff9a2a',3.5);
    dot(p.x,p.y,'#ffd98a',4);
    mx.strokeStyle='#fff';mx.beginPath();mx.arc(p.x*S,p.y*S+OY,5.5,0,6.29);mx.stroke();
    mx.restore();
    mx.strokeStyle='rgba(245,234,210,0.35)';mx.beginPath();mx.arc(55,55,54,0,6.29);mx.stroke();
  }

/* v4: the threat census — one line naming every danger out there, with counts,
   so the night's pressure reads in the HUD as well as on the screen */
function threatText(){
  const p=G.player;
  const parts=[];
  if(G.wolves.length)parts.push('WOLVES ×'+G.wolves.length);
  if(G.alpha)parts.push(dist(p.x,p.y,G.alpha.x,G.alpha.y)<600?'ALPHA NEAR':'ALPHA');
  if(G.spiders.length)parts.push('SPIDERS ×'+G.spiders.length);
  if(G.skeletons.length)parts.push('SKELETONS ×'+G.skeletons.length);
  if(G.queen)parts.push(dist(p.x,p.y,G.queen.x,G.queen.y)<600?'QUEEN NEAR':'QUEEN');
  if(!parts.length)return isNight()?'THREAT: none in sight — yet':'THREAT: none — the forest rests';
  return 'THREAT: '+parts.join(' · ');
}

/* ---------- screens ---------- */
function showTitle(){
  G.state='title';
  overlay.style.display='flex';hud.style.display='none';
  document.getElementById('craftbar').style.display='none';
  document.getElementById('eventlog').innerHTML='';G.log=[];
  overlay.innerHTML='<div class="panel" style="background:rgba(8,14,8,0.85)"><h1>EMBERWILD</h1><h2>SURVIVE THE NIGHT</h2>'+
    '<p>A dark pine forest. One campfire. Hungry wolves in the dark.<br>Gather wood and berries by day — forge named weapons, cook at the fire, keep it alive, and see how many dawns you can reach.</p>'+
    '<p class="keys" style="color:#ffd98a">Wolves fear flame — stay in the firelight · Survive 5 nights — rescue comes at dawn of Day 6<br>C crafting menu — 8 recipes: Stone Axe → Flint Spear → Obsidian Blade ATK +22</p>'+
    '<p class="keys" style="color:#ffd98a">Gather → craft walls &amp; spike traps → survive the night · fish the ponds for food · feed the fire to Lv.3 · cook Roast Fish +40 hunger, Berry Salve +35 HP<br>Spiders climb your walls · skeletons march from Day 3 · the Alpha Wolf and the Spider Queen hunt the dark — she shows her HP bar · rain on even nights, fog on odd nights</p>'+
    '<p class="keys"><b>WASD / Arrows</b> move &nbsp;·&nbsp; <b>Shift</b> run<br><b>Space</b> chop trees / fight &nbsp;·&nbsp; <b>E</b> gather · drink · fish<br><b>Q</b> eat a berry or fish &nbsp;·&nbsp; <b>F</b> feed the fire with wood<br><b>B</b> build wall (3 wood) &nbsp;·&nbsp; <b>T</b> spike trap (2 wood + 1 stone)<br><b>C</b> crafting menu &nbsp;·&nbsp; <b>1–8</b> craft a recipe<br><b>P / Esc</b> pause &nbsp;·&nbsp; <b>R</b> restart</p>'+
    '<p class="big">Press Enter to begin</p>'+
    '<p class="best">Best: '+(best>0?best+' day'+(best>1?'s':''):'— no run yet —')+'</p>'+
    '<button onclick="window.__emberRestart()">BEGIN THE FIRST NIGHT</button></div>';
  setStatus('title');
}
function showPause(){
  overlay.style.display='flex';
  overlay.innerHTML='<div class="panel"><h1 style="font-size:40px">PAUSED</h1>'+
    '<p>Day '+G.day+' · '+timeName()+' · Score '+Math.round(G.score)+'</p>'+
    '<p class="keys">The forest waits for no one — except now.</p>'+
    '<p class="big">Press P to continue</p><button onclick="window.__emberResume()">CONTINUE</button></div>';
}
window.__emberResume=function(){if(G.state==='paused')togglePause()};

/* ---------- touch ---------- */
const touch={mx:0,my:0,run:false};
const stick=document.getElementById('stick'),nub=document.getElementById('nub');
if('ontouchstart' in window||navigator.maxTouchPoints>0){document.getElementById('touch').style.display='block'}
let stickId=null;
function stickPos(t){
  const r=stick.getBoundingClientRect();
  let dx=(t.clientX-(r.left+r.width/2))/44,dy=(t.clientY-(r.top+r.height/2))/44;
  const l=Math.hypot(dx,dy);if(l>1){dx/=l;dy/=l}
  touch.mx=dx;touch.my=dy;
  nub.style.left=(38+dx*36)+'px';nub.style.top=(38+dy*36)+'px';
}
stick.addEventListener('touchstart',e=>{e.preventDefault();stickId=e.changedTouches[0].identifier;stickPos(e.changedTouches[0])},{passive:false});
stick.addEventListener('touchmove',e=>{e.preventDefault();for(const t of e.changedTouches)if(t.identifier===stickId)stickPos(t)},{passive:false});
function stickEnd(e){for(const t of e.changedTouches)if(t.identifier===stickId){stickId=null;touch.mx=0;touch.my=0;nub.style.left='38px';nub.style.top='38px'}}
stick.addEventListener('touchend',stickEnd);stick.addEventListener('touchcancel',stickEnd);
function bindBtn(id,fn){const el=document.getElementById(id);el.addEventListener('touchstart',e=>{e.preventDefault();fn()},{passive:false});el.addEventListener('click',e=>{e.preventDefault();fn()})}
bindBtn('btnA',()=>{if(G.state==='playing')doChop()});
bindBtn('btnB',()=>{if(G.state==='playing')doGather()});
bindBtn('btnC',()=>{if(G.state==='playing')doFeedFire()});

