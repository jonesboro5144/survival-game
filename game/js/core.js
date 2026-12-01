'use strict';
/* Emberwild v2 — Survive the Night. Original single-file top-down survival game. Canvas only, no assets. */
const cv=document.getElementById('cv'), ctx=cv.getContext('2d');
const overlay=document.getElementById('overlay'), hud=document.getElementById('hud');
const statusEl=document.getElementById('status'), msgEl=document.getElementById('msg'), dmgEl=document.getElementById('dmg');
const dial=document.getElementById('dial'), dctx=dial.getContext('2d');
const params=new URLSearchParams(location.search);
const SHOT=params.get('shot')||'';
const SEED=params.get('seed')?parseInt(params.get('seed'),10):(Math.random()*1e9)|0;
function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
let rng=mulberry32(SEED);
const R=(a,b)=>a+rng()*(b-a);
const RI=(a,b)=>Math.floor(R(a,b+1));
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
const dist=(a,b,c,d)=>Math.hypot(a-c,b-d);
const WORLD={w:2400,h:1800};
let W=1280,H=720,DPR=1;
function resize(){DPR=Math.min(window.devicePixelRatio||1,2);W=window.innerWidth;H=window.innerHeight;cv.width=W*DPR;cv.height=H*DPR;ctx.setTransform(DPR,0,0,DPR,0,0)}
window.addEventListener('resize',resize);resize();

/* ---------- game state ---------- */
const BEST_KEY='emberwild-best-days';
let best=0; try{best=parseInt(localStorage.getItem(BEST_KEY)||'0',10)||0}catch(e){}
const G={
  state:'title',
  day:1, time:0.06,
  dayLen:120,
  score:0, shake:0, flash:0,
  player:null, fire:null, wolves:[], alpha:null, spiders:[], skeletons:[], queen:null, traps:[], walls:[], raining:false, fog:false, log:[], flags:{}, parts:[], floats:[], drops:[],
  chopT:0, chopCd:0, swing:0, eatCd:0, fishCd:0, craftOpen:false,
  msgT:0, spawnT:0, wolfTimer:0, overReason:'', shotMode:false,
  // v4: the win is surviving 5 nights — rescue comes at dawn of Day 6
  winDay:6,
  // run totals for the victory screen ("RESCUED AT DAWN")
  stats:{wood:0,walls:0,traps:0,fish:0,wolf:0,spider:0,skeleton:0,queen:0,alpha:0},
  // what happened today, for the one-line-a-day chronicle on the victory screen
  today:{foes:0,walls:0,traps:0,fish:0,queen:false,alpha:false},
  chronicle:[]
};
function newPlayer(){return{x:WORLD.w/2,y:WORLD.h/2+90,vx:0,vy:0,dir:1,face:0,hp:100,hunger:100,thirst:100,warmth:100,stam:100,wood:2,berries:1,stone:0,fish:0,weapon:{name:'Worn Hatchet',atk:2,reach:0},moving:false,sprint:false}}
function newFire(){return{x:WORLD.w/2,y:WORLD.h/2,fuel:70,max:100,flame:1,lv:1}}
function resetGame(){
  genWorld();
  G.day=1;G.time=0.06;G.score=0;G.wolves=[];G.alpha=null;G.spiders=[];G.skeletons=[];G.queen=null;G.traps=[];G.walls=[];G.raining=false;G.fog=false;G.log=[];G.flags={};G.parts=[];G.floats=[];G.drops=[];
  G.player=newPlayer();G.fire=newFire();G.state='playing';G.overReason='';G.craftOpen=false;
  G.msgT=0;G.wolfTimer=8;G.chopT=0;G.swing=0;G.fishCd=0;
  G.stats={wood:0,walls:0,traps:0,fish:0,wolf:0,spider:0,skeleton:0,queen:0,alpha:0};
  G.today={foes:0,walls:0,traps:0,fish:0,queen:false,alpha:false};
  G.chronicle=[];
  showMsg('Day 1 — gather wood and berries before dark',4);
}
function showMsg(t,s){msgEl.textContent=t;G.msgT=s||3}
function showLog(t,c){
  G.log.push({t,c:c||'#e8dcc0'});if(G.log.length>3)G.log.shift();
  document.getElementById('eventlog').innerHTML=G.log.map(e=>'<div style="color:'+e.c+'">'+e.t+'</div>').join('');
}
