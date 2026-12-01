function isNight(){return G.time>0.52&&G.time<0.97}
function timeName(){const t=G.time;if(t<0.1)return'Dawn';if(t<0.42)return'Day';if(t<0.55)return'Dusk';if(t<0.9)return'Night';return'Dawn'}
function dayLight(){
  const t=G.time;
  if(t<0.08)return .55+t/0.08*.45;
  if(t<0.42)return 1;
  if(t<0.55)return 1-(t-0.42)/0.13*.75;
  if(t<0.9)return .25;
  return .25+(t-0.9)/0.1*.75;
}
function objectiveText(){
  if(isNight())return G.alpha?'⚠ The Alpha hunts tonight':G.queen?'🕷 The Spider Queen hunts tonight':'Survive the night — stay by the fire';
  if(G.player&&G.player.wood<5)return 'Gather wood for the fire  🪵 '+G.player.wood+'/5';
  return 'Gather wood & berries';
}
/* v4 temperature: the air temperature the weather line shows — dawn 8°, day 14°,
   dusk 10°, night 5°, rain chills it by 7°, fog by 2° (rainy night: -2°C) */
function airTemp(){
  const t=G.time;
  let base=t<0.1?8:t<0.42?14:t<0.55?10:t<0.9?5:8;
  if(G.raining)base-=7;
  else if(G.fog)base-=2;
  return base;
}
function weatherName(){
  const c=airTemp()+'°C';
  if(G.raining)return '🌧 Rain '+c+' — the fire burns faster';
  if(G.fog)return '🌫 Fog '+c+' — things move unseen';
  return isNight()?'☾ Clear night '+c:'☀ Clear '+c;
}

