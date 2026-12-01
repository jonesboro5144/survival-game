function addFloat(x,y,t,c){G.floats.push({x,y,t,c:c||'#ffd98a',life:1.4})}
function burst(x,y,n,c,sp){for(let i=0;i<n;i++){const a=R(0,6.28),s=R(20,sp||90);G.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-20,life:R(.4,.9),c:c||'#f2b95c',s:R(2,5),grav:120})}}
