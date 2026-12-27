const $=i=>document.getElementById(i),fmt=n=>typeof n==='number'?n.toLocaleString('en-IN'):n,T=['Team','Product','Edge','Demand','Room'];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('[data-n]').forEach(e=>e.textContent=fmt(DATA[e.dataset.n]));
/* ---------- ranking ---------- */
let W=[...DATA.weights],pick=-1;
const L=DATA.list.map((d,i)=>({i,off:d[2]==='x'||d[2]==='m',rec:i+1,s:d[0],t:d[1],st:d[2]||'',name:d[3],place:d[4],year:d[5],what:d[6],why:d[7],...(d[2]==='p'?{science:d[8],buyer:d[9],money:d[10],up:d[11],change:d[12],sure:d[13]}:{money:d[8],change:d[9]}),x:0,y:0,vx:0,tx:0,ty:0,o:1}));
const title=d=>d.name||DATA.sec[d.s]+' startup';
function rank(){const sum=W.reduce((a,b)=>a+b,0)||1;L.forEach(d=>d.v=d.t.reduce((a,r,k)=>a+r*W[k],0)/sum*20);const o=L.filter(d=>!d.off).sort((a,b)=>b.v-a.v||a.i-b.i);o.forEach((d,i)=>d.now=i+1);L.forEach(d=>{if(d.off)d.now=999});if(!L.ok){L.ok=1;L.forEach(d=>d.rec=d.now)}}
/* ---------- the board: every bead is one shortlisted startup ---------- */
const cv=$('swarm'),cx=cv.getContext('2d');let cw,ch,R,dpr,spr,run=0,first=true;
const css=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim();
function bead(c,hole){const s=document.createElement('canvas'),z=(R+5)*2*dpr;s.width=s.height=z;const g=s.getContext('2d');g.scale(dpr,dpr);const m=R+5;g.beginPath();g.arc(m,m,hole?R-1.2:R-.5,0,7);g.fillStyle=hole?css('--card'):c;g.fill();if(hole){g.lineWidth=1.5;g.strokeStyle=c;g.stroke()}return s}
const LO=10,HI=95,px=v=>R+4+(v-LO)/(HI-LO)*(cw-2*R-8);
function size(){dpr=Math.min(devicePixelRatio||1,2.5);cw=cv.clientWidth;if(!cw)return;R=cw<560?6:cw<760?7.5:9;ch=cw<560?232:330;cv.height=ch*dpr;cv.width=cw*dpr;cv.style.height=ch+'px';spr={p:bead(css('--acc2')),t:bead(css('--acc')),x:bead(css('--mute'),1),f:bead('#E4E2E0')};place()}
function place(){const mid=ch*.54,done=[];[...L].sort((a,b)=>b.v-a.v).forEach(d=>{d.tx=px(Math.max(LO,d.v));let k=0,y;const D=2*R+.8;for(;;k++){y=mid+(k%2?-1:1)*Math.ceil(k/2)*2;if(!done.some(e=>{const a=e.tx-d.tx,b=e.ty-y;return a*a+b*b<D*D}))break;if(k>400)break}d.ty=y;done.push(d)});
 const lo=Math.min(...L.map(d=>d.ty)),hi=Math.max(...L.map(d=>d.ty)),a=54+R,b=ch-30-R;const k=hi-lo>b-a?(b-a)/(hi-lo):1,off=k<1?a-lo*k:Math.max(a-lo,Math.min(b-hi,0));L.forEach(d=>d.ty=d.ty*k+off);
 if(first||calm){L.forEach(d=>{d.x=d.tx;d.y=calm||!first?d.ty:-20-Math.random()*160});first=false}go()}
let last=0;function go(){if(!run){last=performance.now();run=requestAnimationFrame(tick)}}
function tick(now){run=0;let m=0;const dt=Math.min(6,Math.max(.5,(now-last)/16.7));L.forEach((d,i)=>{const e=1-Math.pow(1-(.11+(i%7)*.012),dt);d.x+=(d.tx-d.x)*e;d.y+=(d.ty-d.y)*e;m=Math.max(m,Math.abs(d.tx-d.x)+Math.abs(d.ty-d.y))});draw();if(m>.15){last=now;run=requestAnimationFrame(tick)}}
function draw(){cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,cw,ch);const y=ch-22;cx.strokeStyle='#1F201D';cx.fillStyle='#595A56';cx.lineWidth=1;cx.font='500 13px Archivo,sans-serif';cx.textAlign='center';
 cx.beginPath();for(let v=LO;v<=HI;v++){const x=Math.round(px(v))+.5;cx.moveTo(x,y);cx.lineTo(x,y+(v%10?3:7))}cx.moveTo(px(LO),y+.5);cx.lineTo(px(HI),y+.5);cx.stroke();
 for(let v=20;v<=90;v+=10)cx.fillText(v,px(v),y+20);
 const o=[...L].sort((a,b)=>(a.st==='p')-(b.st==='p')||b.now-a.now),m=R+5;o.forEach(d=>{const s=pick>=0&&d.s!==pick?spr.f:d.st==='p'?spr.t:d.off?spr.x:spr.p;cx.drawImage(s,d.x-m,d.y-m,m*2,m*2)});
 const n=cw<560?2:3,top=o.filter(d=>!d.off&&(pick<0||d.s===pick)).sort((a,b)=>a.now-b.now).slice(0,n);cx.textAlign='right';top.forEach((d,i)=>{const ly=14+i*19,x=Math.min(cw-4,d.x+R);cx.strokeStyle=css('--acc');cx.beginPath();const lx=Math.round(d.x)+.5;cx.moveTo(lx,d.y-R);cx.lineTo(lx,ly+5);cx.stroke();cx.font='620 15px Archivo,sans-serif';const t=d.now+'  '+title(d),w=cx.measureText(t).width;cx.fillStyle='#FFFFFF';cx.fillRect(lx-w-9,ly-12,w+7,17);cx.fillStyle='#1F201D';cx.fillText(t,lx-5,ly+2)})}
function hit(e){const r=cv.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;let b,m=22;L.forEach(d=>{const k=Math.hypot(d.x-x,d.y-y);if(k<m&&(pick<0||d.s===pick)){m=k;b=d}});return b}
cv.onclick=e=>{const d=hit(e);if(d)brief(d)};
cv.onmousemove=e=>{const d=hit(e);cv.title=d?title(d):''};
/* ---------- top 10 ---------- */
const rows=new Map();$('list').style.height='520px';
function list(){const o=L.filter(d=>!d.off&&(pick<0||d.s===pick)).sort((a,b)=>a.now-b.now).slice(0,10);$('list').style.height=o.length*52+'px';
 rows.forEach((e,d)=>{if(!o.includes(d)){e.remove();rows.delete(d)}});
 o.forEach((d,i)=>{let e=rows.get(d);if(!e){e=document.createElement('button');e.innerHTML='<span class="n"></span><span class="t"><b></b><span></span></span><span class="d"></span><span class="s"></span>';e.style.transform=`translateY(${i*52+30}px)`;e.style.opacity=0;e.onclick=()=>brief(d);$('list').append(e);rows.set(d,e);e.offsetTop}
 e.style.transform=`translateY(${i*52}px)`;e.style.opacity=1;const c=d.rec-d.now;e.children[0].textContent=d.now;e.children[1].children[0].textContent=title(d);e.children[1].children[1].textContent=d.what||[DATA.sec[d.s],d.place].filter(Boolean).join(', ');e.children[2].textContent=c>0?'▲ '+c:c<0?'▼ '+-c:'';e.children[3].textContent=Math.round(d.v)});
 o.forEach(d=>$('list').append(rows.get(d)))}
function update(){rank();const s=W.reduce((a,b)=>a+b,0)||1;W.forEach((w,k)=>{const i=$('w'+k);i.value=w;i.style.setProperty('--v',w+'%');$('o'+k).textContent=Math.round(w/s*100)+'%';i.setAttribute('aria-valuetext',Math.round(w/s*100)+' percent of the score')});place();list()}
$('faders').innerHTML=T.map((t,k)=>`<div class="f"><label for="w${k}">${t}</label><input type="range" id="w${k}" min="0" max="100" step="5"><output id="o${k}"></output></div>`).join('');
T.forEach((t,k)=>$('w'+k).oninput=e=>{W[k]=+e.target.value;if(!W.some(Boolean))W[k]=5;update()});
$('reset').onclick=()=>{W=[...DATA.weights];pick=-1;$('sec').value=-1;update()};
$('sec').innerHTML='<option value="-1">All sectors</option>'+DATA.sec.map((s,i)=>L.some(d=>d.s===i)?`<option value="${i}">${s}</option>`:'').join('');$('sec').onchange=e=>{pick=+e.target.value;list();draw()};
/* ---------- briefs ---------- */
const dlg=$('dlg');function open(h,out){dlg.className=out?'out':'';dlg.firstElementChild.innerHTML=h;dlg.querySelector('.x').onclick=()=>dlg.close();if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
const head=(t,m)=>`<div class="bar"><div><h2>${t}</h2><p class="m">${m}</p></div><button class="x" aria-label="Close">×</button></div>`,row=(a,b,c)=>b?`<div${c?' class="c"':''}><dt>${a}</dt><dd>${b}</dd></div>`:'';
const cond=t=>t&&'If '+(/^(DRDO|IIT|[A-Z]{2})/.test(t)?t:t[0].toLowerCase()+t.slice(1));
function brief(d){const x=d.off;open(head(title(d),[d.name&&DATA.sec[d.s],d.place,d.year&&'founded '+d.year].filter(Boolean).join(', ')||'Shortlisted')+(d.st==='p'?`<span class="tag">Agent pick. Confidence: ${d.sure.toLowerCase()}</span>`:'')+(x?'<p style="margin-top:10px">'+(d.st==='m'?'Sent to manual review after a deeper read.':'Set aside after a deeper read.')+'</p>':'')+`<div class="rk"><div><b>${x?'None':d.now}</b>rank with your weights</div><div><b>${Math.round(d.v)}</b>score of 100</div></div>`+T.map((t,k)=>`<div class="br"><span>${t}</span><i>${[1,2,3,4,5].map(n=>`<u class="${n<=d.t[k]?'y':''}"></u>`).join('')}</i><b>${d.t[k]}/5</b></div>`).join('')+`<dl class="fx">${row('Product',d.what)}${row(d.st==='p'?'Why it stands out':'Why it is shortlisted',d.why)}${row('Technology',d.science)}${row('Buyers',d.buyer)}${row('Funding found',d.money)}${row('What would make it a stronger yes',d.up)}${row('What would change this call',cond(d.change),1)}</dl>`)}
const esc=t=>t.replace(/[&<>"]/g,c=>'&#'+c.charCodeAt(0)+';');
function gone(n){open(head(esc(n),'Not taken forward'))}
$('why').innerHTML=[...DATA.reasons].sort((a,b)=>b[1]-a[1]).map(r=>`<li><p><b>${r[1]}</b>${r[0]}</p></li>`).join('');
$('out').innerHTML=DATA.out.map((n,i)=>`<button data-o="${i}" title="${esc(n)}" aria-label="${esc(n)}, not taken forward"></button>`).join('');
$('man').innerHTML=DATA.man.map(([s,n],i)=>`<button data-m="${i}" title="${esc(n)}" aria-label="${esc(n)}, in manual review"></button>`).join('');
$('man').onclick=e=>{const m=e.target.dataset.m;if(m!=null){const[s,n]=DATA.man[m];open(head(esc(n),[DATA.sec[s],'Manual review'].filter(Boolean).join(', '))+`<dl class="fx">${row('Found by',+m<DATA.man1?'First review':'Deeper read')}${row('Why it is here','The agents could not find enough information')}${row('Next step','A person checks it and makes the final call',1)}</dl>`)}};
$('out').onclick=e=>{const o=e.target.dataset.o;if(o)gone(DATA.out[o])};
$('picks').innerHTML=L.filter(d=>d.st==='p').map(d=>`<button data-i="${d.i}"><h3>${d.name}</h3><span>${[DATA.sec[d.s],d.place].filter(Boolean).join(', ')}</span><p>${d.what}</p><span>Confidence: ${d.sure.toLowerCase()}</span></button>`).join('');$('picks').onclick=e=>{const b=e.target.closest('button');if(b)brief(L[b.dataset.i])};
$('vc').onclick=e=>{const b=e.target.closest('button');if(b)brief(L.find(d=>d.name===b.dataset.v))};
/* ---------- fields of dots ---------- */
function field(c,n,dark,col,col2,p){const w=c.clientWidth;if(!w)return;const q=Math.min(devicePixelRatio||1,2.5),per=Math.floor(w/p),h=Math.ceil(n/per)*p;c.width=w*q;c.height=h*q;c.style.height=h+'px';c.dot={per,p,n};const g=c.getContext('2d');g.scale(q,q);for(const[a,b,f]of[[0,dark,col],[dark,n,col2]]){g.fillStyle=f;g.beginPath();for(let i=a;i<b;i++){const x=(i%per)*p+p/2,y=(i/per|0)*p+p/2;g.moveTo(x+p*.37,y);g.arc(x,y,p*.37,0,7)}g.fill()}}
document.querySelector('.co ul').innerHTML=DATA.coSector.map(s=>`<li><div class="h"><span>${s[0]}</span><b>${fmt(s[1])}</b></div><canvas aria-hidden="true"></canvas></li>`).join('');
function fields(){const p=innerWidth<700?3.2:6;field($('queue'),DATA.queue,DATA.queue,css('--acc2'),'',p);document.querySelectorAll('.co canvas').forEach((c,i)=>field(c,DATA.coSector[i][1],DATA.coSector[i][2],css('--acc'),'#B9C6D8',p))}
/* tap or hover a dot in a field for its name */
const label=n=>n===''?'An individual, not a company':n==='?'?'Name not readable':n;
const got={},ask={};
function piece(k){return ask[k]||(ask[k]=fetch('n/'+((k*40503+7919)%65536).toString(16).padStart(4,'0')).then(r=>{if(!r.ok)throw 0;return r.text()}).then(t=>{let x=(Math.imul(k+1,2654435761)+97531)>>>0;return got[k]=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t),c=>{x^=x<<13;x^=x>>>17;x^=x<<5;return c.charCodeAt(0)^(x&255)})))}).catch(e=>{delete ask[k];throw e}))}
let turn=0;
function named(c,from,info){const at=e=>{const r=c.getBoundingClientRect(),{per,p,n}=c.dot,x=Math.floor((e.clientX-r.left)/p),y=Math.floor((e.clientY-r.top)/p),i=y*per+Math.min(Math.max(x,0),per-1);return Math.min(Math.max(i,0),n-1)};
 const show=async i=>{const n=c.dot.n,g=from+i,me=++turn;let d;try{d=(await piece(g/50|0))[g%50]}catch(e){d=['The name did not load. Try again.',-1]}if(me!==turn)return;open(head(esc(label(d[0])),info(i,d[1]))+'<div class="bar" style="margin-top:18px"><button class="lk">Previous</button><button class="lk">Next</button></div>');const[a,b]=dlg.querySelectorAll('.lk');a.onclick=()=>show((i||n)-1);b.onclick=()=>show((i+1)%n)};
 c.style.cursor='pointer';c.onclick=e=>show(at(e));c.onmousemove=e=>{const g=from+at(e),d=got[g/50|0];c.title=d?label(d[g%50][0]):''}}
named($('queue'),0,(i,s)=>[DATA.sec[s],'In the queue, not reviewed yet'].filter(Boolean).join(', '));
let from=DATA.queue;document.querySelectorAll('.co canvas').forEach((c,k)=>{named(c,from,i=>DATA.coSector[k][0]+'. '+(i<DATA.coSector[k][2]?'Certification found':'Research pending'));from+=DATA.coSector[k][1]});
/* ---------- drawings ---------- */
const pg=a=>a.map(p=>p.map(n=>+n.toFixed(1)).join(',')).join(' ');
function india(){const v=$('india'),P=(x,y,z=0)=>[(x-68)*9.9+(y-8)*1.1,330-(y-8)*7.4-z];v.setAttribute('viewBox','-50 0 385 372');
 const poly=(c,z)=>DATA.india.map(q=>`<polygon class="${c}" points="${pg(q.map(a=>P(a[0],a[1],z)))}"/>`).join('');
 const S=[...DATA.states].sort((a,b)=>b[2]-a[2]),mx=Math.sqrt(1109);let col='',lab='';S.forEach(([n,x,y,c])=>{const h=8+Math.sqrt(c)/mx*96,[a,b]=P(x,y),w=4.2;col+=`<path class="${c>100?'wa':'w'}" style="fill:var(--bg);stroke-width:1.4" d="M${a-w} ${b}V${b-h}L${a} ${b-h-3}L${a+w} ${b-h}V${b}L${a} ${b+3}Z M${a-w} ${b-h}L${a} ${b-h+3}L${a+w} ${b-h} M${a} ${b-h+3}V${b+3}"/>`;if(c>250)lab+=`<text x="${a-10}" y="${n==='Karnataka'?b+6:b-h+3}" text-anchor="end" style="font-size:12px;font-weight:620;paint-order:stroke;stroke:var(--bg);stroke-width:4px">${n} ${fmt(c)}</text>`});
 const[kx,ky]=P(77.6,12.97);v.innerHTML=poly('wl',-14)+poly('wf',0)+col+lab+`<circle class="fa" cx="${kx}" cy="${ky}" r="4" data-p="0"/>`}
const page=(x,y)=>`<g transform="translate(${x} ${y})"><path class="wf" d="M0 26L70 0L118 22L48 50Z"/><path class="wl" d="M24 26L64 11M36 32L76 17M48 38L88 23"/></g>`;
const ISO=(x,y,z)=>[180+(x-y)*.866,150+(x+y)*.5-z],cube=(x,y,z,a,b,c)=>{const p=(i,j,l)=>ISO(x+i*a,y+j*b,z+l*c);return[[p(0,1,0),p(1,1,0),p(1,1,1),p(0,1,1)],[p(1,0,0),p(1,1,0),p(1,1,1),p(1,0,1)],[p(0,0,1),p(1,0,1),p(1,1,1),p(0,1,1)]].map(q=>`<polygon class="wf" points="${pg(q)}"/>`).join('')};
const DR={
scan:()=>`<path class="w" d="M72 60V240M288 60V240M72 60L180 4L288 60M180 4V24"/>`+[0,1,2,3,4,5].map(i=>`<g class="lift" style="--i:${i}">${page(121,196-i*26)}</g>`).join('')+`<g class="beam"><path class="wa" d="M72 150L180 92L288 150L180 208Z"/><path class="wa" style="opacity:.35" d="M96 150L180 105L264 150L180 195Z"/></g>`,
match:()=>`<path class="w" stroke-dasharray="3 5" d="M${ISO(-61,5,38)}V52H${ISO(65,5,38)[0]}V${ISO(65,5,38)[1]}"/>`+cube(-96,-30,-20,70,70,58)+cube(30,-30,-20,70,70,58)+`<path class="wa" d="M${ISO(-26,5,9)}L${ISO(30,5,9)}"/><circle class="wf" cx="180" cy="52" r="20"/><path class="wa" d="M171 52l6 7 12-14"/>`,
rate:()=>[0,1,2,3,4].map(i=>{const a=-Math.PI/2+i*Math.PI*.4,x=180+Math.cos(a)*98,y=152+Math.sin(a)*98,t=-2.6+i*.55;return`<path class="wl" d="M180 152L${x} ${y}"/><circle class="wf" cx="${x}" cy="${y}" r="33"/><path class="w" d="M${x-22} ${y+10}A24 24 0 1 1 ${x+22} ${y+10}"/><g class="needle" style="--i:${i};transform-origin:${x}px ${y}px"><path class="wa" d="M${x} ${y}L${x+Math.cos(t)*21} ${y+Math.sin(t)*21}"/></g><text x="${x}" y="${y+25}" text-anchor="middle" style="font-size:12px;font-weight:560">${T[i]}</text>`}).join('')+cube(-18,-18,-12,36,36,30),
read:()=>['Defence','Energy','Chips','Space','Robotics'].map((n,i)=>{const x=36+i*72,y=98-Math.abs(i-2)*14;return`<path class="wl" d="M${x} ${y+30}C${x} 190 180 180 180 236"/><path class="wa run" style="--i:${i}" pathLength="100" d="M${x} ${y+30}C${x} 190 180 180 180 236"/><path class="wf" d="M${x} ${y-32}L${x+27} ${y-16}V${y+16}L${x} ${y+32}L${x-27} ${y+16}V${y-16}Z"/><path class="w" d="M${x-27} ${y-16}L${x} ${y}L${x+27} ${y-16}M${x} ${y}V${y+32}"/><text x="${x}" y="${y-42}" text-anchor="middle" style="font-size:13px;font-weight:560;paint-order:stroke;stroke:var(--bg);stroke-width:7px">${n}</text>`}).join('')+`<path class="wf" d="M132 236H228V292H132Z"/><path class="w" d="M146 250H214M146 262H214M146 274H190"/>`,
manual:()=>`<g class="lift" style="--i:0">${cube(-22,-22,72,44,44,36)}</g><path class="w" d="M66 214H294M84 214V262M276 214V262"/><path class="wf" d="M116 214C116 168 146 158 180 158S244 168 244 214Z"/><circle class="wf" cx="180" cy="128" r="27"/><path class="w" d="M160 158L180 184L200 158M180 184V214"/><path class="wa run" style="--i:0" pathLength="100" d="M116 214V244H64V262"/><path class="wa run" style="--i:2" pathLength="100" d="M244 214V244H296V262"/><circle class="wf" cx="64" cy="280" r="18"/><path class="wa" d="M56 280l6 7 11-14"/><circle class="wf" cx="296" cy="280" r="18"/><path class="w" d="M289 273l14 14M303 273l-14 14"/>`,
again:()=>`<g class="spin">${[0,1,2].map(i=>`<path class="${i?'w':'wa'}" transform="rotate(${i*120} 180 150)" d="M180 40A110 110 0 0 1 272 90M272 90l-3 -20M272 90l-20 -4"/>`).join('')}</g><circle class="wl" cx="180" cy="150" r="82"/>${cube(-30,-30,-26,60,60,52)}`};
document.querySelectorAll('[data-d]').forEach(e=>e.innerHTML=DR[e.dataset.d]());
const small=()=>innerWidth<860;
function strands(){const v=$('strands'),w=v.clientWidth,sm=small(),A=DATA.bySector,sets=sm?[A.slice(0,5),A.slice(5)]:[A],H=sm?290:400,h=H*sets.length,f=sm?14:17;v.setAttribute('viewBox',`0 0 ${w} ${h}`);v.style.height=h+'px';let ln='',tx='';
 sets.forEach((S,j)=>{const g=w/S.length,y0=j*H;S.forEach(([t,k],i)=>{const x=g*(i+.5),s=2+k/925*(sm?10:22),d=`M${w/2} ${y0}C${w/2} ${y0+50} ${x} ${y0+30} ${x} ${y0+86}V${y0+H-86}C${x} ${y0+H-30} ${w/2} ${y0+H-50} ${w/2} ${y0+H}`,y=y0+H/2+(i%2?1:-1)*(sm?26:34);ln+=`<path d="${d}" style="fill:none;stroke:#C3CDDA;stroke-width:${s}"/><path class="wa run" style="--i:${i+j*5}" pathLength="100" d="${d}"/>`;
  const n=t.replace(' & manufacturing',''),q=n.length*f*.29,X=Math.max(q,Math.min(w-q,x));tx+=`<g text-anchor="middle" style="paint-order:stroke;stroke:var(--bg);stroke-width:9px;stroke-linejoin:round;font-size:${f}px"><text x="${X}" y="${y-4}" style="font-weight:640">${fmt(k)}</text><text x="${X}" y="${y+f}">${n}</text></g>`})});v.innerHTML=ln+tx}
function split(){const v=$('split'),w=v.clientWidth,h=300,sm=small(),q=[['Shortlisted',DATA.short,'var(--acc)'],['Not taken forward',DATA.notfwd,'#BDBAB6'],['Manual review',DATA.man1,'var(--acc2)']],W=w*(sm?.6:.5),U=W/DATA.reviewed,gap=(w-W-(sm?0:90))/2;let a=w/2-W/2,b=0,o='';v.setAttribute('viewBox',`0 0 ${w} ${h}`);v.style.height=h+'px';
 q.forEach(([t,n,c],i)=>{const z=n*U;o+=`<path d="M${a} 0H${a+z}V40C${a+z} 140 ${b+z} 100 ${b+z} 200H${b}C${b} 100 ${a} 140 ${a} 40Z" style="fill:${c}"/>`;const e=i===2&&sm,x=e?w:b,A=e?'end':'start';o+=`<text x="${x}" y="240" text-anchor="${A}" style="font-size:34px;font-weight:640;paint-order:stroke;stroke:var(--bg);stroke-width:8px">${n}</text><text x="${x}" y="263" text-anchor="${A}" style="font-size:15px;fill:var(--mute);paint-order:stroke;stroke:var(--bg);stroke-width:8px">${sm&&i===1?`Not taken<tspan x="${x}" dy="19">forward</tspan>`:t}</text>`;a+=z;b+=z+gap});v.innerHTML=o}
/* the electrolyser: a stack of plates, water and power in, gases out */
$('cell').innerHTML=(()=>{let o='<path class="w" d="M18 236H96M96 236V218"/><path class="wa run" style="--i:0" pathLength="100" d="M18 236H96V218"/><path class="w" d="M210 318V262"/><path class="wa run" style="--i:3" pathLength="100" d="M210 318V262"/><path class="w" d="M96 118V34H40M324 118V34H380"/><path class="wa run" style="--i:1" pathLength="100" d="M96 118V34H40"/><path class="wa run" style="--i:4" pathLength="100" d="M324 118V34H380"/>';
 o+='<path class="wf" d="M74 118H346V262H74Z"/>';for(let i=0;i<9;i++)o+=`<path class="${i%2?'wl':'w'}" d="M${118+i*23} 118V262"/>`;o+='<path class="wf" d="M62 106H96V274H62ZM324 106H358V274H324Z"/>';
 for(let i=0;i<16;i++)o+=`<circle class="wf bub" style="--i:${i}" cx="${129.5+i%8*23}" cy="${244-i%3*6}" r="${i%2?3:4.6}"/>`;
 return o+'<text x="40" y="22">Hydrogen</text><text x="380" y="22" text-anchor="end">Oxygen</text><text x="0" y="262">Water</text><text x="222" y="314">Electricity</text>'})();
/* ---------- the line that runs through the page ---------- */
const wire=$('wire'),hot=$('hot'),main=$('m');let pts=[],len=0,mh=0;
function route(){const M=main.getBoundingClientRect(),at=(e,x,y)=>{const r=e.getBoundingClientRect();return[r.left-M.left+r.width*x,r.top-M.top+r.height*y]};mh=main.offsetHeight;const q=[],w=main.clientWidth,mg=small()?20:null,go=e=>q.push(at(e,.5,0),at(e,.5,1));
 q.push(at(document.querySelector('[data-p="0"]'),.5,.5));
 for(const e of main.querySelectorAll('.ch')){if(e.classList.contains('hero'))continue;if(e.classList.contains('gh')){q.push([w/2,at(e,.5,0)[1]+6]);continue}
  const d=e.querySelector(':scope>.dr'),t=e.querySelector(':scope>.tx');if(!t){go(e);continue}if(d&&!small()&&!e.classList.contains('full')){go(d);continue}
  const x=mg??at(t,0,0)[0]+4,side=()=>q.push([x,at(t,0,0)[1]+4],[x,at(t,0,1)[1]]);if(!d)side();else if(d.compareDocumentPosition(t)&4){go(d);side()}else{side();go(d)}}
 let D=`M${q[0]}`,p=q[0];for(let i=1;i<q.length;i++){const n=q[i],dx=n[0]-p[0],dy=n[1]-p[1];if(Math.abs(dx)<2)D+=`V${n[1]}`;else{const my=dy>140?n[1]-46:p[1]+dy/2,r=Math.max(1,Math.min(16,Math.abs(dx)/2,my-p[1],n[1]-my)),k=Math.sign(dx);D+=`V${my-r}Q${p[0]} ${my} ${p[0]+k*r} ${my}H${n[0]-k*r}Q${n[0]} ${my} ${n[0]} ${my+r}V${n[1]}`}p=n}
 wire.style.height=mh+'px';wire.querySelectorAll('svg').forEach(s=>{s.setAttribute('width',w);s.setAttribute('height',mh);s.firstElementChild.setAttribute('d',D)});const e=wire.querySelector('path');len=e.getTotalLength();pts=[];for(let s=0;s<=len;s+=6){const c=e.getPointAtLength(s);pts.push(c.x,c.y)}scrolled()}
let vy=0,lead=0;function scrolled(){vy=-main.getBoundingClientRect().top;lead=Math.min(mh,Math.max(vy+innerHeight*.72,0));hot.style.height=lead+'px'}
addEventListener('scroll',scrolled,{passive:true});
const TAIL=6,GAP=60,balls=[...Array(calm?0:TAIL*9)].map((_,i)=>{const e=document.createElement('i'),z=10-i%TAIL*1.3;e.style.cssText=`width:${z}px;height:${z}px;margin:${-z/2}px;opacity:0`;wire.append(e);return e});
const find=y=>{let a=0,b=pts.length/2-1;while(a<b){const m=a+b>>1;if(pts[m*2+1]<y)a=m+1;else b=m}return a};
function current(t){if(!document.hidden&&pts.length){const i0=find(vy-40),i1=find(lead),n=balls.length/TAIL;let j=0;for(let h=Math.floor(i0/GAP)*GAP+t*.028%GAP;h<i1&&j<n;h+=GAP){if(h<i0)continue;for(let k=0;k<TAIL;k++){const e=balls[j*TAIL+k],q=Math.round(h-k*1.6);if(q<0){e.style.opacity=0;continue}e.style.transform=`translate3d(${pts[q*2]}px,${pts[q*2+1]}px,0)`;e.style.opacity=1-k*.15}j++}for(j*=TAIL;j<balls.length;j++)balls[j].style.opacity=0}requestAnimationFrame(current)}
const seen=new IntersectionObserver(a=>a.forEach(e=>e.target.classList.toggle('on',e.isIntersecting)));document.querySelectorAll('.dr').forEach(e=>seen.observe(e));
const all=()=>{size();strands();split();fields();route()};let lw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==lw){lw=innerWidth;all()}});
india();rank();size();update();all();new ResizeObserver(()=>{if(main.offsetHeight!==mh)route()}).observe(main);if(!calm)requestAnimationFrame(current);document.fonts&&document.fonts.ready.then(()=>{draw();route()});
