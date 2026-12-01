/* ---------- crafting: wooden walls ----------
   The core trade-off: wood feeds the fire (warmth now) or becomes a wall (safety
   later). A wall costs 3 wood, blocks wolves until they chew through it. */
function wallHit(x,y,rad){
  for(const w of G.walls){
    const hw=w.horiz?28:8,hh=w.horiz?8:28;
    const dx=x-w.x,dy=y-w.y;
    if(Math.abs(dx)<hw+rad&&Math.abs(dy)<hh+rad){
      const px=(hw+rad)-Math.abs(dx),py=(hh+rad)-Math.abs(dy);
      if(px<py)return {x:dx>0?px:-px,y:0,w};
      return {x:0,y:dy>0?py:-py,w};
    }
  }
  return null;
}
function doBuild(){
  const p=G.player;
  if(p.wood<3){showMsg('Need 3 wood to build a wall — chop trees (Space)',2);return}
  const horiz=Math.abs(Math.cos(p.face))>0.5;
  const wx=p.x+Math.cos(p.face)*58,wy=p.y+Math.sin(p.face)*58;
  if(dist(wx,wy,G.fire.x,G.fire.y)<75){showMsg('Too close to the fire — step back',2);return}
  if(wallHit(wx,wy,30)){showMsg('A wall is already there',2);return}
  p.wood-=3;G.walls.push({x:wx,y:wy,horiz,hp:3});G.flags.wall=true;
  G.score+=10;addFloat(wx,wy-26,'Wall built!','#a8c98a');burst(wx,wy,10,'#a08050',100);
  showMsg('Wall built — wolves must break through it',2);showLog('🧱 Wall built (-3 wood)','#a8c98a');
}
function drawWall(w,camX,camY){
  const sx=w.x-camX,sy=w.y-camY;
  if(sx<-60||sx>W+60||sy<-60||sy>H+60)return;
  ctx.save();ctx.translate(sx,sy);
  if(!w.horiz)ctx.rotate(Math.PI/2);
  ctx.fillStyle='rgba(0,0,0,0.35)';ctx.beginPath();ctx.ellipse(3,7,30,6,0,0,6.29);ctx.fill();
  for(let i=-2;i<=2;i++){
    const lx=i*11;
    ctx.fillStyle=i%2?'#8a6b3d':'#7a5a34';
    ctx.beginPath();ctx.moveTo(lx-5,-14);ctx.lineTo(lx,-20);ctx.lineTo(lx+5,-14);ctx.lineTo(lx+5,8);ctx.lineTo(lx-5,8);ctx.closePath();ctx.fill();
    ctx.fillStyle='rgba(255,230,170,0.28)';ctx.fillRect(lx-5,-14,3,22);
  }
  ctx.fillStyle='#5d4026';ctx.fillRect(-28,-4,56,5);
  if(w.hp<3){ctx.strokeStyle='rgba(20,12,6,0.85)';ctx.lineWidth=1.5;
    ctx.beginPath();ctx.moveTo(-10,-14);ctx.lineTo(4,6);ctx.moveTo(8,-12);ctx.lineTo(-2,8);ctx.stroke()}
  ctx.restore();
}

