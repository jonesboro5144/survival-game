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
function weatherName(){
  if(G.raining)return '🌧 Rain — the fire burns faster';
  if(G.fog)return '🌫 Fog — things move unseen';
  return isNight()?'☾ Clear night':'☀ Clear skies';
}

