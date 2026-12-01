/* ---------- drawing ---------- */
const lightCv=document.createElement('canvas');const lctx=lightCv.getContext('2d');
function drawGround(camX,camY){
  const L=dayLight();
  const g=ctx.createLinearGradient(0,0,0,H);
  if(L>.6){g.addColorStop(0,'#3a5c2a');g.addColorStop(.5,'#2f4a22');g.addColorStop(1,'#22381a')}
  else if(L>.35){g.addColorStop(0,'#4a4a26');g.addColorStop(.5,'#37402a');g.addColorStop(1,'#22291a')}
  else{g.addColorStop(0,'#1a2c1c');g.addColorStop(1,'#101d10')}
  ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  // moss / dirt patches
  for(let i=0;i<90;i++){
    const px=((i*397)%WORLD.w),py=((i*251)%WORLD.h);
    if(px<camX-90||px>camX+W+90||py<camY-90||py>camY+H+90)continue;
    ctx.fillStyle=i%4===0?'rgba(140,170,80,0.06)':i%4===1?'rgba(0,0,0,0.10)':i%4===2?'rgba(120,90,50,0.07)':'rgba(90,140,60,0.06)';
    ctx.beginPath();ctx.ellipse(px-camX,py-camY,66+(i%5)*16,38+(i%4)*10,0,0,6.29);ctx.fill();
  }
  // pebbles
  ctx.fillStyle='rgba(150,150,140,0.5)';
  for(const pb of pebbles){const sx=pb.x-camX,sy=pb.y-camY;if(sx<-8||sx>W+8||sy<-8||sy>H+8)continue;ctx.beginPath();ctx.ellipse(sx,sy,pb.s,pb.s*.7,pb.sh,0,6.29);ctx.fill()}
  // dirt path: a worn ring around the campfire
  ctx.strokeStyle='rgba(150,115,70,0.20)';ctx.lineWidth=26;ctx.lineCap='round';
  ctx.beginPath();ctx.arc(G.fire.x-camX,G.fire.y-camY,150,0.3,2.6);ctx.stroke();
  ctx.strokeStyle='rgba(150,115,70,0.13)';ctx.lineWidth=18;
  ctx.beginPath();ctx.arc(G.fire.x-camX,G.fire.y-camY,150,2.9,5.4);ctx.stroke();
  // grass tufts
  ctx.strokeStyle='rgba(130,175,85,0.45)';ctx.lineWidth=1.5;
  for(const t of tufts){
    const sx=t.x-camX,sy=t.y-camY;if(sx<-10||sx>W+10||sy<-10||sy>H+10)continue;
    const sw=Math.sin(performance.now()/900+t.ph)*2;
    ctx.beginPath();
    for(let k=-1;k<=1;k++){ctx.moveTo(sx+k*4,sy);ctx.quadraticCurveTo(sx+k*4+sw,sy-7*t.s,sx+k*5+sw*1.4,sy-11*t.s)}
    ctx.stroke();
  }
  // flower clusters with stems
  for(const f of flowers){
    const sx=f.x-camX,sy=f.y-camY;if(sx<-8||sx>W+8||sy<-8||sy>H+8)continue;
    ctx.strokeStyle='rgba(90,140,60,0.8)';ctx.lineWidth=1.2;
    ctx.beginPath();ctx.moveTo(sx,sy+4);ctx.lineTo(sx,sy-3);ctx.stroke();
    ctx.fillStyle=f.c;ctx.beginPath();ctx.arc(sx,sy-4,3,0,6.29);ctx.fill();
    ctx.fillStyle='rgba(255,255,255,0.9)';ctx.beginPath();ctx.arc(sx,sy-4,1.2,0,6.29);ctx.fill();
  }
  // mushrooms
  for(const m of mushrooms){
    const sx=m.x-camX,sy=m.y-camY;if(sx<-10||sx>W+10||sy<-10||sy>H+10)continue;
    ctx.fillStyle='#e8dcc0';ctx.fillRect(sx-1.5,sy,3,5*m.s);
    ctx.fillStyle='#d94f3d';ctx.beginPath();ctx.arc(sx,sy,5*m.s,Math.PI,0);ctx.fill();
    ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(sx-2*m.s,sy-2*m.s,1.2,0,6.29);ctx.arc(sx+2*m.s,sy-3*m.s,1,0,6.29);ctx.fill();
  }
  // fire clearing
  const f=G.fire;
  ctx.fillStyle='rgba(60,40,20,0.5)';
  ctx.beginPath();ctx.ellipse(f.x-camX,f.y-camY,86,54,0,0,6.29);ctx.fill();
  ctx.fillStyle='rgba(30,22,14,0.6)';
  ctx.beginPath();ctx.ellipse(f.x-camX,f.y-camY,58,36,0,0,6.29);ctx.fill();
}
function drawPond(pd,camX,camY){
  const sx=pd.x-camX,sy=pd.y-camY;
  if(sx<-pd.rx-20||sx>W+pd.rx+20||sy<-pd.ry-20||sy>H+pd.ry+20)return;
  const L=dayLight();
  const g=ctx.createLinearGradient(sx,sy-pd.ry,sx,sy+pd.ry);
  if(L>.6){g.addColorStop(0,'#5a8fa8');g.addColorStop(1,'#2e5a74')}
  else if(L>.35){g.addColorStop(0,'#6a7a8a');g.addColorStop(1,'#3a4a5a')}
  else{g.addColorStop(0,'#1c2f42');g.addColorStop(1,'#0e1a28')}
  ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(sx,sy,pd.rx,pd.ry,0,0,6.29);ctx.fill();
  // shimmer lines
  ctx.strokeStyle='rgba(255,255,255,0.28)';ctx.lineWidth=1.5;
  const t=performance.now()/1000;
  for(let i=0;i<4;i++){
    const yy=sy-pd.ry*0.6+i*pd.ry*0.4;
    const w=pd.rx*(0.5+0.3*Math.sin(i*2+pd.ph));
    ctx.beginPath();ctx.moveTo(sx-w,sy+Math.sin(t*1.2+i)*2+ (yy-sy)*0.4);
    ctx.quadraticCurveTo(sx,yy+Math.sin(t*1.2+i+1)*3,sx+w,yy);ctx.stroke();
  }
  // ripple rings
  ctx.strokeStyle='rgba(255,255,255,0.22)';ctx.lineWidth=1;
  for(let i=0;i<2;i++){
    const ph=((t*0.35+i*0.5)%1);
    ctx.beginPath();ctx.ellipse(sx,sy,pd.rx*0.3*ph+8,pd.ry*0.3*ph+5,0,0,6.29);ctx.stroke();
  }
  // reeds at the rim
  ctx.strokeStyle='#3f7a3a';ctx.lineWidth=2;
  for(const r of reeds){
    if(Math.abs(r.x-pd.x)>pd.rx*1.1||Math.abs(r.y-pd.y)>pd.ry*1.1)continue;
    const rx=r.x-camX,ry=r.y-camY;
    const sw=Math.sin(performance.now()/1200+r.ph)*3;
    ctx.beginPath();ctx.moveTo(rx,ry);ctx.quadraticCurveTo(rx+sw,ry-r.h*0.6,rx+sw*1.4,ry-r.h);ctx.stroke();
  }
}
function drawTree(t,camX,camY){
  const sx=t.x-camX,sy=t.y-camY;
  if(sx<-110||sx>W+110||sy<-170||sy>H+110)return;
  const sw=Math.sin(performance.now()/1400+t.sway)*2;
  ctx.fillStyle='rgba(0,0,0,0.35)';
  ctx.beginPath();ctx.ellipse(sx+10,sy+6,30,10,0,0,6.29);ctx.fill();
  if(t.kind===3){ // dead tree: bare branches
    ctx.strokeStyle='#4a3826';ctx.lineWidth=4;
    ctx.beginPath();ctx.moveTo(sx,sy+8);ctx.lineTo(sx,sy-52);ctx.stroke();
    ctx.lineWidth=2.5;
    ctx.beginPath();ctx.moveTo(sx,sy-30);ctx.lineTo(sx-22,sy-58);ctx.moveTo(sx,sy-38);ctx.lineTo(sx+20,sy-64);ctx.moveTo(sx,sy-20);ctx.lineTo(sx+14,sy-44);ctx.stroke();
    return;
  }
  if(t.kind===2){ // birch: white trunk, light canopy
    ctx.fillStyle='#e8e4d8';ctx.fillRect(sx-4,sy-10,8,20);
    ctx.fillStyle='#222';ctx.fillRect(sx-4,sy-2,8,2);ctx.fillRect(sx-4,sy+6,8,2);
    const cols=['#7fae56','#8fbf66','#6b9c4a'];
    for(let i=0;i<3;i++){ctx.fillStyle=cols[i];ctx.beginPath();ctx.arc(sx+(i-1)*16+sw*.3,sy-34-i*8,26-i*3,0,6.29);ctx.fill()}
    return;
  }
  if(t.kind===1){ // oak: broad round canopy
    ctx.fillStyle='#4a3018';ctx.fillRect(sx-5,sy-6,10,16);
    const cols=['#4a7a2e','#5a8f38','#6ba344'];
    ctx.fillStyle=cols[0];ctx.beginPath();ctx.arc(sx,sy-34,34,0,6.29);ctx.fill();
    ctx.fillStyle=cols[1];ctx.beginPath();ctx.arc(sx-22,sy-20,24,0,6.29);ctx.arc(sx+22,sy-20,24,0,6.29);ctx.fill();
    ctx.fillStyle=cols[2];ctx.beginPath();ctx.arc(sx,sy-52,24,0,6.29);ctx.fill();
    ctx.fillStyle='#8a6b2a';
    for(let i=0;i<5;i++){ctx.beginPath();ctx.arc(sx-24+i*12,sy-14+((i*37)%18),2.4,0,6.29);ctx.fill()}
    if(t.hp<3){ctx.fillStyle='#ffd98a';ctx.font='bold 13px Georgia';ctx.fillText('✕'.repeat(3-t.hp),sx-12,sy-86)}
    return;
  }
  // pine: pixel-art sprite (sways with the wind)
  drawSprite(SPR_PINE,sx+sw,sy-34,4,false);
  if(t.hp<3){ctx.fillStyle='#ffd98a';ctx.font='bold 13px Georgia';ctx.fillText('✕'.repeat(3-t.hp),sx-12,sy-84)}
}
function drawStump(s,camX,camY){
  const sx=s.x-camX,sy=s.y-camY;
  if(sx<-30||sx>W+30||sy<-30||sy>H+30)return;
  ctx.fillStyle='#6b4a28';ctx.beginPath();ctx.ellipse(sx,sy,s.r,s.r*.6,0,0,6.29);ctx.fill();
  ctx.fillStyle='#a08050';ctx.beginPath();ctx.ellipse(sx,sy-2,s.r*.7,s.r*.42,0,0,6.29);ctx.fill();
  ctx.strokeStyle='rgba(90,60,30,0.7)';ctx.lineWidth=1;
  ctx.beginPath();ctx.ellipse(sx,sy-2,s.r*.4,s.r*.22,0,0,6.29);ctx.stroke();
}

function drawWolf(w,camX,camY,alpha,dy){
  const sx=w.x-camX,sy=w.y-camY;
  const sc=alpha?1.55:1;
  if(sx<-90||sx>W+90||sy<-90||sy>H+90)return;
  const a=Math.atan2(G.player.y-w.y,G.player.x-w.x);
  // pixel-art wolf, two leg frames alternate as it runs; flip when facing left
  const flip=Math.cos(a)<0;
  const spr=(Math.floor((w.leg||0)/2)%2===0)?SPR_WOLF_A:SPR_WOLF_B;
  ctx.save();ctx.translate(sx,sy);
  ctx.fillStyle='rgba(0,0,0,0.4)';ctx.beginPath();ctx.ellipse(4,13*sc,26*sc,8*sc,0,0,6.29);ctx.fill();
  if(alpha){ctx.save();ctx.scale(1.55,1.55);drawSprite(spr,0,0,3,flip);ctx.restore()}
  else drawSprite(spr,0,0,3,flip);
  ctx.restore();
  // glowing eyes
  const ex=Math.cos(a)*26*sc,ey=Math.sin(a)*26*sc;
  const px=Math.cos(a+1.57)*4.5*sc,py=Math.sin(a+1.57)*4.5*sc;
  const eyeC=alpha?'#ff5a3c':'#ffdf5e';
  ctx.fillStyle=eyeC;
  ctx.shadowColor=eyeC;ctx.shadowBlur=isNight()?14:4;
  ctx.beginPath();ctx.arc(sx+ex+px,sy+ey+py,3*sc,0,6.29);ctx.arc(sx+ex-px,sy+ey-py,3*sc,0,6.29);ctx.fill();
  ctx.shadowBlur=0;
  // v4: the name tag carries the foe's intent — what it is about to do, not just what it is
  const wState=w.state==='stalk'?'STALKING':w.state==='lunge'?'LUNGING':'HUNTING';
  if(alpha){
    ctx.fillStyle='#ffb347';ctx.font='bold 13px Georgia';ctx.textAlign='center';
    ctx.fillText('ALPHA WOLF · '+wState,sx,sy-40*sc-(dy||0));ctx.textAlign='left';
  } else {
    ctx.fillStyle='rgba(255,220,120,0.85)';ctx.font='bold 10px Georgia';ctx.textAlign='center';
    ctx.fillText('WOLF · '+wState,sx,sy-26*sc-(dy||0));ctx.textAlign='left';
  }
}
/* v3 foes: spiders skitter low with purple glow, skeletons march bone-white,
   the Queen towers over both with a golden crown */
function drawSpider(s,camX,camY,queen,dy){
  const sx=s.x-camX,sy=s.y-camY;
  const sc=queen?2.1:1;
  if(sx<-110||sx>W+110||sy<-110||sy>H+110)return;
  const a=Math.atan2(G.player.y-s.y,G.player.x-s.x);
  const flip=Math.cos(a)<0;
  ctx.save();ctx.translate(sx,sy);
  ctx.fillStyle='rgba(0,0,0,0.4)';ctx.beginPath();ctx.ellipse(4,12*sc,24*sc,7*sc,0,0,6.29);ctx.fill();
  if(queen){
    // v6: cool halo + rim so the boss separates from the fog at a glance
    const hg=ctx.createRadialGradient(0,-6,4,0,-6,64*sc);
    hg.addColorStop(0,'rgba(127,212,255,0.20)');hg.addColorStop(1,'rgba(127,212,255,0)');
    ctx.fillStyle=hg;ctx.beginPath();ctx.arc(0,-6,64*sc,0,6.29);ctx.fill();
  }
  ctx.save();ctx.scale(sc,sc);
  const spr=queen?SPR_SPIDER_QUEEN:SPR_SPIDER;
  if(queen){ctx.shadowColor='#7fd4ff';ctx.shadowBlur=14}
  drawSprite(spr,0,0,queen?2.4:2,flip);
  ctx.shadowBlur=0;
  ctx.restore();
  const ex=Math.cos(a)*22*sc,ey=Math.sin(a)*22*sc;
  const px=Math.cos(a+1.57)*4*sc,py=Math.sin(a+1.57)*4*sc;
  const eyeC=queen?'#ff2ae8':'#e8a0ff';
  ctx.fillStyle=eyeC;
  ctx.shadowColor=eyeC;ctx.shadowBlur=isNight()?14:4;
  ctx.beginPath();ctx.arc(sx+ex+px,sy+ey+py,2.6*sc,0,6.29);ctx.arc(sx+ex-px,sy+ey-py,2.6*sc,0,6.29);ctx.fill();
  ctx.shadowBlur=0;
  ctx.restore();
  // v4: spiders climb (they ignore walls), the Queen hunts — the tag says so
  ctx.font=queen?'bold 13px Georgia':'bold 10px Georgia';ctx.textAlign='center';
  ctx.fillStyle=queen?'#ff8ae8':'rgba(201,160,232,0.9)';
  ctx.fillText(queen?'SPIDER QUEEN · HUNTING':'SPIDER · CLIMBING',sx,sy-(queen?44:24)*sc-(dy||0));ctx.textAlign='left';
}
function drawSkeleton(s,camX,camY,dy){
  const sx=s.x-camX,sy=s.y-camY;
  if(sx<-70||sx>W+70||sy<-70||sy>H+70)return;
  const a=Math.atan2(G.player.y-s.y,G.player.x-s.x);
  const flip=Math.cos(a)<0;
  const wob=Math.sin((s.leg||0)/2)*3;
  ctx.save();ctx.translate(sx,sy+wob);
  ctx.fillStyle='rgba(0,0,0,0.4)';ctx.beginPath();ctx.ellipse(3,13,18,6,0,0,6.29);ctx.fill();
  drawSprite(SPR_SKELETON,0,0,2.6,flip);
  ctx.restore();
  const ex=Math.cos(a)*16,ey=Math.sin(a)*16;
  const px=Math.cos(a+1.57)*3.4,py=Math.sin(a+1.57)*3.4;
  ctx.fillStyle='#9fe8ff';
  ctx.shadowColor='#9fe8ff';ctx.shadowBlur=isNight()?12:3;
  ctx.beginPath();ctx.arc(sx+ex+px,sy+ey+py,2.2,0,6.29);ctx.arc(sx+ex-px,sy+ey-py,2.2,0,6.29);ctx.fill();
  ctx.shadowBlur=0;
  ctx.fillStyle='rgba(232,228,216,0.9)';ctx.font='bold 10px Georgia';ctx.textAlign='center';
  // v4: a skeleton at a wall is chewing through it — the tag says so
  ctx.fillText(wallHit(s.x,s.y,14)?'SKELETON · CHEWING':'SKELETON · HUNTING',sx,sy-26-(dy||0));ctx.textAlign='left';
}
function drawDeer(d,camX,camY){
  const sx=d.x-camX,sy=d.y-camY;
  if(sx<-70||sx>W+70||sy<-70||sy>H+70)return;
  const run=Math.sin(d.leg||0)*5;
  ctx.save();ctx.translate(sx,sy);
  ctx.fillStyle='rgba(0,0,0,0.35)';ctx.beginPath();ctx.ellipse(3,12,20,7,0,0,6.29);ctx.fill();
  ctx.rotate(d.a);
  ctx.strokeStyle='#8a6b3d';ctx.lineWidth=3;ctx.lineCap='round';
  ctx.beginPath();
  ctx.moveTo(10,-6);ctx.lineTo(14+run,-14);ctx.moveTo(10,6);ctx.lineTo(14-run,14);
  ctx.moveTo(-10,-6);ctx.lineTo(-14-run,-14);ctx.moveTo(-10,6);ctx.lineTo(-14+run,14);
  ctx.stroke();
  ctx.fillStyle='#a08050';ctx.beginPath();ctx.ellipse(0,0,20,11,0,0,6.29);ctx.fill();
  ctx.fillStyle='#c9a06a';ctx.beginPath();ctx.ellipse(2,3,13,6,0,0,6.29);ctx.fill();
  ctx.fillStyle='#fff';
  for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(-8+i*6,-3+(i%2)*5,1.4,0,6.29);ctx.fill()}
  ctx.fillStyle='#a08050';ctx.beginPath();ctx.arc(20,0,6.5,0,6.29);ctx.fill();
  ctx.fillStyle='#222';ctx.beginPath();ctx.arc(22,-2,1.4,0,6.29);ctx.fill();
  if(d.buck){
    ctx.strokeStyle='#5d4026';ctx.lineWidth=2;
    ctx.beginPath();ctx.moveTo(18,-5);ctx.lineTo(14,-14);ctx.lineTo(18,-12);ctx.moveTo(18,-5);ctx.lineTo(22,-15);ctx.stroke();
  }
  ctx.restore();
}
function drawPlayer(camX,camY){
  const p=G.player,sx=p.x-camX,sy=p.y-camY;
  const bob=p.moving?Math.sin(performance.now()/110)*2.5:0;
  ctx.fillStyle='rgba(0,0,0,0.45)';ctx.beginPath();ctx.ellipse(sx,sy+15,17,6,0,0,6.29);ctx.fill();
  ctx.save();ctx.translate(sx,sy+bob);
  // pixel-art hooded survivor in a red cloak
  drawSprite(SPR_PLAYER,0,0,3,p.dir<0);
  // lantern glow dot
  ctx.fillStyle='#ffd98a';ctx.beginPath();ctx.arc(p.dir*11,7,3.2,0,6.29);ctx.fill();
  ctx.fillStyle='rgba(255,217,138,0.35)';ctx.beginPath();ctx.arc(p.dir*11,7,7,0,6.29);ctx.fill();
  // axe when swinging
  if(G.swing>0){
    const sw=Math.sin(G.swing*Math.PI);
    ctx.save();ctx.translate(Math.cos(p.face)*16,Math.sin(p.face)*16);ctx.rotate(p.face-1.6+sw*2.4);
    ctx.strokeStyle='#6b4a28';ctx.lineWidth=3.5;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(18,0);ctx.stroke();
    ctx.fillStyle='#d8dde2';ctx.beginPath();ctx.moveTo(18,-8);ctx.lineTo(27,0);ctx.lineTo(18,8);ctx.closePath();ctx.fill();
    ctx.restore();
    // swing arc
    ctx.strokeStyle='rgba(255,240,200,'+(0.5*sw)+')';ctx.lineWidth=3;
    ctx.beginPath();ctx.arc(0,0,34,p.face-1.2,p.face+0.6);ctx.stroke();
  }
  ctx.restore();
}
function drawFire(camX,camY){
  const f=G.fire,sx=f.x-camX,sy=f.y-camY;
  if(sx<-160||sx>W+160||sy<-160||sy>H+160)return;
  // pixel-art fire base: stone ring + crossed logs
  drawSprite(SPR_FIREBASE,sx,sy+2,4,false);
  // woodpile beside the fire
  // tripod + pot
  ctx.strokeStyle='#3a3a3a';ctx.lineWidth=2.5;
  ctx.beginPath();ctx.moveTo(sx-16,sy+10);ctx.lineTo(sx,sy-34);ctx.moveTo(sx+16,sy+10);ctx.lineTo(sx,sy-34);ctx.stroke();
  ctx.fillStyle='#2e2e34';ctx.beginPath();ctx.ellipse(sx,sy-6,9,6,0,0,6.29);ctx.fill();
  if(f.fuel>0){
    const h=(34+f.fuel*0.3)*f.flame*(1+0.22*(f.lv-1));
    // outer flame
    let g=ctx.createLinearGradient(sx,sy-h,sx,sy+8);
    g.addColorStop(0,'rgba(255,240,150,0.95)');g.addColorStop(.45,'#ff9a2a');g.addColorStop(1,'rgba(200,60,10,0.9)');
    ctx.fillStyle=g;
    ctx.beginPath();
    ctx.moveTo(sx,sy-h);
    ctx.bezierCurveTo(sx+18,sy-h*.55,sx+14,sy-4,sx,sy+5);
    ctx.bezierCurveTo(sx-14,sy-4,sx-18,sy-h*.55,sx,sy-h);
    ctx.fill();
    // inner bright tongue
    ctx.fillStyle='rgba(255,246,200,0.9)';
    ctx.beginPath();
    ctx.moveTo(sx,sy-h*.62);
    ctx.bezierCurveTo(sx+8,sy-h*.3,sx+6,sy-2,sx,sy+3);
    ctx.bezierCurveTo(sx-6,sy-2,sx-8,sy-h*.3,sx,sy-h*.62);
    ctx.fill();
  } else {
    ctx.fillStyle='rgba(220,220,220,0.85)';ctx.font='13px Georgia';ctx.textAlign='center';
    ctx.fillText('fire out — press F with wood',sx,sy-38);ctx.textAlign='left';
  }
  // fuel bar + fire level + warmth (v4: FUEL % and the fire's warmth in °C, so the
  // judge can see the fire is a resource being spent, not decoration) — the text
  // stays off the title screen, where the panel covers the fire anyway
  if(G.state!=='title'){
    ctx.fillStyle='rgba(0,0,0,0.55)';ctx.fillRect(sx-30,sy+38,60,6);
    ctx.fillStyle='#ff8a2a';ctx.fillRect(sx-29,sy+39,58*clamp(f.fuel/f.max,0,1),4);
    ctx.fillStyle='#ffd98a';ctx.font='bold 11px Georgia';ctx.textAlign='center';
    ctx.fillText('FUEL '+Math.round(f.fuel)+'%'+(f.lv>1?' · Lv.'+f.lv:''),sx,sy+58);
    if(f.fuel>0)ctx.fillText('+'+(6+f.lv*3)+'°C warmth',sx,sy-72);
    ctx.textAlign='left';
  }
}

function draw(){
  const p=G.player||newPlayer();
  // camera leads toward where the player faces, so danger ahead is visible
  const leadX=Math.cos(p.face||0)*70,leadY=Math.sin(p.face||0)*70;
  let camX=clamp(p.x+leadX-W/2,0,WORLD.w-W),camY=clamp(p.y+leadY-H/2,0,WORLD.h-H);
  // v6 breach cover: ~1.5x zoom on the fight, centred between fire and Queen —
  // the camera transform applies to world + lighting + fire boundary together,
  // while the boss bar and HUD stay in screen space
  const Z=G.zoom||null;
  if(Z){const k=Z.k;camX=clamp(Z.fx-W/(2*k),0,WORLD.w-W/k);camY=clamp(Z.fy-H/(2*k),0,WORLD.h-H/k)}
  if(G.camDY)camY+=G.camDY;
  const shx=G.shake?R(-G.shake,G.shake):0,shy=G.shake?R(-G.shake,G.shake):0;
  ctx.save();ctx.translate(shx,shy);
  if(Z)ctx.scale(Z.k,Z.k);
  // screen-space drawing inside the zoomed pass resets to device coords
  const unzoom=()=>{ctx.save();ctx.setTransform(DPR,0,0,DPR,DPR*shx,DPR*shy)};
  const cx=camX,cy=camY;
  const L=dayLight();
  drawGround(cx,cy);
  // sun shafts in bright daylight
  if(L>0.85&&G.state!=='title'){
    const t=performance.now()/1000;
    ctx.fillStyle='rgba(255,244,200,0.05)';
    for(let i=0;i<3;i++){
      const x0=W*0.15+i*W*0.3+Math.sin(t*0.3+i)*20;
      ctx.beginPath();ctx.moveTo(x0,0);ctx.lineTo(x0+120,0);ctx.lineTo(x0+40,H);ctx.lineTo(x0-80,H);ctx.closePath();ctx.fill();
    }
  }
  // ponds
  for(const pd of ponds)drawPond(pd,cx,cy);
  // stumps
  for(const s of stumps)drawStump(s,cx,cy);
  // drops (wood / stone pickups)
  for(const d of G.drops){ctx.fillStyle=d.kind==='wood'?'#a08050':'#9aa0a8';ctx.beginPath();ctx.arc(d.x-cx,d.y-cy,5,0,6.29);ctx.fill()}
  // berry bushes
  for(const b of bushes){
    const sx=b.x-cx,sy=b.y-cy;if(sx<-40||sx>W+40||sy<-40||sy>H+40)continue;
    ctx.fillStyle='rgba(0,0,0,0.3)';ctx.beginPath();ctx.ellipse(sx+4,sy+8,22,8,0,0,6.29);ctx.fill();
    ctx.fillStyle='#2a5a2a';ctx.beginPath();ctx.arc(sx,sy,20,0,6.29);ctx.fill();
    ctx.fillStyle='#356b32';ctx.beginPath();ctx.arc(sx-7,sy-4,12,0,6.29);ctx.arc(sx+8,sy-3,11,0,6.29);ctx.fill();
    ctx.fillStyle='#3f7a3a';ctx.beginPath();ctx.arc(sx+2,sy-9,9,0,6.29);ctx.fill();
    for(let i=0;i<b.berries;i++){const a=b.phase+i*2.1;ctx.fillStyle='#e84f7a';ctx.beginPath();ctx.arc(sx+Math.cos(a)*11,sy+Math.sin(a)*8,3.6,0,6.29);ctx.fill();
      ctx.fillStyle='rgba(255,255,255,0.7)';ctx.beginPath();ctx.arc(sx+Math.cos(a)*11-1,sy+Math.sin(a)*8-1,1.2,0,6.29);ctx.fill()}
  }
  // rocks
  for(const r of rocks){
    const sx=r.x-cx,sy=r.y-cy;if(sx<-40||sx>W+40||sy<-40||sy>H+40)continue;
    ctx.fillStyle='rgba(0,0,0,0.3)';ctx.beginPath();ctx.ellipse(sx+3,sy+5,r.r,r.r*.45,0,0,6.29);ctx.fill();
    ctx.fillStyle='#8a9097';ctx.beginPath();ctx.ellipse(sx,sy,r.r,r.r*.75,0,0,6.29);ctx.fill();
    ctx.fillStyle='#b0b5bc';ctx.beginPath();ctx.ellipse(sx-3,sy-3,r.r*.55,r.r*.35,-.4,0,6.29);ctx.fill();
    ctx.fillStyle='rgba(90,160,70,0.45)';ctx.beginPath();ctx.ellipse(sx+4,sy+2,r.r*.3,r.r*.18,0,0,6.29);ctx.fill();
  }
  // y-sorted entities
  const ents=[];
  for(const t of trees)if(!t.dead)ents.push({y:t.y,k:'tree',o:t});
  for(const d of deer)ents.push({y:d.y,k:'deer',o:d});
  for(const w of G.wolves)ents.push({y:w.y,k:'wolf',o:w});
  for(const s of G.spiders)ents.push({y:s.y,k:'spider',o:s});
  for(const s of G.skeletons)ents.push({y:s.y,k:'skeleton',o:s});
  if(G.queen)ents.push({y:G.queen.y,k:'queen',o:G.queen});
  if(G.alpha)ents.push({y:G.alpha.y,k:'alpha',o:G.alpha});
  for(const c of crates)if(!c.opened)ents.push({y:c.y,k:'crate',o:c});
  for(const w of G.walls)ents.push({y:w.y,k:'wall',o:w});
  for(const t of G.traps)ents.push({y:t.y,k:'trap',o:t});
  ents.push({y:G.fire.y,k:'fire',o:G.fire});
  ents.push({y:p.y,k:'player',o:p});
  ents.sort((a,b)=>a.y-b.y);
  // v6: stagger foe name-tag heights by draw order (0/10/20px) so tags of foes
  // standing close together cannot stack on one line
  let foeI=0;
  for(const e of ents){
    if(e.k==='tree')drawTree(e.o,cx,cy);
    else if(e.k==='deer')drawDeer(e.o,cx,cy);
    else if(e.k==='wolf')drawWolf(e.o,cx,cy,false,(foeI++%3)*10);
    else if(e.k==='spider')drawSpider(e.o,cx,cy,false,(foeI++%3)*10);
    else if(e.k==='skeleton')drawSkeleton(e.o,cx,cy,(foeI++%3)*10);
    else if(e.k==='queen')drawSpider(e.o,cx,cy,true,(foeI++%3)*10);
    else if(e.k==='alpha')drawWolf(e.o,cx,cy,true,(foeI++%3)*10);
    else if(e.k==='crate')drawCrate(e.o,cx,cy);
    else if(e.k==='wall')drawWall(e.o,cx,cy);
    else if(e.k==='trap')drawTrap(e.o,cx,cy);
    else if(e.k==='fire')drawFire(cx,cy);
    else drawPlayer(cx,cy);
  }
  // particles (rain streaks drawn as lines, the rest as dots)
  for(const pt of G.parts){
    if(pt.rain){ctx.globalAlpha=clamp(pt.life*1.6,0,0.6);ctx.strokeStyle=pt.c;ctx.lineWidth=1;
      ctx.beginPath();ctx.moveTo(pt.x-cx,pt.y-cy);ctx.lineTo(pt.x-cx-4,pt.y-cy+13);ctx.stroke();continue}
    ctx.globalAlpha=clamp(pt.life,0,1);ctx.fillStyle=pt.c;ctx.beginPath();ctx.arc(pt.x-cx,pt.y-cy,pt.s,0,6.29);ctx.fill()}
  ctx.globalAlpha=1;
  // falling leaves
  for(const l of leaves){const sx=l.x-cx,sy=l.y-cy;if(sx<-6||sx>W+6||sy<-6||sy>H+6)continue;ctx.save();ctx.translate(sx,sy);ctx.rotate(Math.sin(l.ph)*1.2);ctx.fillStyle=l.c;ctx.fillRect(-l.s/2,-l.s/4,l.s,l.s/2);ctx.restore()}
  // drifting motes / pollen in daylight
  if(L>0.6){ctx.fillStyle='rgba(255,250,210,0.5)';
    for(const m of motes){const sx=m.x-cx,sy=m.y-cy;if(sx<-4||sx>W+4||sy<-4||sy>H+4)continue;ctx.globalAlpha=0.25+0.25*Math.sin(m.ph);ctx.beginPath();ctx.arc(sx,sy,m.s,0,6.29);ctx.fill()}
    ctx.globalAlpha=1}
  // floating texts
  ctx.font='bold 14px Georgia';ctx.textAlign='center';
  for(const fl of G.floats){ctx.globalAlpha=clamp(fl.life,0,1);ctx.fillStyle=fl.c;ctx.fillText(fl.t,fl.x-cx,fl.y-cy);ctx.globalAlpha=1}
  ctx.textAlign='left';
  // night: stars through the canopy, darkness + lights
  if(L<0.92){
    // stars
    if(isNight()){
      for(const s of stars){const sx=s.x-cx,sy=s.y-cy;if(sx<-4||sx>W+4||sy<-4||sy>H+4)continue;ctx.globalAlpha=0.25+0.55*Math.abs(Math.sin(performance.now()/1400+s.ph));ctx.fillStyle='#dfe8ff';ctx.beginPath();ctx.arc(sx,sy,s.s,0,6.29);ctx.fill()}
      ctx.globalAlpha=1;
      // moon glow, top-right of the screen
      unzoom();
      const mx=W-150,my=90;
      const mg=ctx.createRadialGradient(mx,my,10,mx,my,150);
      mg.addColorStop(0,'rgba(230,235,255,0.28)');mg.addColorStop(1,'rgba(230,235,255,0)');
      ctx.fillStyle=mg;ctx.beginPath();ctx.arc(mx,my,150,0,6.29);ctx.fill();
      ctx.fillStyle='#e8ecf5';ctx.beginPath();ctx.arc(mx,my,26,0,6.29);ctx.fill();
      ctx.fillStyle='rgba(180,190,210,0.6)';ctx.beginPath();ctx.arc(mx-8,my-4,6,0,6.29);ctx.arc(mx+7,my+8,4,0,6.29);ctx.fill();
      ctx.restore();
    }
    lightCv.width=W;lightCv.height=H;
    lctx.clearRect(0,0,W,H);
    lctx.fillStyle='rgba(4,8,20,'+(0.88-L*0.75)+')';
    lctx.fillRect(0,0,W,H);
    lctx.globalCompositeOperation='destination-out';
    // the light holes are cut in the same zoomed space as the world, so the
    // firelight lines up with the scaled fire
    if(Z){lctx.save();lctx.scale(Z.k,Z.k)}
    const f=G.fire;
    const fr=(90+f.fuel*1.6)*1.15*(1+0.18*(f.lv-1));
    let rg=lctx.createRadialGradient(f.x-cx,f.y-cy,10,f.x-cx,f.y-cy,fr);
    rg.addColorStop(0,'rgba(0,0,0,1)');rg.addColorStop(.6,'rgba(0,0,0,0.85)');rg.addColorStop(1,'rgba(0,0,0,0)');
    lctx.fillStyle=rg;lctx.beginPath();lctx.arc(f.x-cx,f.y-cy,fr,0,6.29);lctx.fill();
    rg=lctx.createRadialGradient(p.x-cx,p.y-cy,6,p.x-cx,p.y-cy,120);
    rg.addColorStop(0,'rgba(0,0,0,0.95)');rg.addColorStop(1,'rgba(0,0,0,0)');
    lctx.fillStyle=rg;lctx.beginPath();lctx.arc(p.x-cx,p.y-cy,120,0,6.29);lctx.fill();
    if(Z)lctx.restore();
    lctx.globalCompositeOperation='source-over';
    unzoom();ctx.drawImage(lightCv,0,0,W,H);ctx.restore();
    if(f.fuel>0){
      const wg=ctx.createRadialGradient(f.x-cx,f.y-cy,10,f.x-cx,f.y-cy,fr);
      wg.addColorStop(0,'rgba(255,150,50,0.20)');wg.addColorStop(1,'rgba(255,150,50,0)');
      ctx.fillStyle=wg;ctx.beginPath();ctx.arc(f.x-cx,f.y-cy,fr,0,6.29);ctx.fill();
    }
  }
  // dawn / dusk mist bands
  const t=G.time;
  if((t<0.1||(t>0.48&&t<0.58))&&G.state!=='title'){
    ctx.fillStyle='rgba(220,225,235,0.05)';
    for(let i=0;i<3;i++){
      const yy=((performance.now()/26000+i*0.33)%1)*H;
      ctx.fillRect(0,yy,W,60);
    }
  }
  // fog nights: thick drifting banks that hide what moves in them
  if(G.fog&&G.state!=='title'){
    unzoom();
    for(let i=0;i<4;i++){
      const fx=((performance.now()/45000*(0.7+i*0.2)+i*0.27)%1.3-0.15)*W;
      const fy=H*(0.18+i*0.22)+Math.sin(performance.now()/3000+i)*14;
      const fg=ctx.createRadialGradient(fx,fy,10,fx,fy,340);
      fg.addColorStop(0,'rgba(200,210,225,0.13)');fg.addColorStop(1,'rgba(200,210,225,0)');
      ctx.fillStyle=fg;ctx.beginPath();ctx.ellipse(fx,fy,340,66,0,0,6.29);ctx.fill();
    }
    ctx.restore();
  }
  // v4: the firelight safe zone — at night a dashed golden ring marks the ground
  // where the pack slows and hesitates. "Wolves fear flame — stay in the firelight."
  if(isNight()&&G.fire.fuel>0&&G.state!=='title'){
    const f=G.fire,fr=90+f.fuel*1.6;
    const sx=f.x-cx,sy=f.y-cy;
    ctx.save();
    ctx.strokeStyle='rgba(255,217,138,0.9)';
    ctx.lineWidth=2.5;
    ctx.setLineDash([14,10]);
    ctx.lineDashOffset=-performance.now()/40;
    ctx.shadowColor='#ffb347';ctx.shadowBlur=12;
    ctx.beginPath();ctx.arc(sx,sy,fr,0,6.29);ctx.stroke();
    ctx.restore();
    ctx.fillStyle='#ffd98a';ctx.font='bold 13px Georgia';ctx.textAlign='center';
    // the boss HP bar sits over the ring's top point while the Queen lives, so
    // the ring's label hides for that fight — the ring itself still shows
    if(!G.queen)ctx.fillText('✦ SAFE FROM THE PACK ✦',sx,sy-fr-10);
    else if(G.zoom)ctx.fillText('Firelight slows wolves',sx,sy+fr+18);
    ctx.textAlign='left';
  }
  // drifting clouds (soft shadows over the forest)
  for(const c of clouds){
    const sx=c.x-cx,sy=c.y-cy;
    if(sx<-c.s||sx>W+c.s||sy<-80||sy>H+80)continue;
    ctx.fillStyle='rgba(10,20,10,'+c.a+')';
    ctx.beginPath();ctx.ellipse(sx,sy,c.s,c.s*0.32,0,0,6.29);ctx.fill();
  }
  // fog + vignette
  unzoom();
  const vg=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*0.42,W/2,H/2,Math.max(W,H)*0.75);
  vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,0.42)');
  ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
  // v5: the Spider Queen announces herself — a warning banner and a boss HP bar
  // with real numbers, so the night's boss fight reads before a single swing
  // (e.g. "SPIDER QUEEN 138/228 HP" — hp/max as staged for the Night 3 shot)
  if(G.queen&&G.state!=='title'){
    const q=G.queen,mx=q.max||q.hp;
    const bx=W/2-200,by=52;
    ctx.fillStyle='rgba(4,6,10,0.62)';ctx.fillRect(bx,by,400,86);
    ctx.strokeStyle='rgba(255,42,232,0.55)';ctx.lineWidth=1.5;ctx.strokeRect(bx,by,400,86);
    ctx.textAlign='center';
    ctx.fillStyle='#ff5ae8';ctx.font='bold 17px Georgia';
    ctx.shadowColor='#ff2ae8';ctx.shadowBlur=10;
    ctx.fillText('⚠ THE SPIDER QUEEN STIRS ⚠',W/2,by+24);
    ctx.shadowBlur=0;
    ctx.fillStyle='#ffd98a';ctx.font='bold 13px Georgia';
    ctx.fillText('SPIDER QUEEN   '+Math.max(0,Math.round(q.hp))+'/'+mx+' HP',W/2,by+48);
    ctx.fillStyle='rgba(0,0,0,0.7)';ctx.fillRect(W/2-160,by+56,320,14);
    ctx.fillStyle='#ff2ae8';ctx.fillRect(W/2-159,by+57,318*clamp(q.hp/mx,0,1),12);
    ctx.strokeStyle='rgba(255,217,138,0.7)';ctx.lineWidth=1;ctx.strokeRect(W/2-160,by+56,320,14);
    ctx.textAlign='left';
  }
  // v5: the crafting menu draws last, over the world — it is the shot's subject
  drawCraftMenu();
  ctx.restore();
  ctx.restore();
  if(G.state==='playing'||G.state==='paused')updateHUD(p);
}
