/* ---------- wolves & alpha ---------- */
function spawnWolf(){
  const p=G.player,a=R(0,6.28),d=R(520,680);
  G.wolves.push({x:clamp(p.x+Math.cos(a)*d,40,WORLD.w-40),y:clamp(p.y+Math.sin(a)*d,40,WORLD.h-40),
    hp:3+Math.floor(G.day/2),sp:R(62,78)+G.day*3,state:'stalk',t:R(2,5),lunge:0,flash:0,dead:false,ph:R(0,6.28),leg:0});
}
function spawnAlpha(){
  const p=G.player,a=R(0,6.28),d=640;
  G.alpha={x:clamp(p.x+Math.cos(a)*d,60,WORLD.w-60),y:clamp(p.y+Math.sin(a)*d,60,WORLD.h-60),
    hp:8+Math.floor(G.day/2),sp:86+G.day*3,state:'stalk',t:3,lunge:0,flash:0,ph:R(0,6.28),leg:0};
  showMsg('⚠ The Alpha Wolf has come — drive it off or run!',4);
  showLog('👑 The Alpha Wolf has come','#ff8a6a');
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
  w.x=clamp(w.x,30,WORLD.w-30);w.y=clamp(w.y,30,WORLD.h-30);
}
function updateWolves(dt){
  for(const w of G.wolves){if(w.flash>0)w.flash-=dt;wolfHit(w,dt)}
  if(G.alpha){if(G.alpha.flash>0)G.alpha.flash-=dt;wolfHit(G.alpha,dt)}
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

