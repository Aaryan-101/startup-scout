/* The pixel office. In its own function so its names never clash with flow.js. */
(()=>{
/* Scout HQ: a small pixel world. Crates are real shortlisted startups, in rank order. */
{
const $=s=>document.querySelector(s),cv=$('#world'),g=cv.getContext('2d'),fmt=n=>n.toLocaleString('en-IN'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const SN=DATA.bySector.map(s=>s[0]),SI=SN.map(n=>DATA.sec.indexOf(n)),short=n=>n.replace('Materials & manufacturing','Materials'),ST=DATA.bySector.map(s=>[s[1]]),D={top:L.filter(d=>d.name).sort((a,b)=>a.rec-b.rec).map(d=>({d,3:DATA.sec[d.s],6:Math.round(d.v),7:d.t}))};
const cast=(skin,hair,top,pants,acc,ac)=>({skin,hair,top,pants,acc,ac});
const SKIN=['#e8b083','#c98a5e','#a86b45','#f0c39a','#8a5538'];
const TEAM={scan:cast(SKIN[1],'#2e2233','#e07a3a','#3e4a6e','hat vest','#ffc93d'),match:cast(SKIN[0],'#4a2a2c','#f3efe4','#4d3a5e','glass bun tie','#c8415d'),rate:cast(SKIN[2],'#241c2e','#eef0f6','#38506e','coat glass beard','#4aa3a0'),brief:cast(SKIN[3],'#7d3b2c','#7a4aa0','#2f3352','long cap','#d2455f')};
const CREW=[cast(SKIN[1],'#2b2033',SECT[0],'#e9e4d6','lamp','#fff'),cast(SKIN[0],'#33233a',SECT[1],'#33304f','phones','#ffd35a'),cast(SKIN[2],'#2a1c2c',SECT[2],'#f3efe4','long coat','#fff'),cast(SKIN[3],'#5a3a2a',SECT[3],'#4c5638','cap','#59693f'),cast(SKIN[4],'#241a28',SECT[4],'#3d4668','afro','#fff'),cast(SKIN[1],'#30212c',SECT[5],'#3a3550','hat','#f3efe4'),cast(SKIN[2],'#33241f',SECT[6],'#6b4238','turban beard','#d8643c'),cast(SKIN[0],'#8a3f6a',SECT[7],'#2f3352','glass','#fff'),cast(SKIN[4],'#2c2030',SECT[8],'#6b4f3a','bun','#fff'),cast(SKIN[3],'#d9d2e6',SECT[9],'#3a2f5a','long glass','#fff')];
let port,W,H,OX,OY,RH,LANE,AX,bg,Z=2,bays=[],crates=[],men=[],T=0,next=0,sel=null,pops=[],sparks=[],cat={x:0,y:0};
const PATH=[[13,93],[187,93],[187,149],[34,149]],LEN=[174,56,153],TOT=383,S1=92,S2=306;
const at=s=>{for(let i=0;i<3;i++){if(s<=LEN[i]||i===2){const a=PATH[i],b=PATH[i+1],u=Math.min(1,s/LEN[i]);return[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,i]}s-=LEN[i]}};
function layout(){port=innerWidth<760;if(port){W=208;H=402;OX=0;OY=194;RH=41;LANE=182;AX=104}else{W=440;H=248;OX=226;OY=60;RH=34;LANE=172;AX=333}
 bays=SN.map((n,k)=>{const l=k%2===0,row=k>>1,y=OY+row*RH+(!port&&row>2?17:0);return{k,l,x:l?OX+3:OX+123,y,w:port?82:88,h:RH-2,home:[l?OX+80:OX+130,y+RH-6]}});if(port)bays.forEach(b=>{b.x=b.l?3:123;b.home=[b.l?79:129,b.y+RH-7]});else bays.forEach(b=>b.w=88);
 men=CREW.map((o,k)=>({o,k,x:bays[k].home[0],y:bays[k].home[1],dir:'f',fr:4,path:[],has:null,job:null,sp:52+k%3*5}));cat={x:port?66:120,y:port?178:226};
 cv.width=W;cv.height=H;bg=C2(W,H);paint(bg.getContext('2d'));fit();labels()}
function fit(){Z=cv.parentNode.clientWidth/W;cv.style.height=H*Z+'px';$('#stage').style.setProperty('--z',Z)}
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
 bays.forEach(b=>{const s=SECT[b.k];r(b.x,b.y,b.w,b.h,dark(s,.62));r(b.x+1,b.y+1,b.w-2,b.h-2,mix('#5a5f80',s,.2));for(let i=0;i<b.w;i+=6)r(b.x+i,b.y+b.h-2,3,2,s);r(b.x,b.y,b.w,1,s);r(b.l?b.x:b.x+b.w-1,b.y,1,b.h,s)});
 /* rugs and lounge */
 if(port){}else{r(18,190,100,48,INK);r(19,191,98,46,'#8a3f5f');r(22,194,92,40,'#a9506f');r(24,196,88,36,'#8a3f5f');for(let i=0;i<88;i+=8)r(26+i,212,4,4,'#f2b56b')}
 /* vertical belt, seen from above */
 r(179,84,17,76,INK);r(180,85,15,74,'#8d8aa6');r(182,85,11,74,'#2d2942');sh(8,103,186,4);sh(28,159,168,4)}
function labels(){const e=$('#tags');e.innerHTML='';const add=(t,x,y,c,cls,fn,n)=>{const b=document.createElement('button');b.className='tag '+(cls||'');b.style.cssText=`left:${x*Z}px;top:${y*Z}px;--c:${c}`;b.textContent=t;if(n!=null){const s=document.createElement('b');s.textContent=n;b.prepend(s)}b.onclick=fn;e.append(b)};
 bays.forEach(b=>add(short(SN[b.k]),b.l?b.x:b.x+b.w,b.y-3,SECT[b.k],b.l?'':'rt',()=>crew(b.k),fmt(ST[b.k][0])));
 add('Scan',37,51,'#eceae9','st',()=>station('scan'));add('Match',98,48,'#eceae9','st',()=>station('match'));add('Rate',142,101,'#eceae9','st',()=>station('rate'));add('Brief',port?172:146,port?155:189,'#eceae9','st',()=>station('brief'))}
/* ---------- moving parts ---------- */
const K=()=>kit(g);let k=K();
function belt(x0,x1,y,dirn){const{r}=k;r(x0,y-6,x1-x0,16,INK);r(x0+1,y-5,x1-x0-2,2,'#b9b6cf');r(x0+1,y-3,x1-x0-2,7,'#2d2942');r(x0+1,y+4,x1-x0-2,2,'#8d8aa6');r(x0+1,y+6,x1-x0-2,3,'#5d5a78');const o=((T*22*dirn)%10+10)%10;for(let i=x0-2+o;i<x1-3;i+=10)if(i>x0){r(i,y-3,2,7,'#463f63')}for(let i=x0+8;i<x1-4;i+=24){r(i,y+7,2,1,'#f7c93e')}for(let i=x0+5;i<x1-3;i+=30)r(i,y+10,4,5,INK),r(i+1,y+10,2,4,'#5d5a78')}
function man(m,x,y,dir,fr,has){const flip=dir==='l',c=person(m,dir==='r'||flip?'s':dir,fr,has?1:0);k.sh(x-6,y-2,12,4);g.save();g.translate(Math.round(x),Math.round(y));if(flip)g.scale(-1,1);g.drawImage(c,-10,-27);g.restore();if(has){const q=crate(has.k);g.drawImage(q,Math.round(x)-6,Math.round(y)-34+(fr%2===1?-1:0))}}
function spawn(){const t=D.top[next%D.top.length];next++;crates.push({t,k:-1,sec:SN.indexOf(t[3]),s:0,w:0,st:0,y:-16})}
function go(m,pts){m.path=pts}
function update(dt){T+=dt;
 const last=crates[crates.length-1];if(crates.length<9&&(!last||last.s>38))spawn();
 crates.forEach((c,i)=>{if(c.y<0){c.y=Math.min(0,c.y+dt*60);return}if(c.held)return;const lim=i?crates.slice(0,i).reverse().find(q=>!q.held):null,max=lim?lim.s-15:TOT;let stop=c.st===0?S1:c.st===1?S2:TOT;let n=Math.min(c.s+26*dt,stop,max);c.s=Math.max(c.s,n);
  if(c.st===0&&c.s>=S1){c.w+=dt;if(c.w>1.5){c.k=-2;c.st=1;c.w=0;puff(S1+13,86,'#fff6d8');beep(330,.05)}}
  else if(c.st===1&&c.s>=S2){c.w+=dt;if(c.w>1.9){c.k=c.sec;c.st=2;c.w=0;pops.push({x:at(S2)[0],y:134,t:0,n:c.t[6],c:SECT[c.sec]});puff(at(S2)[0],140,SECT[c.sec]);beep(660,.07);beep(880,.09,.08);const m=men[c.sec];m.q=(m.q||[]);m.q.push(c)}}});
 crates=crates.filter(c=>!c.gone);
 men.forEach(m=>{const b=bays[m.k];if(m.path.length){const[p,q]=m.path[0],dx=p-m.x,dy=q-m.y,d=Math.hypot(dx,dy),v=m.sp*dt;if(d<=v){m.x=p;m.y=q;m.path.shift()}else{m.x+=dx/d*v;m.y+=dy/d*v;m.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'f':'b')}m.ph=(m.ph||0)+dt*8;m.fr=(m.ph|0)%4}
  else{m.fr=4;if(m.job==='fetch'){m.dir='b';const c=m.q[0];if(c.s>=TOT-1&&!c.held){c.held=c.gone=true;m.has=c;m.q.shift();m.job='home';beep(520,.05);go(m,[[AX-6,LANE-1],[AX-6,b.home[1]],[b.home[0]+(b.l?-6:6),b.home[1]]])}}
   else if(m.job==='home'){m.job='drop';m.dir=b.l?'l':'r';m.w=0}else if(m.job==='drop'){m.w+=dt;if(m.w>.25&&m.has){m.fly={c:m.has,t:0,x:m.x,y:m.y-30};m.has=null}if(m.w>1){m.job=null;go(m,[b.home])}}
   else if(m.q&&m.q.length){m.job='fetch';const slot=men.filter(o=>o!==m&&o.job==='fetch').length;m.slot=slot;go(m,[[AX+6,b.home[1]],[AX+6,LANE],[30+slot*0+(m.k%3-1)*9,170+(m.k%2)*3]])}
   else{m.dir=Math.sin(T*.5+m.k*2)>.75?(b.l?'r':'l'):'f'}}
  if(m.fly){m.fly.t+=dt*2.4;if(m.fly.t>=1){puff(pileTop(b)[0],pileTop(b)[1],'#f7e7c4');beep(180,.05);m.fly=null}}});
 pops.forEach(p=>p.t+=dt);pops=pops.filter(p=>p.t<1.6);sparks.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=60*dt;p.t+=dt});sparks=sparks.filter(p=>p.t<.6)}
function puff(x,y,c){for(let i=0;i<9;i++)sparks.push({x,y,vx:Math.cos(i*.7)*(18+i*3),vy:-20-Math.sin(i*1.9)*22,t:0,c})}
const pileTop=b=>[(b.l?b.x+45:b.x+b.w-45),b.y+b.h-20];
const DIG={0:'757',1:'262',2:'6x'};const FONT=['111101101101111','010110010010111','111001111100111','111001111001111','101101111001001','111100111001111','111100111101111','111001001001001','111101111101111','111101111001111'];
const num=(n,x,y,c,s=2)=>{[...String(n)].forEach((d,i)=>[...FONT[d]].forEach((b,j)=>b==='1'&&k.r(x+i*4*s+j%3*s,y+(j/3|0)*s,s,s,c)))};
function render(){const{r,box,sh}=k,L=[];g.imageSmoothingEnabled=false;g.drawImage(bg,0,0);const add=(y,f)=>L.push([y,f]);
 /* vertical belt motion */
 for(let i=(T*22)%10;i<72;i+=10)r(182,86+i,11,2,'#463f63');
 add(104,()=>belt(8,196,93,1));add(160,()=>belt(28,196,149,-1));
 /* intake: hatch, scanner arch */
 add(90,()=>{box(3,62,22,26,'#6b6f92');r(6,66,16,18,INK);r(7,67,14,17,'#171226');for(let i=0;i<3;i++)r(7+i*5,67,4,8+(Math.sin(T*6+i)>.3?1:0),'#8f5b52')});
 add(105,()=>{box(38,72,6,34,'#3f7f8c');box(58,72,6,34,'#3f7f8c');const a=.3+.18*Math.sin(T*7);g.fillStyle=`rgba(120,245,255,${a})`;g.fillRect(44,80,14,22);r(44,80+((T*30)%22),14,1,'#e2ffff');box(36,66,30,10,'#4e9aa6');r(40,69,4,3,(T*3|0)%2?'#6cf0a8':'#2c5a50');r(46,69,16,3,'#17303b');r(46+((T*14)%13),69,3,3,'#7ff0ff')});
 add(121,()=>man(TEAM.scan,74,121,'b',Math.sin(T*1.7)>.2?4:(T*4|0)%2?4:1));add(120,()=>{const y=100+Math.round(Math.sin(T*4));r(80,y,5,3,INK);r(81,y+1,3,1,'#7ff0ff')});
 /* match: agent behind the belt with lens and stamp */
 const m1=crates.find(c=>c.st===0&&c.s>=S1-1);add(88,()=>{man(TEAM.match,S1+13,89,'f',4);box(S1+24,64,22,22,'#e2dccb');r(S1+26,67,18,12,INK);r(S1+27,68,16,10,'#1c4a44');for(let i=0;i<4;i++)r(S1+28,69+i*2.2,m1?3+((T*9+i*5)%11):5+i*2,1,'#6cf0a8');r(S1+32,86,6,3,INK)});
 if(m1)add(110,()=>{const q=m1.w;if(q<.95){const x=S1+9+Math.round(Math.sin(q*8)*4);r(x,78,9,9,INK);r(x+1,77,7,11,INK);r(x+1,79,7,7,'#c9f1ff');r(x+2,80,2,2,'#fff');r(x+7,87,3,2,INK);r(x+9,88,3,3,'#8a4a3a')}else{const y=68+Math.min(1,(q-.95)*4)*10-(q>1.25?(q-1.25)*30:0);r(S1+9,y,8,3,INK);r(S1+11,y-6,4,7,INK);r(S1+12,y-5,2,5,'#c8415d');r(S1+10,y+1,6,2,'#f7f0dc')}});
 /* rate: big screen with the five test bars */
 const rx=at(S2)[0],m2=crates.find(c=>c.st===1&&c.s>=S2-1);add(144,()=>{man(TEAM.rate,rx-16,145,m2?'r':'f',4);box(rx+10,112,38,28,'#6b6785');r(rx+13,115,32,20,INK);r(rx+14,116,30,18,'#1d2a4d');for(let i=0;i<5;i++){const v=m2?m2.t[7][i]*Math.min(1,Math.max(0,m2.w*1.5-i*.3)):0;r(rx+16+i*6,132-15,4,15,'#2c3d69');r(rx+16+i*6,132-v*3,4,v*3,SECT[[4,3,2,7,5][i]])}r(rx+14,116,30,1,'rgba(255,255,255,.2)');r(rx+25,140,8,4,INK)});
 crates.forEach(c=>{const p=at(c.s);if(c.held)return;add(p[2]===1?150+p[1]/100:p[1]+12.5,()=>{const wob=c.w>0?Math.round(Math.sin(c.w*20)*.6):0;g.drawImage(crate(c.k),Math.round(p[0]-6)+wob,Math.round(p[1]-10+c.y))})});
 /* pick-up table end stop */
 add(161,()=>{box(20,142,8,19,'#f7c93e');r(21,147,6,3,INK);r(21,153,6,3,INK)});
 /* brief desk */
 const bx=port?172:146,by=port?186:224;add(by-1,()=>man(TEAM.brief,bx-13,by-1,'r',(T*3|0)%4===0?1:4));add(by,()=>{sh(bx-6,by-1,40);box(bx-6,by-15,40,15,'#a9684a',{top:5});r(bx-4,by-7,12,5,'#8a5038');box(bx+3,by-20,16,9,'#4e9aa6',{top:2});r(bx+6,by-22-((T*4)%5),10,5+((T*4)%5),'#fffaf0');r(bx+8,by-20,6,1,'#8d8aa6');for(let i=0;i<4;i++)r(bx+22,by-14-i,9,1,i%2?'#d8d0c0':'#fffaf0');r(bx+4+((T*13|0)%5)*3,by-13,1,1,'#fff')});
 /* bays */
 bays.forEach(b=>{const base=b.y+b.h-3,px=b.l?b.x+3:b.x+b.w-23;add(base-1,()=>{sh(px,base-2,20,4);PROP[b.k](k,px,base,calm?1:T+b.k)});
  const n=Math.max(1,Math.ceil(ST[b.k][0]/(port?60:78))),cx=b.l?b.x+25:b.x+b.w-67;let i=0;for(let row=0;row<2&&i<n;row++){const y=base-7+row*7;for(let lv=0;lv<(row?1:port?3:2)&&i<n;lv++)for(let q=0;q<4-(lv&1&&0)&&i<n;q++,i++){const xx=cx+q*10.5+(lv%2?1:0),yy=y-11-lv*8;add(y-1+lv*.01+q*.001,()=>{if(!lv)sh(xx,y-1,12,3);g.drawImage(crate(b.k),Math.round(xx),Math.round(yy))})}}});
 men.forEach(m=>{add(m.y,()=>man(m.o,m.x,m.y,m.dir,m.fr,m.has));if(m.fly){const p=pileTop(bays[m.k]),u=Math.min(1,m.fly.t);add(m.y+30,()=>g.drawImage(crate(m.fly.c.k),Math.round(m.fly.x+(p[0]-m.fly.x)*u-6),Math.round(m.fly.y+(p[1]-m.fly.y)*u-Math.sin(u*3.14)*16-6)))}});
 /* plants, cooler, sofa, cat */
 const plant=(x,y)=>add(y,()=>{sh(x-6,y-2,12);const s=Math.round(Math.sin(T*1.1+x)*.6);for(const[a,b,w,h,c]of[[-7,-19,6,8,'#3f8a4c'],[1,-20,7,9,'#4f9c4a'],[-4,-25,8,10,'#63b04e'],[-2,-24,3,4,'#a4dc62']]){r(x+a+s-1,y+b-1,w+2,h+2,INK);r(x+a+s,y+b,w,h,c)}box(x-5,y-10,10,10,'#d8643c')});
 if(port){plant(200,82)}else{plant(12,186);plant(206,84);plant(208,240);add(232,()=>{sh(30,230,56);box(30,206,56,18,'#4a6fa5',{top:4});box(28,214,8,18,'#3f5f92');box(80,214,8,18,'#3f5f92');box(35,218,46,13,'#5f86bd',{top:3})})}
 add(cat.y+1,()=>{const x=cat.x,y=cat.y,b=Math.sin(T*1.5)>0?1:0;sh(x-7,y-2,16);r(x-6,y-8-b,13,8+b,INK);r(x-5,y-7-b,11,6+b,'#f0a04b');r(x-2,y-7-b,2,3,'#c8743a');r(x+2,y-7-b,2,3,'#c8743a');r(x-10,y-10,8,8,INK);r(x-9,y-9,6,6,'#f0a04b');r(x-10,y-12,3,3,INK);r(x-5,y-12,3,3,INK);r(x-9,y-11,1,2,'#f0a04b');r(x-4,y-11,1,2,'#f0a04b');r(x-8,y-6,2,1,INK);r(x-5,y-6,2,1,INK);const t=Math.round(Math.sin(T*2)*2);r(x+6,y-5,4,3,INK);r(x+9,y-9+t,3,6,INK);r(x+7,y-4,3,1,'#f0a04b');r(x+10,y-8+t,1,5,'#f0a04b')});
 L.sort((a,b)=>a[0]-b[0]).forEach(o=>o[1]());
 /* lamps and light */
 g.globalCompositeOperation='lighter';for(const[x,y]of port?[[54,64],[150,64],[104,206],[104,300]]:[[60,60],[150,60],[333,70],[333,176],[70,190]])for(let i=0;i<4;i++){g.fillStyle='rgba(190,210,240,.035)';const q=64-i*14;for(let j=-q;j<q;j+=2){const w=Math.sqrt(q*q-j*j)|0;g.fillRect(x-w,y+44+(j*.6|0),w*2,((j&2)?2:1))}}g.globalCompositeOperation='source-over';
 for(let i=0;i<16;i++){const x=(i*37+T*3*(1+i%3))%W,y=66+((i*53+T*4)%(H-80));g.fillStyle='rgba(236,234,233,.5)';g.fillRect(x|0,y|0,1,1)}
 sparks.forEach(p=>r(p.x,p.y,p.t<.3?2:1,p.t<.3?2:1,p.c));
 pops.forEach(p=>{const y=p.y-Math.min(1,p.t*3)*20-2,x=Math.round(p.x-11);r(x,y-1,22,16,INK);r(x+1,y,20,14,p.c);r(x+1,y,20,2,lite(p.c,.5));r(x+9,y+15,4,2,INK);num(p.n,x+4,y+2,INK)});
}
/* taps open the page's own panel */
const facts=a=>'<dl class="fx">'+a.map(([k,v])=>row(k,v)).join('')+'</dl>',crew=n=>{const p=L.filter(d=>d.s===SI[n]&&d.st==='p').map(d=>d.name).join(', ');open(head(SN[n]+' agent','Sorts its sector')+facts([['Startups found',fmt(ST[n][0])],['Shortlisted',fmt(L.filter(d=>d.s===SI[n]).length)],['Agent picks',p]]))},startup=x=>brief(x.d),station=s=>open({scan:head('Scan agent','Reads public information')+facts([['Startups found',fmt(DATA.startups)],['Companies found',fmt(DATA.companies)]]),match:head('Match agent','Ties each name to a registered company')+facts([['Startups matched',fmt(DATA.matched)]]),rate:head('Rate agent','Scores five tests')+facts([['Scored on all five',fmt(DATA.short)],['Tests','Team, product, edge, demand, room for a new investor']]),brief:head('Brief agent','Writes one page on each strong name')+facts([['Read in depth',fmt(DATA.read)],['Worth approaching',fmt(DATA.picks)]])}[s]),trophy=()=>document.getElementById('gh').scrollIntoView();
cv.addEventListener('click',e=>{const q=cv.getBoundingClientRect(),x=(e.clientX-q.left)/Z,y=(e.clientY-q.top)/Z;
 for(const m of men)if(Math.abs(x-m.x)<9&&y>m.y-(m.has?36:26)&&y<m.y+3)return m.has?startup(m.has.t):crew(m.k);
 for(const c of crates){const p=at(c.s);if(Math.hypot(p[0]-x,p[1]-4-y)<11)return startup(c.t)}
 const tx=port?129:226;if(Math.abs(x-tx)<14&&y<50)return trophy();const mx=port?97:119;if(Math.abs(x-mx)<17&&y<50)return station('match');
 for(const[n,a,b]of[['scan',62,100],['match',112,76],['rate',at(S2)[0]+14,128],['brief',port?178:154,port?172:212]])if(Math.abs(x-a)<28&&Math.abs(y-b)<18)return station(n);
 for(const b of bays)if(x>b.x&&x<b.x+b.w&&y>b.y&&y<b.y+b.h)return crew(b.k)});
/* sound: off until asked for */
let ac=null,snd=false;function beep(f,d,w=0){if(!snd||!ac)return;const o=ac.createOscillator(),v=ac.createGain(),t=ac.currentTime+w;o.type='square';o.frequency.value=f;v.gain.setValueAtTime(.035,t);v.gain.exponentialRampToValueAtTime(.0005,t+d);o.connect(v).connect(ac.destination);o.start(t);o.stop(t+d)}
layout();addEventListener('resize',()=>{const p=innerWidth<760;if(p!==port)layout();else{fit();labels()}});for(let i=0;i<900;i++)update(.05);sparks=[];pops=[];
let last=0,froz=false,vis=false;const loop=t=>{const dt=Math.min(.05,(t-last)/1000||0);last=t;if(!froz){if(!calm)update(dt);render()}if(!calm&&vis)requestAnimationFrame(loop)};new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!vis){vis=v;requestAnimationFrame(loop)}vis=v}).observe(cv);render();
window.__g={run:s=>{for(let i=0;i<s*30;i++)update(1/30);render()},freeze:v=>froz=v,men:()=>men,crates:()=>crates};
}
})();
