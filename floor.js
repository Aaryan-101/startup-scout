/* The pixel office. In its own function so its names never clash with flow.js. */
(()=>{
/* Scout HQ: a small pixel world. Crates are real shortlisted startups, mixed so that neighbours come from different sectors. */
{
const $=s=>document.querySelector(s),cv=$('#world'),g=cv.getContext('2d'),fmt=n=>n.toLocaleString('en-IN'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const SN=DATA.bySector.map(s=>s[0]),SI=SN.map(n=>DATA.sec.indexOf(n)),short=n=>n.replace('Materials & manufacturing','Materials'),ST=DATA.bySector.map(s=>[s[1]]),D={top:L.filter(d=>d.name&&!d.off).sort((a,b)=>a.rec-b.rec).map(d=>({d,3:DATA.sec[d.s],6:Math.round(d.v),7:d.t}))};
{const n={},c={},f={};D.top=D.top.filter(t=>(f[t[3]]=(f[t[3]]||0)+1)<=4);D.top.forEach(t=>n[t[3]]=(n[t[3]]||0)+1);D.top.forEach(t=>{c[t[3]]=(c[t[3]]||0)+1;t.o=(c[t[3]]-.5)/n[t[3]]});D.top.sort((a,b)=>a.o-b.o);const u=()=>({d:null,3:null,6:'?',7:[0,0,0,0,0]});for(let i=3;i<D.top.length;i+=6)D.top.splice(i,0,u())}
const col=n=>n===10?'#eceae9':SECT[n];
const cast=(skin,hair,top,pants,acc,ac)=>({skin,hair,top,pants,acc,ac});
const SKIN=['#e8b083','#c98a5e','#a86b45','#f0c39a','#8a5538'];
const TEAM={scan:cast(SKIN[1],'#2e2233','#e07a3a','#3e4a6e','hat vest','#ffc93d'),match:cast(SKIN[0],'#4a2a2c','#f3efe4','#4d3a5e','glass bun tie','#c8415d'),rate:cast(SKIN[2],'#241c2e','#eef0f6','#38506e','coat glass beard','#4aa3a0'),brief:cast(SKIN[3],'#7d3b2c','#7a4aa0','#2f3352','long cap','#d2455f')};
const CREW=[cast(SKIN[1],'#2b2033',SECT[0],'#e9e4d6','lamp','#fff'),cast(SKIN[0],'#33233a',SECT[1],'#33304f','phones','#ffd35a'),cast(SKIN[2],'#2a1c2c',SECT[2],'#f3efe4','long coat','#fff'),cast(SKIN[3],'#5a3a2a',SECT[3],'#4c5638','cap','#59693f'),cast(SKIN[4],'#241a28',SECT[4],'#3d4668','afro','#fff'),cast(SKIN[1],'#30212c',SECT[5],'#3a3550','hat','#f3efe4'),cast(SKIN[2],'#33241f',SECT[6],'#6b4238','turban beard','#d8643c'),cast(SKIN[0],'#8a3f6a',SECT[7],'#2f3352','glass','#fff'),cast(SKIN[4],'#2c2030',SECT[8],'#6b4f3a','bun','#fff'),cast(SKIN[3],'#d9d2e6',SECT[9],'#3a2f5a','long glass','#fff')];
const PERSON=cast(SKIN[1],'#1f1a26','#f6f5f4','#0a1e3c','tie','#0C3C7C');
let port,W,H,OX,OY,RH,LANE,AX,bg,Z=2,bays=[],crates=[],men=[],T=0,next=0,sel=null,pops=[],sparks=[],cat={x:0,y:0},S=2,glow,SC,BR,RT,pal,MR,ALL=[];
const PATH=[[13,93],[187,93],[187,149],[34,149]],LEN=[174,56,153],TOT=383,S1=92,S2=306;
const at=s=>{for(let i=0;i<3;i++){if(s<=LEN[i]||i===2){const a=PATH[i],b=PATH[i+1],u=Math.min(1,s/LEN[i]);return[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,i]}s-=LEN[i]}};
function layout(){port=innerWidth<760;if(port){W=208;H=446;OX=0;OY=194;RH=41;LANE=182;AX=104}else{W=440;H=248;OX=226;OY=60;RH=34;LANE=172;AX=333}
 bays=SN.map((n,k)=>{const l=k%2===0,row=k>>1,y=OY+row*RH+(!port&&row>2?17:0);return{k,l,x:l?OX+3:OX+123,y,w:port?82:88,h:RH-2,home:[l?OX+80:OX+130,y+RH-6]}});if(port)bays.forEach(b=>{b.x=b.l?3:123;b.home=[b.l?79:129,b.y+RH-7]});else bays.forEach(b=>b.w=88);
 men=CREW.map((o,k)=>({o,k,x:bays[k].home[0],y:bays[k].home[1],dir:'f',fr:8,ph:0,v:0,path:[],has:null,job:null,w:k%4,act:0,sp:74+k%3*6}));MR=port?{k:10,l:true,x:3,y:401,w:202,h:41,home:[79,434]}:{k:10,l:true,x:16,y:193,w:102,h:49,home:[104,234],ax:[126,126]};ALL=[...bays,MR];men.push({o:PERSON,k:10,x:MR.home[0],y:MR.home[1],dir:'f',fr:8,ph:0,v:0,path:[],has:null,job:null,w:0,act:0,sp:78});cat={x:port?66:146,y:port?178:240};
 ALL.forEach(b=>{const base=b.y+b.h-3,cx=b.l?b.x+25:b.x+b.w-67,a=[];for(let row=0;row<2;row++)for(let lv=0;lv<(row?2:port?3:2);lv++)for(let q=0;q<4;q++)a.push([Math.round(cx+q*10.5+(lv%2?1:0)),base-18+row*7-lv*8,base-8+row*7+lv*.01+q*.001,lv,base-8+row*7]);b.n=b===MR?6:Math.min(a.length-4,Math.max(1,Math.ceil(ST[b.k][0]/(port?60:78))));b.slots=a;b.top=null;b.hit=1;b.base=base;b.spot=[b.l?b.x+30:b.x+b.w-30,base+2]});
 crates=[];pal={n:5,y:0};SC={o:TEAM.scan,x:46,y:135,dir:'r',fr:8,ph:0,v:0,path:[],has:null,job:null,w:0,sp:46};BR=port?{x:126,y:185,at:[98,182],dir:'r',to:'l',dx:142,dy:186}:{x:178,y:206,at:[178,183],dir:'f',to:'b',dx:172,dy:215};BR.w=0;RT={hop:0};
 bg=C2(W,H);paint(bg.getContext('2d'));lamps();fit();labels()}
function fit(){Z=cv.parentNode.clientWidth/W;S=Math.max(2,Math.min(3,Math.round(Z*Math.min(2,devicePixelRatio||1))));cv.width=W*S;cv.height=H*S;cv.style.height=H*Z+'px';$('#stage').style.setProperty('--z',Z)}
/* ---------- the building ---------- */
function paint(x){const{r,box,sh}=kit(x),wood=['#b8784f','#b0704a','#bd7f55','#aa6a45'],rnd=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5;return s-Math.floor(s)};
 r(0,0,W,H,'#241c38');
 for(let y=62;y<H;y+=8)for(let i=-1;i<W/32+1;i++){const o=(y/8|0)%2*16,q=i*32+o,c=wood[rnd(i,y)*4|0];r(q,y,32,8,c);r(q,y,32,1,lite(c,.12));r(q,y+7,32,1,'#8d5540');r(q+31,y,1,8,'#8d5540');if(rnd(i+9,y)>.6)r(q+6+rnd(y,i)*14,y+3,7,1,dark(c,.14))}
 /* warehouse floor */
 const wx=port?0:OX-10,wy=port?188:60;for(let y=wy;y<H;y+=16)for(let q=wx;q<W;q+=16){const c=rnd(q,y)>.5?'#5a5f80':'#565b7b';r(q,y,16,16,c);r(q,y,16,1,'#666c8f');r(q,y,1,16,'#666c8f');r(q,y+15,16,1,'#4a4e6c');if(rnd(q+3,y)>.8){r(q+5,y+6,3,1,'#4a4e6c');r(q+8,y+7,2,1,'#4a4e6c')}}
 for(let i=0;i<(port?W:H);i+=8){if(port){r(i,wy-3,4,3,'#f7c93e');r(i+4,wy-3,4,3,INK)}else if(60+i<H){r(wx-3,60+i,3,4,'#f7c93e');r(wx-3,64+i,3,4,INK)}}
 /* aisle and lane marks */
 const ax=port?92:AX-12;for(let y=wy+4;y<H;y+=12){r(ax,y,1,6,'#8d93b8');r(ax+24,y,1,6,'#8d93b8')}
 /* wall */
 for(let q=0;q<W;q++)r(q,0,1,46,'#2c5a63');for(let q=0;q<W;q+=12){r(q,20,1,26,'#28515a');r(q+1,20,1,26,'#356a72')}r(0,0,W,20,'#1d3a46');r(0,19,W,2,'#17303b');r(0,45,W,2,INK);r(0,47,W,13,'#7a4640');r(0,47,W,2,'#a9685a');for(let q=0;q<W;q+=16){r(q+2,51,12,7,'#6a3a3a');r(q+2,51,12,1,'#552e34')}r(0,60,W,2,INK);x.fillStyle='rgba(27,18,48,.3)';x.fillRect(0,62,W,4);
 const win=(q,w)=>{r(q-2,21,w+4,24,INK);r(q-1,22,w+2,22,'#d9a066');r(q,23,w,20,'#f7a35c');r(q,23,w,5,'#6a4c93');r(q,28,w,4,'#b8568e');r(q,32,w,4,'#ee7f6d');r(q,36,w,7,'#ffc071');for(let i=0;i<w;i+=5){const h=4+rnd(q,i)*9|0;r(q+i,43-h,5,h,'#43305f');if(rnd(i,q)>.3)r(q+i+1,43-h+2,1,1,'#ffe08a');if(rnd(i+2,q)>.4)r(q+i+3,43-h+4,1,1,'#ffe08a')}r(q+(w>>1),23,1,20,'#d9a066');r(q,32,w,1,'#d9a066');r(q-3,44,w+6,2,'#f3cf9a')};
 const wins=port?[[34,34],[150,34]]:[[44,40],[166,40],[256,40],[372,40]];wins.forEach(([q,w])=>{win(q,w);x.fillStyle='rgba(200,216,240,.14)';for(let i=0;i<34;i++)x.fillRect(q+6+i*.6,63+i,w,1)});
 /* India map on the wall, with shelf and trophy */
 const mx=port?82:104;box(mx,20,30,25,'#f3e6c4',{top:1,foot:1});["...##...................", "....####................", "....###.................", ".....##.................", "....####................", "...#####................", "...######.......###.....", ".###########.#.###......", "..############.###......", "##############.##.......", ".#############..#.......", ".###########............", "...#########............", "...########.............", "...######...............", "....####................", "....####................", ".....###................", ".....###................", ".....##.................", "......#................."].forEach((s,j)=>[...s].forEach((c,i)=>c==='#'&&r(mx+3+i,22+j,1,1,s[i-1]!=='#'?'#7cc48f':'#3f8f6b')));for(const[a,b]of[[6,17],[3,13],[6,6],[7,14]])r(mx+3+a,22+b,2,2,'#e8505b');
 const tx=port?119:216;box(tx,20,20,25,'#5a3540',{top:1});r(tx+2,38,16,2,'#a9685a');r(tx+6,24,8,2,'#ffe89a');r(tx+4,25,12,4,'#f2c14b');r(tx+6,26,8,6,'#f2c14b');r(tx+7,26,2,5,'#fff0a8');r(tx+9,32,2,3,'#c98a2e');r(tx+6,35,8,3,'#f2c14b');
 if(!port){box(304,22,26,20,'#8a5a3c',{top:1});for(const[a,b,c]of[[307,25,'#f7f0dc'],[315,24,'#ffd35a'],[322,27,'#9fe0f0'],[309,33,'#f5a3bd'],[318,34,'#f7f0dc']])r(a,b,6,6,c),r(a+2,b,1,1,'#e8505b')}
 /* bays */
 ALL.forEach(b=>{const s=col(b.k);r(b.x,b.y,b.w,b.h,dark(s,.62));r(b.x+1,b.y+1,b.w-2,b.h-2,mix('#5a5f80',s,.2));for(let i=0;i<b.w;i+=6)r(b.x+i,b.y+b.h-2,3,2,s);r(b.x,b.y,b.w,1,s);r(b.l?b.x:b.x+b.w-1,b.y,1,b.h,s)});
 /* rugs and lounge */
 /* vertical belt, seen from above */
 r(179,84,17,76,INK);r(180,85,15,74,'#8d8aa6');r(182,85,11,74,'#2d2942');sh(8,103,186,4);sh(28,159,168,4)}
function lamps(){glow=C2(W,H);const q0=glow.getContext('2d');q0.globalCompositeOperation='lighter';for(const[x,y]of port?[[54,64],[150,64],[104,206],[104,300]]:[[60,60],[150,60],[333,70],[333,176],[70,170]])for(let i=0;i<4;i++){q0.fillStyle='rgba(190,210,240,.035)';const R=64-i*14;for(let j=-R;j<R;j+=2){const w=Math.sqrt(R*R-j*j)|0;q0.fillRect(x-w,y+44+(j*.6|0),w*2,((j&2)?2:1))}}q0.globalCompositeOperation='source-over';}
function labels(){const e=$('#tags');e.innerHTML='';const add=(t,x,y,c,cls,fn,n)=>{const b=document.createElement('button');b.className='tag '+(cls||'');b.style.cssText=`left:${x*Z}px;top:${y*Z}px;--c:${c}`;b.textContent=t;if(n!=null){const s=document.createElement('b');s.textContent=n;b.prepend(s)}b.onclick=fn;e.append(b)};
 add('Manual review',MR.x,MR.y-3,'#eceae9','',()=>station('manual'),fmt(DATA.manual));bays.forEach(b=>add(short(SN[b.k]),b.l?b.x:b.x+b.w,b.y-3,SECT[b.k],b.l?'':'rt',()=>crew(b.k),fmt(ST[b.k][0])));
 add('Scan',37,51,'#eceae9','st',()=>station('scan'));add('Match',98,48,'#eceae9','st',()=>station('match'));add('Rate',142,101,'#eceae9','st',()=>station('rate'));add('Brief',port?160:200,port?158:186,'#eceae9','st',()=>station('brief'))}
/* ---------- moving parts ---------- */
const K=()=>kit(g);let k=K();
function belt(x0,x1,y,dirn){const{r}=k;r(x0,y-6,x1-x0,16,INK);r(x0+1,y-5,x1-x0-2,2,'#b9b6cf');r(x0+1,y-3,x1-x0-2,7,'#2d2942');r(x0+1,y+4,x1-x0-2,2,'#8d8aa6');r(x0+1,y+6,x1-x0-2,3,'#5d5a78');const o=((T*22*dirn)%10+10)%10;for(let i=x0-2+o;i<x1-3;i+=10)if(i>x0){r(i,y-3,2,7,'#463f63')}for(let i=x0+8;i<x1-4;i+=24){r(i,y+7,2,1,'#f7c93e')}for(let i=x0+5;i<x1-3;i+=30)r(i,y+10,4,5,INK),r(i+1,y+10,2,4,'#5d5a78')}
const px=v=>Math.round(v*S)/S,ease=u=>u*u*(3-2*u);
function man(o,x,y,dir,fr,pose){const flip=dir==='l',c=person(o,dir==='r'||flip?'s':dir,fr,pose||0);k.sh(px(x-6),px(y-2),12,4);g.save();g.translate(px(x),px(y));if(flip)g.scale(-1,1);g.drawImage(c,-10,-27);g.restore()}
const box1=(c,x,y)=>{g.drawImage(crate(c.k),px(x),px(y));if(c.page){k.r(0,0,0,0,INK);g.fillStyle=INK;g.fillRect(px(x)+2,px(y)+4,8,8);g.fillStyle='#fff';g.fillRect(px(x)+3,px(y)+5,6,6);g.fillStyle='#7E97B9';for(let i=0;i<3;i++)g.fillRect(px(x)+4,px(y)+6+i*2,i===2?2:4,1)}};
/* a crate over someone's head, rising from where it was picked up */
function held(m){if(!m.has)return;const h=m.has,u=ease(Math.min(1,m.lift??1)),b=m.fr<8&&m.fr%4>1?-1:0,tx=m.x-6,ty=m.y-35+b,a=m.from||[tx,ty];box1(h,a[0]+(tx-a[0])*u,a[1]+(ty-a[1])*u-Math.sin(u*Math.PI)*6)}
/* walking: speeds up, slows down before the last stop, steps match the distance covered */
function walk(m,dt){if(!m.path.length){m.v=0;m.fr=8;return false}let left=0,x=m.x,y=m.y;for(const[a,b]of m.path){left+=Math.hypot(a-x,b-y);x=a;y=b}m.v=Math.min(m.sp,m.v+260*dt,Math.sqrt(2*190*left)+5);let d=m.v*dt;m.ph+=d*.52;
 while(d>0&&m.path.length){const[p,q]=m.path[0],dx=p-m.x,dy=q-m.y,n=Math.hypot(dx,dy);if(n>.01&&m.path.length)m.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'f':'b');if(n<=d){m.x=p;m.y=q;d-=n;m.path.shift()}else{m.x+=dx/n*d;m.y+=dy/n*d;d=0}}
 m.fr=(m.ph|0)%8;return true}
function go(m,pts){m.path=pts}
const PC=['#fff','#9dbbe6','#c2d2ea','#fff','#ffd35a','#7aa5e2','#ffb63e','#c9f1ff','#eceae9','#d9fff8'];
function update(dt){T+=dt;
 /* scan agent: pallet to belt */
 const last=crates[crates.length-1];pal.y=Math.min(0,pal.y+dt*70);if(pal.y===0&&pal.fall){pal.fall=0;puff(68,134,'#f7e7c4')}
 if(!walk(SC,dt)){SC.w+=dt;if(SC.job==='lift'){SC.lift=SC.w/.35;if(SC.w>.4){SC.job='carry';go(SC,[[40,120],[19,119]])}}
  else if(SC.job==='carry'){SC.dir='b';if((!last||last.s>22)&&crates.length<10){const c=SC.has;c.arc={t:0,x:SC.x-6,y:SC.y-35};crates.push(c);SC.has=null;SC.job='back';SC.w=0}}
  else if(SC.job==='back'){if(SC.w>.3){SC.job=null;SC.w=0;go(SC,[[40,122],[46,135]])}}
  else{SC.dir='r';if(pal.n<1&&!pal.fall){pal.n=5;pal.y=-150;pal.fall=1}if(pal.n&&pal.y===0&&SC.w>.25){const t=D.top[next++%D.top.length];pal.n--;SC.has={t,k:-1,sec:t[3]===null?10:SN.indexOf(t[3]),s:3,w:0,st:0};SC.from=[62,113];SC.lift=0;SC.job='lift';SC.w=0}}}else SC.w=0;
 crates.forEach((c,i)=>{if(c.arc){c.arc.t+=dt*3;if(c.arc.t<1)return;c.arc=null}const lim=crates[i-1],max=lim?lim.s-15:TOT,stop=c.st===0?S1:c.st===1?S2:TOT;c.s=Math.max(c.s,Math.min(c.s+30*dt,stop,max));
  if(c.st===0&&c.s>=S1){c.w+=dt;if(c.w>1.5){c.k=-2;c.st=1;c.w=0;puff(S1+13,86,'#fff6d8');beep(330,.05)}}
  else if(c.st===1&&c.s>=S2){c.w+=dt;if(c.w>1.9){c.k=c.sec===10?-3:c.sec;c.st=2;c.w=0;RT.hop=c.sec===10?0:.5;pops.push({x:at(S2)[0],y:134,t:0,n:c.t[6],c:col(c.sec)});puff(at(S2)[0],140,col(c.sec));beep(660,.07);beep(880,.09,.08);const m=men[c.sec];(m.q=m.q||[]).push(c)}}});
 RT.hop=Math.max(0,RT.hop-dt);BR.w+=dt;BR.on=false;
 const line=men.filter(m=>m.job==='fetch').sort((a,b)=>crates.indexOf(a.q[0])-crates.indexOf(b.q[0]));
 men.forEach(m=>{const b=ALL[m.k],[ao,ai]=b.ax||[AX+6,AX-6],moving=walk(m,dt);m.pose=0;
  if(m.job==='lift'){m.w+=dt;m.lift=m.w/.4;m.dir='b';if(m.w>.45){m.job='out';go(m,b===MR?[[34,port?182:183],[ai,port?182:183]]:port?[[34,182],BR.at]:[[34,183],BR.at])}}
  else if(moving&&m.job!==null){}
  else if(m.job==='fetch'){const i=line.indexOf(m),x=34+i*15,c=m.q[0];if(Math.abs(m.x-x)>1)go(m,[[x,171]]);else{m.dir='b';if(!i&&c===crates[0]&&c.s>=TOT-1){crates.shift();m.q.shift();m.has=c;m.from=[at(TOT)[0]-6,at(TOT)[1]-10];m.lift=0;m.w=0;m.job='lift';beep(520,.05)}}}
  else if(m.job==='out'){m.job='brief';m.w=b===MR?9:0}
  else if(m.job==='brief'){m.w+=dt;m.dir=port?'r':'f';if(b!==MR){BR.on=true;BR.u=m.w/.45;BR.m=m;if(m.w>.45)m.has.page=1}if(m.w>.6){m.job='home';go(m,[[ai,BR.at[1]],[ai,b.home[1]],[b.home[0]+(b.l?-4:4),b.home[1]]])}}
  else if(m.job==='home'){m.job='toss';m.dir=b.l?'l':'r';m.w=0}
  else if(m.job==='toss'){m.w+=dt;m.pose=m.w>.2&&m.w<.6?1:0;if(m.w>.2&&m.has){m.fly={c:m.has,t:0,x:m.x-6,y:m.y-35};m.has=null}if(m.w>1){m.job=null;m.act=0;m.w=0;go(m,[b.home])}}
  else if(m.q&&m.q.length){m.job='fetch';m.pose=0;go(m,[[ao,m.y],[ao,port?182:171],[34+line.length*15,port?182:171]])}
  /* between crates: look after the sector's own machine */
  else if(!moving){m.w+=dt;if(m.act===0){m.dir='f';if(m.w>1.2+m.k%4*.7){m.act=1;m.w=0;go(m,[b.spot])}}
   else{m.dir=b.l?'l':'r';m.pose=2;m.fr=8+(m.w*(3+m.k%3)|0)%2;if(b!==MR&&(m.w*5|0)!==((m.w-dt)*5|0)){const q=m.k%2;sparks.push({x:(b.l?b.x+15:b.x+b.w-15)+Math.sin(T*9)*5,y:b.base-(q?14:20),vx:Math.sin(T*23)*16,vy:q?-26:-14,g:q?70:-8,t:0,c:PC[m.k]})}if(m.w>3+m.k%3){m.act=0;m.w=0;go(m,[b.home])}}}
  if(m.fly){m.fly.t+=dt*2.2;if(m.fly.t>=1){const q=b.slots[b.n];b.top=m.fly.c;b.hit=0;puff(q[0]+6,q[1]+10,'#f7e7c4');beep(180,.05);m.fly=null}}b.hit=Math.min(1,b.hit+dt*4)});
 pops.forEach(p=>p.t+=dt);pops=pops.filter(p=>p.t<1.6);sparks.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=(p.g??60)*dt;p.t+=dt});sparks=sparks.filter(p=>p.t<.6)}
function puff(x,y,c){for(let i=0;i<9;i++)sparks.push({x,y,vx:Math.cos(i*.7)*(18+i*3),vy:-20-Math.sin(i*1.9)*22,t:0,c})}
const DIG={0:'757',1:'262',2:'6x'};const FONT=['111101101101111','010110010010111','111001111100111','111001111001111','101101111001001','111100111001111','111100111101111','111001001001001','111101111101111','111101111001111'];
FONT['?']='111001011000010';const num=(n,x,y,c,s=2)=>{[...String(n)].forEach((d,i)=>[...FONT[d]].forEach((b,j)=>b==='1'&&k.r(x+i*4*s+j%3*s,y+(j/3|0)*s,s,s,c)))};
/* the person's desk: lamp, papers, magnifier */
const desk=({r,box},x,y,t)=>{box(x,y-13,21,13,'#a9684a',{top:4});r(x+3,y-14,8,3,'#fffaf0');r(x+5,y-15,8,2,'#d8d0c0');r(x+16,y-27,2,14,INK);r(x+9,y-29,10,4,INK);r(x+10,y-28,8,2,'#f2c14b');g.fillStyle='rgba(236,234,233,.22)';for(let i=0;i<11;i++)g.fillRect(x+10-i*.5,y-25+i,7+i,1);const s=Math.round(Math.sin(t*1.4)*2);r(x+4+s,y-19,5,5,INK);r(x+5+s,y-18,3,3,'#c9f1ff');r(x+8+s,y-15,3,2,INK)};
function render(){const{r,box,sh}=k,L=[];g.setTransform(S,0,0,S,0,0);g.imageSmoothingEnabled=false;g.drawImage(bg,0,0);const add=(y,f)=>L.push([y,f]);
 /* vertical belt motion */
 for(let i=(T*22)%10;i<72;i+=10)r(182,86+i,11,2,'#463f63');
 add(104,()=>belt(8,196,93,1));add(160,()=>belt(28,196,149,-1));
 /* intake: hatch, scanner arch */
 add(90,()=>{box(3,62,22,26,'#6b6f92');r(6,66,16,18,INK);r(7,67,14,17,'#171226');for(let i=0;i<3;i++)r(7+i*5,67,4,8+(Math.sin(T*6+i)>.3?1:0),'#8f5b52')});
 add(105,()=>{box(38,72,6,34,'#3f7f8c');box(58,72,6,34,'#3f7f8c');const a=.3+.18*Math.sin(T*7);g.fillStyle=`rgba(120,245,255,${a})`;g.fillRect(44,80,14,22);r(44,80+((T*30)%22),14,1,'#e2ffff');box(36,66,30,10,'#4e9aa6');r(40,69,4,3,(T*3|0)%2?'#6cf0a8':'#2c5a50');r(46,69,16,3,'#17303b');r(46+((T*14)%13),69,3,3,'#7ff0ff')});
 add(136,()=>{const n=pal.n,y=134+pal.y;sh(54,133,30,4);r(54,133,28,4,INK);r(55,133,26,2,'#a9684a');if(pal.y<0){r(67,0,1,Math.max(0,y-30),INK);r(56,y-24,24,2,INK)}for(let i=0;i<n;i++)g.drawImage(crate(-1),i<2?56+i*13:i<4?57+(i-2)*12:63,px(y-13-(i<2?0:i<4?9:18)))});
 add(SC.y,()=>{man(SC.o,SC.x,SC.y,SC.dir,SC.fr,SC.has?1:0);held(SC)});
 /* match: agent behind the belt with lens and stamp */
 const m1=crates.find(c=>c.st===0&&c.s>=S1-1);add(88,()=>{man(TEAM.match,S1+13+(m1&&m1.w<.95?Math.round(Math.sin(m1.w*8)*2):0),89-(m1&&m1.w>1.1&&m1.w<1.3?0:1),'f',8+(m1?(T*6|0)%2:0),m1?2:0);box(S1+24,64,22,22,'#e2dccb');r(S1+26,67,18,12,INK);r(S1+27,68,16,10,'#1c4a44');for(let i=0;i<4;i++)r(S1+28,69+i*2.2,m1?3+((T*9+i*5)%11):5+i*2,1,'#6cf0a8');r(S1+32,86,6,3,INK)});
 if(m1)add(110,()=>{const q=m1.w;if(q<.95){const x=S1+9+Math.round(Math.sin(q*8)*4);r(x,78,9,9,INK);r(x+1,77,7,11,INK);r(x+1,79,7,7,'#c9f1ff');r(x+2,80,2,2,'#fff');r(x+7,87,3,2,INK);r(x+9,88,3,3,'#8a4a3a')}else{const y=68+Math.min(1,(q-.95)*4)*10-(q>1.25?(q-1.25)*30:0);r(S1+9,y,8,3,INK);r(S1+11,y-6,4,7,INK);r(S1+12,y-5,2,5,'#c8415d');r(S1+10,y+1,6,2,'#f7f0dc')}});
 /* rate: big screen with the five test bars */
 const rx=at(S2)[0],m2=crates.find(c=>c.st===1&&c.s>=S2-1);add(144,()=>{man(TEAM.rate,rx-16,145-Math.sin(RT.hop*2*Math.PI)*5*(RT.hop>0),m2?'r':'f',8+(m2?(T*7|0)%2:0),RT.hop>0?1:m2?2:0);box(rx+10,112,38,28,'#6b6785');r(rx+13,115,32,20,INK);r(rx+14,116,30,18,'#1d2a4d');for(let i=0;i<5;i++){const v=m2?m2.t[7][i]*Math.min(1,Math.max(0,m2.w*1.5-i*.3)):0;r(rx+16+i*6,132-15,4,15,'#2c3d69');r(rx+16+i*6,132-v*3,4,v*3,SECT[[4,3,2,7,5][i]])}if(m2&&m2.sec===10&&m2.w>.5)num('?',rx+26,120,'#fff');r(rx+14,116,30,1,'rgba(255,255,255,.2)');r(rx+25,140,8,4,INK)});
 crates.forEach(c=>{const p=at(c.s);let x=p[0]-6,y=p[1]-10,z=p[2]===1?150+p[1]/100:p[1]+12.5;if(c.arc){const u=Math.min(1,c.arc.t);x=c.arc.x+(x-c.arc.x)*u;y=c.arc.y+(y-c.arc.y)*u-Math.sin(u*Math.PI)*8;z=130}const hit=c.st===0&&c.w>1.15&&c.w<1.3?1:0;add(z,()=>box1(c,x+(c.w>0?Math.sin(c.w*20)*.5:0),y+hit))});
 /* pick-up table end stop */
 add(161,()=>{box(20,142,8,19,'#f7c93e');r(21,147,6,3,INK);r(21,153,6,3,INK)});
 /* brief desk */
 const bx=BR.dx,by=BR.dy;add(BR.y,()=>man(TEAM.brief,BR.x,BR.y,BR.on?BR.to:BR.dir,8+(BR.on?0:(T*7|0)%2),2));if(BR.on&&BR.u<1)add(300,()=>{const u=ease(BR.u),m=BR.m,x=BR.x+(m.x-BR.x)*u-3,y=BR.y-14+(m.y-30-BR.y+14)*u-Math.sin(u*Math.PI)*6;g.fillStyle=INK;g.fillRect(px(x)-1,px(y)-1,8,9);g.fillStyle='#fff';g.fillRect(px(x),px(y),6,7)});add(by,()=>{sh(bx-6,by-1,40);box(bx-6,by-15,40,15,'#a9684a',{top:5});r(bx-4,by-7,12,5,'#8a5038');box(bx+15,by-20,16,9,'#4e9aa6',{top:2});r(bx+18,by-22-((T*4)%5),10,5+((T*4)%5),'#fffaf0');r(bx+20,by-20,6,1,'#8d8aa6');r(bx-2,by-13,13,2,INK);r(bx-1+((T*13|0)%5)*2,by-13,1,1,'#fff')});
 /* bays */
 ALL.forEach(b=>{const base=b.y+b.h-3,px=b.l?b.x+3:b.x+b.w-23;add(base-1,()=>{sh(px,base-2,20,4);(b===MR?desk:PROP[b.k])(k,px,base,calm?1:T+b.k)});
  for(let i=0;i<b.n;i++){const[x,y,z,lv,f]=b.slots[i];add(z,()=>{if(!lv)sh(x,f,12,3);g.drawImage(crate(b===MR?-3:b.k),x,y)})}
  if(b.top){const[x,y,z]=b.slots[b.n];add(z,()=>box1(b.top,x,y-Math.sin(b.hit*Math.PI)*2))}});
 men.forEach(m=>{add(m.y,()=>{man(m.o,m.x,m.y,m.dir,m.fr,m.has?1:m.pose);held(m)});if(m.fly){const p=ALL[m.k].slots[ALL[m.k].n],u=Math.min(1,m.fly.t);add(m.y+30,()=>box1(m.fly.c,m.fly.x+(p[0]-m.fly.x)*u,m.fly.y+(p[1]-m.fly.y)*u-Math.sin(u*Math.PI)*12))}});
 /* plants, cooler, sofa, cat */
 const plant=(x,y)=>add(y,()=>{sh(x-6,y-2,12);const s=Math.round(Math.sin(T*1.1+x)*.6);for(const[a,b,w,h,c]of[[-7,-19,6,8,'#3f8a4c'],[1,-20,7,9,'#4f9c4a'],[-4,-25,8,10,'#63b04e'],[-2,-24,3,4,'#a4dc62']]){r(x+a+s-1,y+b-1,w+2,h+2,INK);r(x+a+s,y+b,w,h,c)}box(x-5,y-10,10,10,'#d8643c')});
 if(port){plant(200,82)}else{plant(206,84);plant(208,240)}
 add(cat.y+1,()=>{const x=cat.x,y=cat.y,b=Math.sin(T*1.5)>0?1:0;sh(x-7,y-2,16);r(x-6,y-8-b,13,8+b,INK);r(x-5,y-7-b,11,6+b,'#f0a04b');r(x-2,y-7-b,2,3,'#c8743a');r(x+2,y-7-b,2,3,'#c8743a');r(x-10,y-10,8,8,INK);r(x-9,y-9,6,6,'#f0a04b');r(x-10,y-12,3,3,INK);r(x-5,y-12,3,3,INK);r(x-9,y-11,1,2,'#f0a04b');r(x-4,y-11,1,2,'#f0a04b');r(x-8,y-6,2,1,INK);r(x-5,y-6,2,1,INK);const t=Math.round(Math.sin(T*2)*2);r(x+6,y-5,4,3,INK);r(x+9,y-9+t,3,6,INK);r(x+7,y-4,3,1,'#f0a04b');r(x+10,y-8+t,1,5,'#f0a04b')});
 L.sort((a,b)=>a[0]-b[0]).forEach(o=>o[1]());
 /* lamps and light */
 g.globalCompositeOperation='lighter';g.drawImage(glow,0,0);g.globalCompositeOperation='source-over';
 for(let i=0;i<16;i++){const x=(i*37+T*3*(1+i%3))%W,y=66+((i*53+T*4)%(H-80));g.fillStyle='rgba(236,234,233,.5)';g.fillRect(x|0,y|0,1,1)}
 sparks.forEach(p=>r(p.x,p.y,p.t<.3?2:1,p.t<.3?2:1,p.c));
 pops.forEach(p=>{const y=p.y-Math.min(1,p.t*3)*20-2,x=Math.round(p.x-11);r(x,y-1,22,16,INK);r(x+1,y,20,14,p.c);r(x+1,y,20,2,lite(p.c,.5));r(x+9,y+15,4,2,INK);num(p.n,x+4,y+2,INK)});
}
/* taps open the page's own panel */
const facts=a=>'<dl class="fx">'+a.map(([k,v])=>row(k,v)).join('')+'</dl>',crew=n=>{const p=L.filter(d=>d.s===SI[n]&&d.st==='p').map(d=>d.name).join(', ');open(head(SN[n]+' agent','Sorts its sector')+facts([['Startups found',fmt(ST[n][0])],['Scored on five tests',fmt(L.filter(d=>d.s===SI[n]).length)],['Agent picks',p]]))},startup=x=>x.d?brief(x.d):station('manual'),station=s=>open({scan:head('Scan agent','Reads public information')+facts([['Startups found',fmt(DATA.startups)],['Companies found',fmt(DATA.companies)]]),match:head('Match agent','Ties each name to a registered company')+facts([['Startups matched',fmt(DATA.matched)]]),rate:head('Rate agent','Scores five tests')+facts([['Scored on all five',fmt(DATA.short)],['Tests','Team, product, edge, demand, room for a new investor']]),brief:head('Brief agent','Writes one page on each strong name')+facts([['Read in depth',fmt(DATA.read)],['Worth approaching',fmt(DATA.picks)]]),manual:head('Manual review','A person makes the final call')+facts([['In the pile',fmt(DATA.manual)],['From the first review',fmt(DATA.man1)],['From the deeper read',fmt(DATA.man2)],['Why they are here','The agents could not find enough information']])}[s]),trophy=()=>document.getElementById('gh').scrollIntoView();
cv.addEventListener('click',e=>{const q=cv.getBoundingClientRect(),x=(e.clientX-q.left)/Z,y=(e.clientY-q.top)/Z;
 if(SC.has&&Math.abs(x-SC.x)<9&&Math.abs(y-SC.y+20)<18)return startup(SC.has.t);for(const m of men)if(Math.abs(x-m.x)<9&&y>m.y-(m.has?36:26)&&y<m.y+3)return m.has?startup(m.has.t):m.k===10?station('manual'):crew(m.k);
 for(const c of crates){const p=at(c.s);if(Math.hypot(p[0]-x,p[1]-4-y)<11)return startup(c.t)}
 const tx=port?129:226;if(Math.abs(x-tx)<14&&y<50)return trophy();const mx=port?97:119;if(Math.abs(x-mx)<17&&y<50)return station('match');
 for(const[n,a,b]of[['scan',62,100],['match',112,76],['rate',at(S2)[0]+14,128],['scan',SC.x,SC.y-12],['brief',BR.dx+8,BR.dy-14]])if(Math.abs(x-a)<28&&Math.abs(y-b)<18)return station(n);
 for(const b of ALL)if(x>b.x&&x<b.x+b.w&&y>b.y&&y<b.y+b.h)return b===MR?station('manual'):crew(b.k)});
/* sound: off until asked for */
let ac=null,snd=false;function beep(f,d,w=0){if(!snd||!ac)return;const o=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime+w;o.type='square';o.frequency.value=f;v.gain.setValueAtTime(.035,t);v.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(v).connect(ac.destination);o.start(t);o.stop(t+d)}
layout();let cw=cv.parentNode.clientWidth;addEventListener('resize',()=>{const n=cv.parentNode.clientWidth;if(n===cw)return;cw=n;if(innerWidth<760!==port)layout();else{fit();labels()}render()});for(let i=0;i<900;i++)update(.05);sparks=[];pops=[];
let last=0,froz=false,vis=false;const loop=t=>{const dt=Math.min(.05,(t-last)/1000||0);last=t;if(!froz){if(!calm)update(dt);render()}if(!calm&&vis)requestAnimationFrame(loop)};new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!vis){vis=v;requestAnimationFrame(loop)}vis=v}).observe(cv);render();
window.__g={sc:()=>SC,bays:()=>ALL,run:s=>{for(let i=0;i<s*30;i++)update(1/30);render()},freeze:v=>froz=v,men:()=>men,crates:()=>crates};
}
})();
