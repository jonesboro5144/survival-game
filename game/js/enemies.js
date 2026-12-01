/* ---------- wolves & alpha ---------- */
function spawnWolf(){
  const p=G.player,a=R(0,6.28),d=R(520,680);
  G.wolves.push({x:clamp(p.x+Math.cos(a)*d,40,WORLD.w-40),y:clamp(p.y+Math.sin(a)*d,40,WORLD.h-40),
    hp:3+Math.floor(G.day/2),sp:R(62,78)+G.day*3,state:'stalk',t:R(2,5),lunge:0,flash:0,dead:false,ph:R(0,6.28),leg:0});
}
function spawnAlpha(){
  const p=G.player,a=R(0,6.28),d=640;
  G.alpha={x:clamp(p.x+Math.cos(a)*d,60,WORLD.w-60),y:clamp(p.y+Math.sin(a)*d,60,WORLD.h-60),
    hp:8+Math.floor(G.day/2),sp:86+G.day*3,state:'stalk',t:3,lunge:0,flash:0,ph:R(0,6.28),leg:0,alpha:true};
  G.today.alpha=true;
  showMsg('⚠ The Alpha Wolf has come — drive it off or run!',4);
  showLog('👑 The Alpha Wolf has come','#ff8a6a');
}
/* ---------- v3 foes: spiders climb walls, skeletons chew them, the Queen rules the night ---------- */
function spawnSpider(){
  const p=G.player,a=R(0,6.28),d=R(520,680);
  G.spiders.push({x:clamp(p.x+Math.cos(a)*d,40,WORLD.w-40),y:clamp(p.y+Math.sin(a)*d,40,WORLD.h-40),
    hp:2,sp:R(95,115)+G.day*3,state:'stalk',t:R(2,5),lunge:0,flash:0,dead:false,ph:R(0,6.28),leg:0});
}
function spawnSkeleton(){
  const p=G.player,a=R(0,6.28),d=R(540,680);
  G.skeletons.push({x:clamp(p.x+Math.cos(a)*d,40,WORLD.w-40),y:clamp(p.y+Math.sin(a)*d,40,WORLD.h-40),
    hp:6+Math.floor(G.day/2),sp:R(40,52)+G.day*2,state:'stalk',t:R(2,5),lunge:0,flash:0,dead:false,ph:R(0,6.28),leg:0});
}
function spawnQueen(){
  const p=G.player,a=R(0,6.28),d=620;
  // v5: the Queen is a real boss — 228 HP on Night 3, so her HP bar (138/228 and
  // the like) means something and the Obsidian Blade's ATK 22 earns its keep
  const qhp=120+G.day*36;
  G.queen={x:clamp(p.x+Math.cos(a)*d,60,WORLD.w-60),y:clamp(p.y+Math.sin(a)*d,60,WORLD.h-60),
    hp:qhp,max:qhp,sp:64+G.day*2,state:'stalk',t:3,lunge:0,flash:0,ph:R(0,6.28),leg:0};
  G.today.queen=true;
  showMsg('🕷 The Spider Queen has come — she climbs your walls!',4);
  showLog('🕷 The Spider Queen has come','#c9a0e8');
}
/* generic foe movement: stalk → chase → lunge; climbers ignore walls, others chew them */
function foeHit(e,dt,o){
  const p=G.player,f=G.fire;
  const d=dist(e.x,e.y,p.x,p.y),df=dist(e.x,e.y,f.x,f.y);
  const fireR=90+f.fuel*1.6;
  if(e.state==='stalk'){
    e.t-=dt;
    const a=Math.atan2(p.y-e.y,p.x-e.x)+Math.sin(performance.now()/700+e.ph)*.5;
    e.x+=Math.cos(a)*e.sp*.45*dt;e.y+=Math.sin(a)*e.sp*.45*dt;
    if(e.t<=0||d<260)e.state='chase';
  } else if(e.state==='chase'){
    const a=Math.atan2(p.y-e.y,p.x-e.x);
    let sp=e.sp;
    if(df<fireR&&f.fuel>15)sp*=.55;
    e.x+=Math.cos(a)*sp*dt;e.y+=Math.sin(a)*sp*dt;
    e.leg+=dt*10;
    if(d<80){e.state='lunge';e.lunge=.32}
    if(d>520)e.state='stalk',e.t=R(2,4);
  } else if(e.state==='lunge'){
    e.lunge-=dt;
    const a=Math.atan2(p.y-e.y,p.x-e.x);
    e.x+=Math.cos(a)*(o.lunge||260)*dt;e.y+=Math.sin(a)*(o.lunge||260)*dt;
    e.leg+=dt*16;
    if(e.lunge<=0){
      if(d<74){p.hp-=o.dmg;G.shake=9;G.flash=.5;dmgEl.style.opacity=.9;setTimeout(()=>dmgEl.style.opacity=0,180);burst(p.x,p.y,14,'#c0392b',150);addFloat(p.x,p.y-30,'-'+o.dmg,'#ff4d3d');showMsg(o.hitMsg,2)}
      e.state='chase';
    }
  }
  if(!o.climb){
    const ww=wallHit(e.x,e.y,14);
    if(ww){
      e.x+=ww.x;e.y+=ww.y;
      if(e.state==='chase'){
        e.atkT=(e.atkT||0)-dt;
        if(e.atkT<=0){
          e.atkT=o.chew||1.1;ww.w.hp--;burst(ww.w.x,ww.w.y,6,'#a08050',80);
          if(ww.w.hp<=0){G.walls.splice(G.walls.indexOf(ww.w),1);addFloat(ww.w.x,ww.w.y-20,'A wall broke!','#e86a2a');showMsg('A wall broke — the pack is through!',2.5);showLog('💥 A wall broke!','#ff8a6a')}
        }
      }
    }
  }
  // spike traps: step on one, take damage, the trap dulls
  const tr=trapHit(e.x,e.y,14);
  if(tr){tr.hp--;e.hp-=6;e.flash=.2;burst(e.x,e.y,10,'#c8ccd2',130);addFloat(e.x,e.y-24,'Trap! -6','#ffd98a');
    if(tr.hp<=0){G.traps.splice(G.traps.indexOf(tr),1);addFloat(tr.x,tr.y-18,'Trap spent','#c9bd9c')}
    if(e.hp<=0)e.dead=true}
  e.x=clamp(e.x,30,WORLD.w-30);e.y=clamp(e.y,30,WORLD.h-30);
}
function updateFoes(dt){
  updateWolves(dt);
  for(const s of G.spiders){if(s.flash>0)s.flash-=dt;foeHit(s,dt,{dmg:8+Math.floor(G.day/2),lunge:340,climb:true,hitMsg:'A spider bit you!'})}
  for(const s of G.spiders.filter(s=>s.dead)){G.score+=15;G.stats.spider++;G.today.foes++;addFloat(s.x,s.y-20,'Spider squashed! +15');showLog('🕷 Spider squashed! +15','#a8c98a')}
  G.spiders=G.spiders.filter(s=>!s.dead);
  for(const s of G.skeletons){if(s.flash>0)s.flash-=dt;foeHit(s,dt,{dmg:10+Math.floor(G.day/2),lunge:200,chew:1.6,hitMsg:'A skeleton clubbed you!'})}
  for(const s of G.skeletons.filter(s=>s.dead)){G.score+=20;G.stats.skeleton++;G.today.foes++;addFloat(s.x,s.y-20,'Skeleton shattered! +20');showLog('💀 Skeleton shattered! +20','#a8c98a')}
  G.skeletons=G.skeletons.filter(s=>!s.dead);
  if(G.queen){if(G.queen.flash>0)G.queen.flash-=dt;foeHit(G.queen,dt,{dmg:16+Math.floor(G.day/2),lunge:240,chew:1.4,hitMsg:'The Queen mauled you!'});
    if(G.queen.hp<=0){G.score+=100;G.stats.queen++;G.today.foes++;G.today.queen=true;addFloat(G.queen.x,G.queen.y-30,'THE SPIDER QUEEN FALLS! +100','#ffb347');showMsg('The Spider Queen falls — the night is yours!',3);showLog('🕷 The Spider Queen falls! +100','#ffd98a');G.queen=null}}
}
function wolfHit(w,dt){
  const p=G.player,f=G.fire;
  const d=dist(w.x,w.y,p.x,p.y),df=dist(w.x,w.y,f.x,f.y);
  const fireR=90+f.fuel*1.6;
  const dmg=w.alpha?20+Math.floor(G.day/2):12+Math.floor(G.day/2);
  if(w.state==='stalk'){
    w.t-=dt;
    const a=Math.atan2(p.y-w.y,p.x-w.x)+Math.sin(performance.now()/700+w.ph)*.5;
    w.x+=Math.cos(a)*w.sp*.45*dt;w.y+=Math.sin(a)*w.sp*.45*dt;
    if(w.t<=0||d<260)w.state='chase';
  } else if(w.state==='chase'){
    const a=Math.atan2(p.y-w.y,p.x-w.x);
    let sp=w.sp;
    if(df<fireR&&f.fuel>15)sp*=.55;
    w.x+=Math.cos(a)*sp*dt;w.y+=Math.sin(a)*sp*dt;
    w.leg+=dt*10;
    if(d<80){w.state='lunge';w.lunge=.32}
    if(d>520)w.state='stalk',w.t=R(2,4);
  } else if(w.state==='lunge'){
    w.lunge-=dt;
    const a=Math.atan2(p.y-w.y,p.x-w.x);
    w.x+=Math.cos(a)*260*dt;w.y+=Math.sin(a)*260*dt;
    w.leg+=dt*16;
    if(w.lunge<=0){
      if(d<74){p.hp-=dmg;G.shake=9;G.flash=.5;dmgEl.style.opacity=.9;setTimeout(()=>dmgEl.style.opacity=0,180);burst(p.x,p.y,14,'#c0392b',150);addFloat(p.x,p.y-30,'-'+dmg,'#ff4d3d');showMsg(w.alpha?'The Alpha mauled you!':'A wolf bit you!',2)}
      w.state='chase';
    }
  }
  // walls block wolves; a chasing wolf chews through a wall in its way
  const ww=wallHit(w.x,w.y,14);
  if(ww){
    w.x+=ww.x;w.y+=ww.y;
    if(w.state==='chase'){
      w.atkT=(w.atkT||0)-dt;
      if(w.atkT<=0){
        w.atkT=1.1;ww.w.hp--;burst(ww.w.x,ww.w.y,6,'#a08050',80);
        if(ww.w.hp<=0){G.walls.splice(G.walls.indexOf(ww.w),1);addFloat(ww.w.x,ww.w.y-20,'A wall broke!','#e86a2a');showMsg('A wall broke — the pack is through!',2.5);showLog('💥 A wall broke!','#ff8a6a')}
      }
    }
  }
  // spike traps hurt wolves too
  const tr=trapHit(w.x,w.y,14);
  if(tr){tr.hp--;w.hp-=6;w.flash=.2;burst(w.x,w.y,10,'#c8ccd2',130);addFloat(w.x,w.y-24,'Trap! -6','#ffd98a');
    if(tr.hp<=0){G.traps.splice(G.traps.indexOf(tr),1);addFloat(tr.x,tr.y-18,'Trap spent','#c9bd9c')}
    if(w.hp<=0){
      if(w.alpha){G.score+=60;G.stats.alpha++;G.today.foes++;G.today.alpha=true;addFloat(w.x,w.y-30,'THE ALPHA RETREATS! +60','#ffb347');showMsg('The Alpha retreats — the pack follows!',3);showLog('👑 The Alpha retreats! +60','#ffd98a');G.alpha=null;G.wolves=[]}
      else{w.dead=true;G.score+=25;G.stats.wolf++;G.today.foes++;addFloat(w.x,w.y-20,'Wolf trapped! +25');showLog('🪤 Wolf trapped! +25','#a8c98a')}}}
  w.x=clamp(w.x,30,WORLD.w-30);w.y=clamp(w.y,30,WORLD.h-30);
}
function updateWolves(dt){
  for(const w of G.wolves){if(w.flash>0)w.flash-=dt;wolfHit(w,dt)}
  if(G.alpha){if(G.alpha.flash>0)G.alpha.flash-=dt;wolfHit(G.alpha,dt)}
  G.wolves=G.wolves.filter(w=>!w.dead);
}
function updateDeer(dt){
  const p=G.player;
  for(const d of deer){
    d.t-=dt;
    const dp=dist(d.x,d.y,p.x,p.y);
    if(dp<150&&d.state!=='flee'){d.state='flee';d.t=1.6}
    if(d.state==='flee'){
      const a=Math.atan2(d.y-p.y,d.x-p.x);
      d.x+=Math.cos(a)*d.sp*2.6*dt;d.y+=Math.sin(a)*d.sp*2.6*dt;d.a=a;d.leg+=dt*14;
      if(d.t<=0)d.state='graze',d.t=R(3,7);
    } else if(d.state==='graze'){
      if(d.t<=0){d.state='wander';d.a=R(0,6.28);d.t=R(2,4)}
    } else {
      d.x+=Math.cos(d.a)*d.sp*.6*dt;d.y+=Math.sin(d.a)*d.sp*.6*dt;d.leg+=dt*6;
      if(d.t<=0){d.state='graze';d.t=R(2,5)}
    }
    d.x=clamp(d.x,40,WORLD.w-40);d.y=clamp(d.y,40,WORLD.h-40);
  }
}

