/* ---------- world generation (seeded) ---------- */
// tree kinds: 0 pine, 1 oak, 2 birch, 3 dead
let trees=[],rocks=[],bushes=[],flowers=[],tufts=[],leaves=[],mushrooms=[],stumps=[],ponds=[],reeds=[],pebbles=[],deer=[],stars=[],clouds=[],motes=[],crates=[];
function genWorld(){
  trees=[];rocks=[];bushes=[];flowers=[];tufts=[];leaves=[];mushrooms=[];stumps=[];ponds=[];reeds=[];pebbles=[];deer=[];stars=[];clouds=[];motes=[];crates=[];
  for(let i=0;i<150;i++){
    const x=R(60,WORLD.w-60),y=R(60,WORLD.h-60);
    if(dist(x,y,WORLD.w/2,WORLD.h/2)<200)continue;
    const roll=rng();
    trees.push({x,y,r:R(16,24),hp:3,sway:R(0,6.28),kind:roll<0.55?0:roll<0.78?1:roll<0.92?2:3,dead:false});
  }
  for(let i=0;i<46;i++)rocks.push({x:R(60,WORLD.w-60),y:R(60,WORLD.h-60),r:R(12,22),hp:3});
  for(let i=0;i<34;i++)bushes.push({x:R(80,WORLD.w-80),y:R(80,WORLD.h-80),r:18,berries:RI(2,4),phase:R(0,6.28)});
  for(let i=0;i<26;i++){const cx=R(60,WORLD.w-60),cy=R(60,WORLD.h-60);for(let k=0;k<5;k++)flowers.push({x:cx+R(-26,26),y:cy+R(-18,18),c:['#e8a0b4','#f2d06b','#c9a0e8','#f5f5f5','#ff8a6b'][RI(0,4)],ph:R(0,6.28)})}
  for(let i=0;i<520;i++)tufts.push({x:R(30,WORLD.w-30),y:R(30,WORLD.h-30),s:R(.6,1.5),ph:R(0,6.28)});
  for(let i=0;i<110;i++)leaves.push({x:R(0,WORLD.w),y:R(0,WORLD.h),vx:R(-8,8),vy:R(6,18),s:R(2,4),ph:R(0,6.28),c:['#d2aa50','#c98a3d','#b8762e'][RI(0,2)]});
  for(let i=0;i<16;i++){const cx=R(80,WORLD.w-80),cy=R(80,WORLD.h-80);for(let k=0;k<3;k++)mushrooms.push({x:cx+R(-14,14),y:cy+R(-10,10),s:R(.7,1.3),ph:R(0,6.28)})}
  for(let i=0;i<10;i++)stumps.push({x:R(80,WORLD.w-80),y:R(80,WORLD.h-80),r:R(10,14)});
  for(let i=0;i<2;i++){let cx,cy;do{cx=R(120,WORLD.w-120);cy=R(120,WORLD.h-120)}while(dist(cx,cy,WORLD.w/2,WORLD.h/2)<280);crates.push({x:cx,y:cy,opened:false,ph:R(0,6.28)})}
  // a still pond with reeds, off-center so the fire clearing stays open
  ponds.push({x:WORLD.w/2+430,y:WORLD.h/2-330,rx:150,ry:86,ph:R(0,6.28)});
  ponds.push({x:WORLD.w/2-560,y:WORLD.h/2+420,rx:110,ry:62,ph:R(0,6.28)});
  for(const pd of ponds)for(let i=0;i<14;i++){const a=R(0,6.28);reeds.push({x:pd.x+Math.cos(a)*pd.rx*R(.85,1.05),y:pd.y+Math.sin(a)*pd.ry*R(.85,1.05),h:R(18,34),ph:R(0,6.28)})}
  for(let i=0;i<120;i++)pebbles.push({x:R(40,WORLD.w-40),y:R(40,WORLD.h-40),s:R(2,5),sh:R(0,6.28)});
  for(let i=0;i<3;i++)deer.push({x:R(300,WORLD.w-300),y:R(300,WORLD.h-300),a:R(0,6.28),sp:R(24,40),state:'graze',t:R(2,6),buck:i===0,ph:R(0,6.28),leg:0});
  for(let i=0;i<130;i++)stars.push({x:R(0,WORLD.w),y:R(0,WORLD.h),s:R(.6,2),ph:R(0,6.28)});
  for(let i=0;i<7;i++)clouds.push({x:R(0,WORLD.w),y:R(0,WORLD.h),s:R(120,260),v:R(3,9),a:R(.05,.12)});
  for(let i=0;i<40;i++)motes.push({x:R(0,WORLD.w),y:R(0,WORLD.h),s:R(1,2.4),ph:R(0,6.28),vy:R(-4,-1)});
}

