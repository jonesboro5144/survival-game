/* ---------- pixel-art sprites (original pixel maps, drawn by hand) ----------
   Tiny sprite renderer: each sprite is a grid of characters mapped to a palette,
   baked once into an offscreen canvas and drawn with smoothing off, so the pixels
   stay crisp. No engine code, no copied art — every map below was authored here. */
function makeSprite(rows,pal){
  const h=rows.length,w=rows[0].length;
  const c=document.createElement('canvas');c.width=w;c.height=h;
  const g=c.getContext('2d');
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const ch=rows[y][x];if(ch==='.'||ch===' ')continue;
    g.fillStyle=pal[ch]||'#ff00ff';g.fillRect(x,y,1,1);
  }
  return c;
}
function drawSprite(spr,sx,sy,scale,flip){
  ctx.save();ctx.imageSmoothingEnabled=false;
  const w=spr.width*scale,h=spr.height*scale;
  if(flip){ctx.translate(sx,sy);ctx.scale(-1,1);ctx.drawImage(spr,-w/2,-h/2,w,h)}
  else ctx.drawImage(spr,sx-w/2,sy-h/2,w,h);
  ctx.restore();
}
const SPR_PLAYER=makeSprite([
'....HHHHHH......',
'...HHHHHHHH.....',
'...HHSSSSHH.....',
'...HHSSSSHH.....',
'....SSSSSS......',
'...RRRRRRRR.....',
'..RRRRRRRRRR....',
'..RRrRRRRrRR....',
'..RRRRRRRRRR....',
'..RRRRRRRRRR....',
'...RRBBBBRR.....',
'...RRRRRRRR.....',
'....RRRRRR......',
'....KK..KK......',
'....KK..KK......',
'................'],
{H:'#6e2318',R:'#b03a28',r:'#d0553f',S:'#e8c39a',B:'#5d4026',K:'#3a2a1a'});
const SPR_WOLF_A=makeSprite([
'........................',
'....GGGG................',
'...GGGGGG....EE..........',
'..GGGGGGGG..EEEE.........',
'..GGGGGGGGGGGGGGGG.......',
'.GGGGGGGGGGGGGGGGGGG.....',
'.GGGGGGGGGGGGGGGGGGGG....',
'..GGGGGGGGGGGGGGGG.......',
'...GG...GG...GG...GG......',
'...GG...GG...GG...GG......',
'........................',
'........................'],
{G:'#6e737c',E:'#565a62'});
const SPR_WOLF_B=makeSprite([
'........................',
'....GGGG................',
'...GGGGGG....EE..........',
'..GGGGGGGG..EEEE.........',
'..GGGGGGGGGGGGGGGG.......',
'.GGGGGGGGGGGGGGGGGGG.....',
'.GGGGGGGGGGGGGGGGGGGG....',
'..GGGGGGGGGGGGGGGG.......',
'....GG...GG..GG...GG......',
'....GG...GG..GG...GG......',
'........................',
'........................'],
{G:'#6e737c',E:'#565a62'});
const SPR_PINE=makeSprite([
'.......GG.......',
'......GGGG......',
'.....GGgGGG.....',
'....GGGGGGGG....',
'...GGGGGGGGGG...',
'..GGgGGGGGGGG...',
'..GGGGGGGGGGGG..',
'.GGGGGGGGGGGGGG.',
'.GGgGGGGGGGGGGG.',
'GGGGGGGGGGGGGGGG',
'GGGGGGGGGGGGGGGG',
'......TTTT......',
'......TTTT......',
'.....TTTTTT.....',
'................',
'................'],
{G:'#26572a',g:'#3a7a3c',T:'#5d4026'});
const SPR_ROCK=makeSprite([
'....BBBBBB....',
'..BBBBBBBBBB..',
'.BBBBBBBBBBBB.',
'.BBABBBBBBBAB.',
'ABBBBBBBBBBBBA',
'ABBBBBBBBBBBBA',
'.ABBBBBBBBBBA.',
'..AABBBBBBAA..',
'....MMMMMM....',
'..............'],
{A:'#8a9097',B:'#b0b5bc',M:'#5a8f46'});
const SPR_FIREBASE=makeSprite([
'................',
'..SS..SS..SS....',
'.SSSSSSSSSSSS...',
'..S..LLLL..S....',
'...LLLLLLLL.....',
'..LLLLLLLLLL....',
'...LLLLLLLL.....',
'..SS..EE..SS....',
'.SSSSSSSSSSSS...',
'..SS..SS..SS....',
'................',
'................'],
{S:'#7d838a',L:'#5d4026',E:'#3a3a3a'});
const SPR_CRATE=makeSprite([
'MMMMMMMMMMMMMM',
'MWWWWWWWWWWWWM',
'MWDWWWWWWWWDWM',
'MWWWDWWWWDWWWM',
'MWWWWDDDDWWWWM',
'MWWWWDDDDWWWWM',
'MWWWWDWWWDWWWM',
'MWWWDWWWWDWWWM',
'MWDWWWWWWWWDWM',
'MWWWWWWWWWWWWM',
'MWWWWWWWWWWWWM',
'MMMMMMMMMMMMMM'],
{M:'#4a4a4a',W:'#a08050',D:'#6b4a28'});
// spider: small, fast, purple — climbs over walls, unlike wolves
const SPR_SPIDER=makeSprite([
'..LL......LL..',
'...LL....LL...',
'....LLLLLL....',
'..PPPPPPPPPP..',
'.PPPPPPPPPPPP.',
'.PPPPPPPPPPPP.',
'..PPPPPPPPPP..',
'...LLLLLLLL...',
'..LL..LL..LL..',
'..L....L....L.',
'..............',
'..............'],
{P:'#7a4a9a',L:'#4a2a5e'});
// spider queen: the night-3 boss — big, crowned, red-eyed
const SPR_SPIDER_QUEEN=makeSprite([
'.......YY.......',
'......YYYY......',
'..LL..YYYY..LL..',
'...LLPPPPPPPP...',
'..PPPPPPPPPPPP..',
'.PPPPPPPPPPPPPP.',
'.PPPPPPPPPPPPPP.',
'.PPPPPPPPPPPPPP.',
'..PPPPPPPPPPPP..',
'...PPPPPPPPPP...',
'..LL..LLLL..LL..',
'..L....LL....L..',
'..............',
'..............'],
{P:'#8a3a7a',L:'#3a1a4a',Y:'#ffd98a'});
// skeleton: slow, tanky, marches through the dark with a bone club
const SPR_SKELETON=makeSprite([
'....WWWWWW....',
'...WWWWWWWW...',
'...WKWWWWKW...',
'...WWWWWWWW...',
'....WWKKWW....',
'.....WWWW.....',
'...WWWWWWWW...',
'..WWWWWWWWWW..',
'..WW.WWWWWW...',
'..WW.WWWWWW...',
'...W..WW..W...',
'...WW.WW.WW...',
'..............',
'..............'],
{W:'#e8e4d8',K:'#222'});
// spike trap: wooden base, three iron spikes — built, not found
const SPR_TRAP=makeSprite([
'........................',
'........................',
'...I......I......I.......',
'...II....II....II........',
'...III..III..III.........',
'..WWWWWWWWWWWWWWWW.......',
'..WWWWWWWWWWWWWWWW.......',
'........................',
'........................',
'........................'],
{I:'#c8ccd2',W:'#6b4a28'});
function drawCrate(c,camX,camY){
  const sx=c.x-camX,sy=c.y-camY;
  if(sx<-40||sx>W+40||sy<-40||sy>H+40)return;
  ctx.fillStyle='rgba(0,0,0,0.35)';ctx.beginPath();ctx.ellipse(sx+3,sy+10,20,7,0,0,6.29);ctx.fill();
  const bob=Math.sin(performance.now()/500+c.ph)*2;
  drawSprite(SPR_CRATE,sx,sy-4+bob,3,false);
  // glint so the crate reads as loot, not scenery
  ctx.fillStyle='rgba(255,217,138,'+(0.5+0.4*Math.sin(performance.now()/400+c.ph))+')';
  ctx.beginPath();ctx.arc(sx+12,sy-16+bob,2.4,0,6.29);ctx.fill();
}

