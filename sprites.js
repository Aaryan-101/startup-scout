/* All pixel art is drawn here by code: people, crates, machines, props. Light comes from the upper left. */
const INK='#1b1626',C2=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const SECT=['#5b8bd0','#8fb0de','#c2d2ea','#7aa5e2','#eceae9','#7a9ac6','#a8a6a2','#6c9be0','#cfcdc9','#9dbbe6'];
/* two-tone office: every colour keeps its brightness and moves to the page's blue and stone */
const TN={};function tone(c){if(c[0]!=='#'||c.length!==7||SECT.includes(c))return c;if(TN[c])return TN[c];const[a,b,d]=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),l=Math.pow((a*.3+b*.59+d*.11)/255,.85),D=[8,24,52],M=[84,116,160],W=[246,245,244],q=l<.5?[D,M,l*2]:[M,W,l*2-1];return TN[c]='#'+[0,1,2].map(i=>Math.round(q[0][i]+(q[1][i]-q[0][i])*q[2]).toString(16).padStart(2,'0')).join('')}
const mix=(a,b,t)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),x=p(a),y=p(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const lite=(c,t=.35)=>mix(c,'#fff1c9',t),dark=(c,t=.35)=>mix(c,'#2a1a4a',t);
/* people: half grids mirrored for front and back, full grid for the side */
const HEAD_F=["........",".....ooo","...oohhh","..ohhHHH","..ohhhhh",".ohhhhhh",".ohhhsss",".ohhssss",".ohsssss",".osSssss",".osSssss","..osssss","...oSSSS"],
HEAD_B=["........",".....ooo","...oohhh","..ohhHHH","..ohhHhh",".ohhhhhh",".ohhhhhh",".ohhhhhh",".ohhhhhh",".odhhhhh",".oddhhhh","..odddhh","...odddd"],
BODY=["...occcl","..occccc",".occCccc",".ocoCccc",".ocoCccc",".osoCCCC","..oopppp"],
UP=["..oocccl","...occcc","...oCccc","...oCccc","...oCccc","...oCCCC","...opppp"],
SIDE_H=["................",".....oooooo.....","...oohhhhhhoo...","..ohhhHHHhhhho..","..ohhhhhhhhhhho.",".ohhhhhhhhhhhho.",".ohhhhhhhhssso..",".ohhhhhhhsssso..",".ohhhhSshssssso.",".odhhhSsssssso..",".oddhhhssssss o.","..odddsssssso...","...oooSSSSoo...."],
SIDE_B=["....occcclo.....","....occcccco....","....occCccco....","....occCccco....","....ocCCccco....","....oosscCCo....","....oppppppo...."],
SIDE_UP=["....occcclo.....","....occcccco....","....occcccco....","....occcccco....","....oCcccCco....","....oCCCCCCo....","....oppppppo...."];
const LEG={f:[["...opppP","...obbo.","...oooo."],["...oppPo","...oppo.","...obbo.","...oooo."]],s:[["....oppPppo.....","....obbobbbo....","....oooooooo...."],["...oppooPppo....","..obbo..obbbo...","..ooo....oooo..."],["....oppPpo......",".....obbbo......",".....ooooo......"]]};
function person(o,dir,fr,carry){/* dir f b s; fr 0..7 walk, 8 idle; carry 1 overhead, 2 hands at work */
 const key=dir+fr+carry;o.k=o.k||{};if(o.k[key])return o.k[key];const c=C2(20,32),x=c.getContext('2d'),P={o:INK,h:o.hair,H:lite(o.hair,.28),d:dark(o.hair,.3),s:o.skin,S:dark(o.skin,.22),c:o.top,C:dark(o.top,.28),l:lite(o.top,.35),p:o.pants,P:dark(o.pants,.3),b:'#3a2c40'};
 const Y0=4,row=(r,y,m)=>{for(let i=0;i<r.length;i++){const q=P[r[i]];if(!q)continue;x.fillStyle=q;x.fillRect(2+i,y,1,1);if(m)x.fillRect(17-i,y,1,1)}},R=(a,b,w,h,q)=>{x.fillStyle=q;x.fillRect(2+a,Y0+b,w,h)};
 const walk=fr<8,ph=fr*Math.PI/4,bob=walk&&fr%4>1?-1:0,up=[0,Math.PI].map(a=>walk?Math.round(Math.max(0,Math.sin(ph+a))*2):0);x.translate(0,bob);
 if(dir==='s'){SIDE_H.forEach((r,i)=>row(r,Y0+i));(carry===1?SIDE_UP:SIDE_B).forEach((r,i)=>row(r,Y0+13+i));x.translate(0,-bob);if(bob)R(4,19,6,1,INK),R(5,19,4,1,P.p);
  if(!walk)LEG.s[0].forEach((r,i)=>row(r,Y0+20+i));else for(const n of[1,0]){const f=Math.round(-Math.cos(ph+n*Math.PI)*3),u=Math.min(1,up[n]);R(4+f,20-u,6,3,INK);R(5+f,20-u,4,1,n?P.P:P.p);R(5+f,21-u,4,1,P.b)}
  x.translate(0,bob);R(11,8,1,2,INK);
  if(carry===1){R(6,4,2,9,INK);R(7,3,2,9,P.c);R(7,2,2,2,P.s)}else{R(7,18,2,1,P.c);if(carry===2){const d=fr%2;R(7,14+d,7,4,INK);R(7,15+d,6,2,P.c);R(13,15+d,2,2,P.s)}else{const w=walk?Math.round(Math.cos(ph)*3):0,h=Math.round(w/2);R(6+h,15,4,3,INK);R(7,14,2,2,P.C);R(7+h,16,2,2,P.C);R(6+w,18,4,2,INK);R(7+w,18,2,1,P.s)}}}
 else{const H=dir==='b'?HEAD_B:HEAD_F;H.forEach((r,i)=>row(r,Y0+i,1));(carry===1?UP:BODY).forEach((r,i)=>row(r,Y0+13+i,1));x.translate(0,-bob);if(bob)R(4,19,8,1,INK),R(5,19,6,1,P.p);
  for(const n of[0,1])for(let i=0;i<3;i++){const r=LEG.f[0][i];for(let j=0;j<8;j++){const q=P[r[j]];if(q){x.fillStyle=q;x.fillRect(n?17-j:2+j,Y0+20+i-up[n],1,1)}}}
  x.translate(0,bob);if(dir==='f'){R(5,8,1,2,INK);R(10,8,1,2,INK);R(4,10,1,1,mix(o.skin,'#ff6b6b',.35));R(11,10,1,1,mix(o.skin,'#ff6b6b',.35));R(7,11,2,1,dark(o.skin,.4))}
  if(carry===1)for(const a of[-1,15]){R(a,3,2,11,INK);R(a<0?0:14,4,2,10,P.c);R(a<0?0:14,3,2,2,P.s)}
  else if(carry===2){const d=fr%2;if(dir==='f'){R(3,15,3,3,P.C);R(10,15,3,3,P.C);R(4,17+d,3,2,P.s);R(9,18-d,3,2,P.s)}else for(const[a,e]of[[0,d],[13,1-d]]){R(a,10+e,3,7,INK);R(a+(a?0:1),11+e,2,5,P.c);R(a+(a?0:1),10+e,2,2,P.s)}}
  else if(walk){const d=fr<4?1:-1;for(const[a,e]of[[2,d],[13,-d]]){R(a,18,1,1,P.c);R(a-1,18+(e>0?1:-1),3,1,INK);R(a,18+(e>0?1:-1),1,1,P.s)}}}
 /* what makes each one different */
 const a=o.acc||'',A=o.ac||'#fff',sd=dir==='s',fw=dir==='f';
 if(a.includes('hat')){R(3,0,10,1,INK);R(2,1,12,4,A);R(3,1,6,1,lite(A,.6));R(2,4,12,1,dark(A));R(7,0,2,5,lite(A,.4));R(sd?1:0,5,sd?15:16,1,INK);R(sd?2:1,5,sd?13:14,1,dark(A,.15))}
 if(a.includes('cap')){R(3,1,10,4,A);R(3,1,7,1,lite(A,.5));R(2,4,12,1,dark(A));if(sd)R(11,5,5,1,dark(A,.45));else if(fw)R(3,5,10,1,dark(A,.45))}
 if(a.includes('long')){if(dir==='b')R(2,8,12,7,o.hair),R(2,13,12,2,P.d);else if(sd)R(1,9,5,7,o.hair),R(1,14,5,2,P.d),R(0,9,1,7,INK);else for(const q of[1,13])R(q,8,2,8,o.hair),R(q,14,2,2,P.d)}
 if(a.includes('bun')){R(5,-3,6,5,INK);R(6,-2,4,3,o.hair);R(6,-2,2,1,P.H)}
 if(a.includes('afro')){R(1,0,14,6,o.hair);R(0,2,16,6,INK);R(1,1,14,6,o.hair);R(3,0,10,1,INK);R(3,1,6,1,P.H);if(fw)R(4,6,8,2,P.s);if(sd)R(9,6,4,2,P.s),R(13,6,3,2,'#0000')}
 if(a.includes('turban')){R(3,-1,10,1,INK);R(2,0,12,6,A);R(3,0,6,1,lite(A,.5));R(1,2,1,4,INK);R(14,2,1,4,INK);for(let i=0;i<5;i++)R(3+i*2,1+i,3,1,dark(A,.25))}
 if(a.includes('beard')&&dir!=='b'){if(sd)R(8,10,5,2,o.hair);else{R(3,10,2,2,o.hair);R(11,10,2,2,o.hair);R(4,11,8,1,o.hair);R(5,12,6,1,P.d)}}
 if(a.includes('glass')&&dir!=='b'){if(sd)R(9,8,4,1,INK),R(12,8,1,3,INK),R(10,9,2,1,'#c9f1ff');else for(const q of[4,9]){R(q,7,3,4,INK);R(q+0,8,3,2,'#c9f1ff');R(q+1,8,1,2,INK)}if(fw)R(7,8,2,1,INK)}
 if(a.includes('phones')){R(3,0,10,1,A);R(2,1,1,3,A);R(13,1,1,3,A);if(sd)R(6,6,4,5,INK),R(7,7,2,3,A);else R(0,6,2,5,A),R(14,6,2,5,A)}
 if(a.includes('lamp')){R(2,4,12,1,INK);if(fw)R(6,3,4,3,INK),R(7,4,2,1,'#fff6b0');if(sd)R(11,3,3,3,INK),R(12,4,2,1,'#fff6b0')}
 if(a.includes('coat')){if(fw)R(7,14,2,7,P.d==='x'?'':A),R(4,19,3,4,o.top),R(9,19,3,4,o.top);else if(!sd)R(4,19,8,4,o.top),R(4,22,8,1,P.C);else R(5,19,5,4,o.top)}
 if(a.includes('tie')&&fw)R(7,13,2,1,A),R(7,14,2,4,A),R(7,17,2,1,dark(A));
 if(a.includes('vest')&&!sd){R(4,14,2,5,A);R(10,14,2,5,A);R(4,17,8,1,'#fff6b0')}if(a.includes('vest')&&sd)R(5,14,2,5,A),R(5,17,5,1,'#fff6b0');
 return o.k[key]=c}
/* small drawing kit: box with outline, lit top and dark foot */
function kit(x){const r=(a,b,w,h,c)=>{x.fillStyle=tone(c);x.fillRect(Math.round(a),Math.round(b),Math.round(w),Math.round(h))};
 const box=(a,b,w,h,c,o={})=>{r(a,b,w,h,INK);r(a+1,b+1,w-2,h-2,c);const t=o.top??2;if(t)r(a+1,b+1,w-2,t,lite(c,o.l??.4));r(a+1,b+h-1-(o.foot??2),w-2,o.foot??2,dark(c,.3));r(a+w-2,b+1+t,1,h-2-t,dark(c,.18))};
 return{r,box,sh:(a,b,w,h=3)=>{x.fillStyle='rgba(27,18,48,.32)';x.fillRect(a+1,b,w-2,h);x.fillRect(a,b+1,w,Math.max(1,h-2))}}}
function crate(kind){/* -1 raw, -2 matched, 0..9 sector */crate.k=crate.k||{};if(crate.k[kind])return crate.k[kind];if(kind===-3){const c=C2(12,13),x=c.getContext('2d'),q=(a,b,w,h,f)=>{x.fillStyle=f;x.fillRect(a,b,w,h)};q(0,1,12,11,INK);q(1,0,10,13,INK);q(1,1,10,11,'#eceae9');q(1,1,10,3,'#ffffff');q(1,11,10,1,'#a8a6a2');for(const[a,b,w,h]of[[4,4,4,1],[7,5,1,2],[5,6,2,2],[5,9,2,1]])q(a,b,w,h,'#0C3C7C');return crate.k[kind]=c}const c=C2(12,13),{r}=kit(c.getContext('2d')),b=kind===-1?'#a9826a':'#c98f58';
 r(0,1,12,11,INK);r(1,0,10,13,INK);r(1,1,10,4,lite(b,.4));r(1,5,10,7,b);r(1,11,10,1,dark(b,.35));r(10,5,1,7,dark(b,.22));r(1,4,10,1,dark(b,.12));
 if(kind===-1){r(5,1,2,4,lite(b,.15))}else if(kind===-2){r(3,6,6,4,'#f7f0dc');r(4,7,4,1,'#6b5a6e');r(4,9,3,1,'#6b5a6e')}else{const s=SECT[kind];r(4,1,4,4,lite(s,.35));r(4,5,4,7,s);r(4,11,4,1,dark(s,.35));r(7,5,1,6,dark(s,.2))}return crate.k[kind]=c}
/* one prop per sector, drawn with its feet at (x,y) */
const PROP=[
 ({r},x,y,t)=>{r(x+7,y-30,6,2,INK);r(x+6,y-28,8,3,INK);r(x+7,y-28,6,3,'#e8505b');r(x+4,y-25,12,18,INK);r(x+5,y-25,10,18,'#f3efe4');r(x+5,y-25,3,18,'#fff');r(x+13,y-25,2,18,'#c4c0d2');r(x+7,y-22,6,6,INK);r(x+8,y-21,4,4,'#6fd3f5');r(x+8,y-21,2,1,'#fff');r(x+5,y-12,10,2,'#6f8dff');r(x+1,y-11,4,9,INK);r(x+2,y-10,3,7,'#e8505b');r(x+15,y-11,4,9,INK);r(x+15,y-10,3,7,'#b8344e');r(x+7,y-7,6,3,'#4b4560');const f=(t*8|0)%3;r(x+8,y-4,4,2+f,'#ffd35a');r(x+9,y-4,2,3+f,'#fff3c4')},
 ({r,box},x,y,t)=>{box(x+2,y-29,16,29,'#3a3558',{l:.25});for(let i=0;i<5;i++){r(x+4,y-26+i*5,12,4,'#221d38');for(let k=0;k<4;k++)r(x+5+k*2,y-25+i*5,1,2,(Math.sin(t*(3+k)+i*9.1+k*4)>0)?['#6cf0a8','#b182f5','#6fd3f5','#ffd35a'][(i+k)%4]:'#453d66');r(x+14,y-25+i*5,1,1,'#6cf0a8')}},
 ({r,box},x,y,t)=>{box(x+2,y-5,16,5,'#6b6785');box(x+3,y-29,14,4,'#6b6785');r(x+3,y-25,14,20,INK);r(x+4,y-25,12,20,'#2d8f86');r(x+4,y-25,3,20,'#56c7b4');for(let i=0;i<9;i++){const a=t*2+i*.7,p=Math.round(Math.sin(a)*3);r(x+10+p,y-24+i*2,2,1,'#ffb3cf');r(x+10-p,y-24+i*2,2,1,'#fff6e0')}for(let i=0;i<3;i++)r(x+5+i*4,y-7-((t*9+i*7)%17),1,1,'#d8fff4')},
 ({r,box},x,y,t)=>{box(x+1,y-6,18,6,'#5d6076');r(x+7,y-5,6,1,'#f08a3c');const h=y-20+Math.round(Math.sin(t*2)*2);r(x+4,y-7,12,1,'rgba(20,12,36,.4)');r(x+1,h,18,2,INK);r(x+6,h-2,8,7,INK);r(x+7,h-1,6,5,'#e9e4d6');r(x+7,h-1,6,1,'#fff');r(x+9,h+2,3,2,'#e8505b');const f=(t*20|0)%2;for(const q of[0,13]){r(x+q+(f?2:0),h-3,f?3:7,1,'#cfe9f5');r(x+q+3,h-2,1,2,INK)}r(x+5,h+5,1,3,INK);r(x+14,h+5,1,3,INK)},
 ({r,box},x,y,t)=>{box(x+4,y-6,12,6,'#5d6076');const a=Math.sin(t*1.6),e=Math.round(a*3);r(x+7,y-17,6,12,INK);r(x+8,y-16,4,11,'#f7c93e');r(x+8,y-16,1,11,'#fff0a8');r(x+6,y-20,8,6,INK);r(x+7,y-19,6,4,'#e0902c');r(x+8+e,y-27,5,9,INK);r(x+9+e,y-26,3,8,'#f7c93e');r(x+7+e*2,y-29,8,4,INK);r(x+8+e*2,y-28,6,2,'#8d8aa6');r(x+7+e*2,y-25,2,3,INK);r(x+13+e*2,y-25,2,3,INK)},
 ({r,box},x,y,t)=>{r(x+7,y-30,6,3,INK);r(x+8,y-29,4,2,'#d8d4e6');box(x+3,y-27,14,27,'#2f5d57');r(x+5,y-24,10,20,'#16302f');const n=1+(t*1.4|0)%5;for(let i=0;i<5;i++)r(x+6,y-8-i*4,8,3,i<n?(i===4?'#d6ff9a':'#3fc47f'):'#254744');r(x+6,y-24,2,20,'rgba(255,255,255,.16)')},
 ({r,box},x,y,t)=>{box(x+5,y-32,7,10,'#7a4d4a');box(x+1,y-24,18,24,'#a05a4c');for(let i=0;i<4;i++)r(x+2,y-20+i*5,16,1,'#7d4040');r(x+5,y-13,10,10,INK);const f=(t*9|0)%3;r(x+6,y-10+f%2,8,7-f%2,'#f0602c');r(x+7,y-8+f%3,6,5-f%3,'#ffb63e');r(x+9,y-6,2,3,'#fff3b0');const s=(t*7)%12;r(x+7+Math.round(Math.sin(t*3)),y-34-s,3,2,'rgba(230,220,235,.45)')},
 ({r,box},x,y,t)=>{for(let i=0;i<4;i++){r(x,y-25+i*5,20,2,'#d9c37a');r(x+3+i*4,y-29,2,24,'#d9c37a')}box(x+2,y-27,16,20,'#2a3550',{l:.2});r(x+6,y-22,8,8,INK);r(x+7,y-21,6,6,'#3db5e6');r(x+7,y-21,3,2,'#c9f1ff');const p=(t*12|0)%18;r(x+3+Math.min(p,13),y-11,2,1,'#6cf0a8');r(x+3+Math.min(17-p,13),y-24,2,1,'#6cf0a8');r(x+8,y-7,4,7,INK);r(x+5,y-2,10,2,INK)},
 ({r,box},x,y,t)=>{box(x+5,y-8,10,8,'#b9684a');r(x+4,y-9,12,3,INK);r(x+5,y-8,10,1,'#e39a6c');r(x+9,y-14,2,6,'#6b4238');const s=Math.round(Math.sin(t*1.3));for(const[a,b,w,h]of[[2,-20,16,7],[4,-26,12,8],[7,-30,7,6]]){r(x+a+s*(b<-24?1:0),y+b,w,h,INK);r(x+a+1+s*(b<-24?1:0),y+b+1,w-2,h-2,'#4f9c4a');r(x+a+1+s*(b<-24?1:0),y+b+1,w-5,2,'#a4dc62');r(x+a+2+s*(b<-24?1:0),y+b+h-3,w-3,2,'#2f7350')}},
 ({r,box},x,y,t)=>{r(x+1,y-31,18,2,INK);r(x+2,y-31,1,31,INK);r(x+17,y-31,1,31,INK);r(x+9,y-29,2,4,'#d8a83a');[[4,12,-26],[5,10,-20],[6,8,-14]].forEach(([a,w,b])=>{r(x+a,y+b,w,3,INK);r(x+a+1,y+b,w-2,2,'#f2c14b');r(x+a+1,y+b,4,1,'#fff0a8');r(x+a+2,y+b+3,1,3,'#c97b3a');r(x+a+w-3,y+b+3,1,3,'#c97b3a')});const g=.5+.5*Math.sin(t*4);r(x+7,y-8,6,6,INK);r(x+8,y-7,4,4,g>.5?'#d9fff8':'#7feadb')}];
