/* Raider PhysLab story: "How do you find a bomb you can't see?"  Magnetic fields, how iron disturbs them, and how fast a
   dipole's field fades with distance (1/r³), told through the former Lowry Bombing and Gunnery Range east of Aurora, Colorado.
   Written Nov 29, 2026. Uses the shared Raider Labs story kit (story-kit.js), the same one as the ChemLab story pages.
   True to the real thing: the range is about 100 square miles, established 1938 and used for WWII bombing and gunnery training
   with practice and high-explosive bombs (CDPHE); it was used into the 1960s, and much of it is now neighborhoods, a reservoir
   park and open space. Crews keep finding munitions during construction (e.g. Aug 2024, Arapahoe County bomb squad). By 2004,
   searchers had found more than 3,000 live munitions with most of the search still ahead (news reports via CPEO). The U.S.
   Army Corps of Engineers (Omaha District) and CDPHE run the cleanup. Magnetometers are a standard way to find buried iron:
   Earth's field around Denver is about 52,000 nT, pointing steeply down (inclination about 65°); a buried steel object becomes
   a small magnet and adds a few to a few hundred nT on top.
   Model: the object is a vertical magnetic dipole; the sensor reads the vertical part of its field, Bz ∝ (2z² − x²)/(x²+z²)^(5/2),
   which is 2/z³ straight above it. Strength is set so a practice bomb 1 m down reads about 400 nT with the sensor 0.3 m up.
   The 10 nT "noise" (rocks, soil, the sensor) and the target counts are my round numbers, not survey data. */
(function(){
'use strict';
const {clamp,lerp,ease,rr,txt,pill,arrow}=Story.h;
const W=1200,H=600;
const C={ink:'#26262b',soft:'#62626a',rj:'#C11430',soil:'#8a6e4b',soilD:'#6b5236',grass:'#86a95c',iron:'#5a5f66',field:'#2f63d6',sig:'#C11430',noise:'#9aa1ab'};
const bg=(ctx,c)=>{ctx.fillStyle=c||'#f4f6f8';ctx.fillRect(0,0,W,H);};
const SENS=.3,K=400*Math.pow(1+SENS,3)/2,NOISE=10;   // K so that Bz(0) = 2K/z³ = 400 nT at z = 1.3 m
const bz=(x,depth)=>{const z=depth+SENS;return K*(2*z*z-x*x)/Math.pow(x*x+z*z,2.5);};
function bomb(ctx,x,y,s,a,rust){ctx.save();ctx.globalAlpha=a==null?1:a;ctx.translate(x,y);ctx.scale(s,s);
  const g=ctx.createLinearGradient(0,-12,0,12);g.addColorStop(0,'#8a9097');g.addColorStop(.5,'#5a5f66');g.addColorStop(1,'#3a3e44');ctx.fillStyle=g;
  ctx.beginPath();ctx.moveTo(-34,0);ctx.bezierCurveTo(-34,-14,-10,-13,18,-11);ctx.lineTo(26,-6);ctx.lineTo(26,6);ctx.lineTo(18,11);ctx.bezierCurveTo(-10,13,-34,14,-34,0);ctx.fill();
  ctx.fillStyle='#4a4e54';ctx.beginPath();ctx.moveTo(26,-6);ctx.lineTo(40,-14);ctx.lineTo(40,14);ctx.lineTo(26,6);ctx.closePath();ctx.fill();
  if(rust){ctx.fillStyle='rgba(150,80,35,.55)';[[-16,-4,6],[4,5,5],[-24,6,4]].forEach(([a1,b,r])=>{ctx.beginPath();ctx.arc(a1,b,r,0,7);ctx.fill();});}ctx.restore();}
function ground(ctx,x0,x1,gy,y1){ctx.fillStyle=C.grass;ctx.fillRect(x0,gy-8,x1-x0,10);const sg=ctx.createLinearGradient(0,gy,0,y1);sg.addColorStop(0,C.soil);sg.addColorStop(1,C.soilD);ctx.fillStyle=sg;ctx.fillRect(x0,gy+2,x1-x0,y1-gy-2);
  ctx.fillStyle='rgba(60,45,30,.25)';for(let i=0;i<60;i++){ctx.beginPath();ctx.arc(x0+((i*97)%(x1-x0)),gy+12+((i*53)%(y1-gy-16)),1.5+(i%3),0,7);ctx.fill();}}
function magnetometer(ctx,x,y,s){ctx.save();ctx.translate(x,y);ctx.scale(s||1,s||1);ctx.strokeStyle='#3d434a';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(0,-70);ctx.lineTo(0,0);ctx.stroke();
  ctx.fillStyle='#e08a1e';rr(ctx,-10,-6,20,24,5);ctx.fill();ctx.fillStyle='#3d434a';rr(ctx,-22,-96,44,28,5);ctx.fill();ctx.fillStyle='#9cf0b8';rr(ctx,-17,-91,34,14,3);ctx.fill();ctx.restore();}

/* ---------- step 2: field lines bending into iron ---------- */
function fieldLines(ctx,S,x0,y0,w,h,on){const inc=65*Math.PI/180,dx=Math.cos(inc),dy=Math.sin(inc);   // the field points steeply down (north is to the right)
  const bx=x0+w/2,byy=y0+h*.62;ground(ctx,x0,x0+w,y0+h*.3,y0+h);
  ctx.save();ctx.beginPath();ctx.rect(x0,y0,w,h);ctx.clip();
  for(let k=-12;k<=12;k++){ctx.beginPath();let px=bx+k*34-dx*400,py=y0-60;ctx.moveTo(px,py);
    for(let s=0;s<160;s++){let vx=dx,vy=dy;if(on){const rx=px-bx,ry=py-byy,r2=rx*rx+ry*ry+400,r=Math.sqrt(r2);const pull=5200/r2;vx-=rx/r*pull;vy-=ry/r*pull;}
      const n=Math.hypot(vx,vy);px+=vx/n*6;py+=vy/n*6;ctx.lineTo(px,py);if(py>y0+h+20)break;}
    ctx.strokeStyle='rgba(47,99,214,.55)';ctx.lineWidth=2;ctx.stroke();}
  ctx.restore();
  if(on)bomb(ctx,bx,byy,1.3,1,true);
  txt(ctx,'Earth’s magnetic field: about 52,000 nT, pointing steeply down',x0+w/2,y0+22,{s:15,w:700,c:C.field,a:'center',halo:4});}

/* ---------- steps 3-4: the sweep and the graph ---------- */
const GX0=60,GX1=840,MPX=(GX1-GX0)/20;   // 20 m survey line
const xm=px=>(px-GX0)/MPX-10,pxm=m=>GX0+(m+10)*MPX;
function graph(ctx,pts,depth,showCurve,yTop,yH,scale){const L=GX0,R=GX1,mid=yTop+yH*.72;
  ctx.fillStyle='#fff';rr(ctx,L-40,yTop-10,R-L+60,yH+20,10);ctx.fill();ctx.strokeStyle='#d5d9de';ctx.stroke();
  ctx.strokeStyle='#62626a';ctx.lineWidth=1.2;ctx.beginPath();ctx.moveTo(L,yTop);ctx.lineTo(L,yTop+yH);ctx.moveTo(L,mid);ctx.lineTo(R,mid);ctx.stroke();
  const yv=v=>mid-v*scale;ctx.fillStyle='rgba(154,161,171,.22)';ctx.fillRect(L,yv(NOISE),R-L,yv(-NOISE)-yv(NOISE));txt(ctx,'noise ±10 nT',R-6,yv(NOISE)-4,{s:12,c:C.soft,a:'right'});
  txt(ctx,'extra field (nT)',L+6,yTop+14,{s:13,w:700,c:C.ink});
  if(showCurve){ctx.strokeStyle='rgba(193,20,48,.35)';ctx.lineWidth=2;ctx.setLineDash([5,4]);ctx.beginPath();for(let px=L;px<=R;px+=4){const v=bz(xm(px),depth),y=Math.max(yTop,yv(v));px===L?ctx.moveTo(px,y):ctx.lineTo(px,y);}ctx.stroke();ctx.setLineDash([]);}
  ctx.strokeStyle=C.sig;ctx.lineWidth=3;ctx.beginPath();let clip=false;pts.forEach((p,i)=>{const y0=yv(p.v),y=Math.max(yTop,y0);if(y0<yTop)clip=true;i?ctx.lineTo(p.x,y):ctx.moveTo(p.x,y);});ctx.stroke();
  if(clip)txt(ctx,'↑ off the chart',R-6,yTop+14,{s:13,w:700,c:C.sig,a:'right'});}
function newSweep(){return {pts:[],minX:1e9,maxX:-1e9,flag:null};}
function sweepAt(Sw,px,depth,t){px=clamp(px,GX0,GX1);const rd=q=>bz(xm(q),depth)+NOISE*.6*Math.sin(q*.37+t*3)*Math.sin(q*.11),v=rd(px);
  if(Sw.cur&&Math.abs(px-Sw.cur.x)>4){const a=Sw.cur.x,n=Math.floor(Math.abs(px-a)/4);for(let i=1;i<n;i++){const q=a+(px-a)*i/n;Sw.pts.push({x:q,v:rd(q)});}}
  Sw.pts.push({x:px,v});Sw.pts.sort((a,b)=>a.x-b.x);if(Sw.pts.length>900)Sw.pts.splice(0,Sw.pts.length-900);Sw.minX=Math.min(Sw.minX,px);Sw.maxX=Math.max(Sw.maxX,px);Sw.cur={x:px,v};}
function drawSweep(ctx,S,depth,opt){opt=opt||{};const Sw=S.sw,gy=200;
  const sk=ctx.createLinearGradient(0,0,0,gy);sk.addColorStop(0,'#b9d4ea');sk.addColorStop(1,'#eef4f8');ctx.fillStyle=sk;ctx.fillRect(0,0,880,gy);
  ground(ctx,0,880,gy,330);for(let m=-10;m<=10;m+=5){const x=pxm(m);ctx.fillStyle='#fff';ctx.fillRect(x-1,gy-14,2,14);txt(ctx,(m+10)+' m',x,gy-18,{s:12,w:600,c:'#3b4a2c',a:'center'});}
  const by=gy+depth*40;if(opt.showBomb!==false)bomb(ctx,pxm(0),Math.min(322,by),.9,opt.dim?.35:1,true);
  if(opt.showBomb!==false&&opt.depthTag)pill(ctx,depth.toFixed(1)+' m down',pxm(0)+80,Math.min(322,by),{s:12,bg:'#fff',bd:'#6b5236'});
  const mx=Sw.cur?Sw.cur.x:pxm(-8);magnetometer(ctx,mx,gy-12,.9);
  if(Sw.flag!=null){ctx.fillStyle=C.rj;ctx.beginPath();ctx.moveTo(Sw.flag,gy-6);ctx.lineTo(Sw.flag,gy-46);ctx.lineTo(Sw.flag+22,gy-38);ctx.lineTo(Sw.flag,gy-30);ctx.fill();ctx.strokeStyle='#3d434a';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(Sw.flag,gy);ctx.lineTo(Sw.flag,gy-46);ctx.stroke();}
  graph(ctx,Sw.pts,depth,opt.curve,350,230,opt.scale||.38);
  if(Sw.cur)txt(ctx,(Sw.cur.v>=0?'+':'')+Math.round(Sw.cur.v)+' nT',mx,gy-118,{s:16,w:800,c:C.sig,a:'center',halo:4});}

/* ---------- step 5: the grid survey ---------- */
const GC=24,GR=12,CELL=30,GLX=60,GLY=110;
function newField(){const R=(()=>{let s=11;return()=>{s=(s*16807)%2147483647;return s/2147483647;};})();
  const items=[];for(let i=0;i<4;i++)items.push({c:2+Math.floor(R()*20),r:1+Math.floor(R()*10),k:'bomb',d:.9+R()*1.2,m:1});
  for(let i=0;i<7;i++)items.push({c:Math.floor(R()*GC),r:Math.floor(R()*GR),k:'scrap',d:.2+R()*.6,m:.08+R()*.1});
  return {items,rows:new Set(),flags:[],dug:[],t:0};}
function cellVal(F,c,r){let v=0;F.items.forEach(o=>{const dx=(c-o.c)*.5,dy=(r-o.r)*.5;v+=o.m*bz(Math.hypot(dx,dy),o.d);});return v;}
function drawField(ctx,S){const F=S.fd;bg(ctx,'#eef2ea');
  txt(ctx,'Survey map: each square is 0.5 m. Tap a row to walk it.',GLX,80,{s:16,w:700,c:C.ink});
  for(let r=0;r<GR;r++)for(let c=0;c<GC;c++){const x=GLX+c*CELL,y=GLY+r*CELL;let col='#9cb87a';
    if(F.rows.has(r)){const v=cellVal(F,c,r);const k=clamp((v-25)/300,0,1);col=v<25?'#9cb87a':`rgb(${Math.round(lerp(240,193,k))},${Math.round(lerp(200,20,k))},${Math.round(lerp(80,48,k))})`;}
    ctx.fillStyle=col;ctx.fillRect(x,y,CELL-1,CELL-1);}
  F.flags.forEach(f=>{const x=GLX+f.c*CELL+CELL/2,y=GLY+f.r*CELL+CELL/2;ctx.fillStyle=C.rj;ctx.beginPath();ctx.moveTo(x-2,y+10);ctx.lineTo(x-2,y-12);ctx.lineTo(x+12,y-7);ctx.lineTo(x-2,y-2);ctx.fill();});
  F.dug.forEach(d=>{const x=GLX+d.c*CELL+CELL/2,y=GLY+d.r*CELL+CELL/2;ctx.fillStyle='#5a4630';ctx.beginPath();ctx.arc(x,y,13,0,7);ctx.fill();
    if(d.k==='bomb')bomb(ctx,x,y,.32,1,true);else if(d.k==='scrap'){ctx.strokeStyle='#7a6a5a';ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y,6,.3,5.6);ctx.stroke();}
    pill(ctx,d.k==='bomb'?'bomb':d.k==='scrap'?'scrap iron':'nothing',x,y-22,{s:11,bg:'#fff',bd:d.k==='bomb'?C.rj:'#888',c:d.k==='bomb'?C.rj:'#555'});});
  const nR=F.rows.size;txt(ctx,'rows walked: '+nR+' of '+GR,GLX,GLY+GR*CELL+30,{s:15,w:700,c:C.ink});
  txt(ctx,'Tap a hot square to flag it, then dig.',GLX+300,GLY+GR*CELL+30,{s:15,c:C.soft});}
function fieldClick(S,x,y){const F=S.fd,c=Math.floor((x-GLX)/CELL),r=Math.floor((y-GLY)/CELL);if(c<0||c>=GC||r<0||r>=GR)return;
  if(!F.rows.has(r)){F.rows.add(r);return;}
  if(!F.flags.some(f=>f.c===c&&f.r===r)&&!F.dug.some(d=>d.c===c&&d.r===r))F.flags.push({c,r});}
function dig(F){F.flags.forEach(f=>{const near=F.items.filter(o=>Math.abs(o.c-f.c)<=1&&Math.abs(o.r-f.r)<=1).sort((a,b)=>b.m-a.m)[0];F.dug.push({c:f.c,r:f.r,k:near?near.k:'none'});});F.flags=[];}

/* ---------- tell-it pictures ---------- */
const fr=fn=>ctx=>{ctx.save();ctx.beginPath();ctx.rect(0,0,300,193.3);ctx.clip();ctx.fillStyle='#f4f6f8';ctx.fillRect(0,0,300,194);fn(ctx);ctx.restore();};
const FRAMES=[
 {label:'WWII practice bombs lie buried under land east of Aurora',draw:fr(ctx=>{ground(ctx,0,300,60,194);bomb(ctx,150,130,1,1,true);})},
 {label:'Earth’s magnetic field runs through the ground everywhere',draw:fr(ctx=>{ctx.strokeStyle='rgba(47,99,214,.6)';ctx.lineWidth=2;for(let k=0;k<8;k++){ctx.beginPath();ctx.moveTo(20+k*36,0);ctx.lineTo(60+k*36,194);ctx.stroke();}})},
 {label:'Buried iron becomes a small magnet and bends the field',draw:fr(ctx=>{ctx.strokeStyle='rgba(47,99,214,.6)';ctx.lineWidth=2;for(let k=0;k<8;k++){ctx.beginPath();ctx.moveTo(20+k*36,0);ctx.quadraticCurveTo(150,110,60+k*36,194);ctx.stroke();}bomb(ctx,150,110,.8,1,true);})},
 {label:'A magnetometer swept over it shows a spike right above it',draw:fr(ctx=>{ctx.strokeStyle=C.sig;ctx.lineWidth=3;ctx.beginPath();for(let x=0;x<=300;x+=4){const v=bz((x-150)/15,1);ctx[x?'lineTo':'moveTo'](x,160-v*.3);}ctx.stroke();})},
 {label:'Twice as deep, the signal is 8 times weaker and wider',draw:fr(ctx=>{[[1,C.sig],[2.6,'#e08a1e']].forEach(([d,c])=>{ctx.strokeStyle=c;ctx.lineWidth=3;ctx.beginPath();for(let x=0;x<=300;x+=4){const v=bz((x-150)/15,d);ctx[x?'lineTo':'moveTo'](x,170-v*.35);}ctx.stroke();});})},
 {label:'Crews walk a grid, flag the hot spots, and dig carefully',draw:fr(ctx=>{for(let r=0;r<6;r++)for(let c=0;c<10;c++){ctx.fillStyle=(c===6&&r===2)?'#c11430':(c===2&&r===4)?'#f0a050':'#9cb87a';ctx.fillRect(10+c*28,10+r*28,27,27);}})}];

/* ---------- chapters ---------- */
const PICK=['X-ray the whole ground','Measure how buried iron bends Earth’s magnetic field','Listen for ticking','Fly over it and look for craters'];
Story.start({
  id:'uxo',title:'How do you find a bomb you can’t see?',W,H,labHref:'../index.html#magnetism',
  about:'<p><b>What is real.</b> The former Lowry Bombing and Gunnery Range east of Aurora is about 100 square miles and was used for WWII bombing and gunnery training with practice and high-explosive bombs (CDPHE). Crews still find munitions there during construction. Magnetometers are a standard tool for finding buried iron: Earth’s field near Denver is about 52,000 nT and points steeply down, and a steel object adds a small extra field of its own.</p><p><b>What is simplified.</b> The bomb is treated as a small bar magnet standing straight up (a vertical dipole), and the sensor reads only the up-down part of its field. Its strength is set so a practice bomb 1 m down reads about 400 nT. The ±10 nT noise, the grid’s hidden objects and the field lines in step 2 are drawings and round numbers, not survey data. Real crews also use metal detectors and newer “classification” sensors that help tell bombs from scrap.</p>',
  tell:{frames:FRAMES,terms:['magnetic field|field','iron|steel','magnetometer|sensor','nT|nanotesla','distance|deep|depth','cube|r³|8 times','grid|survey'],
    nudge:'For each picture ask: what had to happen just before this could happen?',
    done:'<b>That is the story.</b> Now tell it in your own words.',
    prompt:'How do crews find a WWII bomb buried under a new Aurora neighborhood, and why is a deep one so hard to find? Use “because” and “so”.',placeholder:'Earth’s magnetic field… the iron bomb… because… so…'},
  chapters:[
  {rail:'The question',title:'A bomb under the new houses',
   predict:{key:'how',q:'A construction crew in Aurora digs up an old WWII practice bomb. The land used to be a bombing range. Before building more houses, how do teams find bombs still buried that nobody can see?',opts:PICK,right:1,after:'<b>Locked in.</b> Steps 2 and 3 show you.'},
   text:'<p class="why">This is about 20 minutes from RJ. Take your best guess.</p>',
   alt:'Bombs from the 1940s are mostly steel and iron. What does iron do near a magnet, or near a compass?',
   draw(ctx,S){const sk=ctx.createLinearGradient(0,0,0,300);sk.addColorStop(0,'#b9d4ea');sk.addColorStop(1,'#eef4f8');ctx.fillStyle=sk;ctx.fillRect(0,0,880,H);
     ground(ctx,0,880,300,H);for(let i=0;i<5;i++){const x=80+i*160;ctx.fillStyle='#e8dcc6';ctx.fillRect(x,200,110,100);ctx.fillStyle='#7d4b3a';ctx.beginPath();ctx.moveTo(x-10,204);ctx.lineTo(x+55,160);ctx.lineTo(x+120,204);ctx.closePath();ctx.fill();}
     [[200,420,.9],[520,480,1.1],[700,390,.8]].forEach(([x,y,s],k)=>bomb(ctx,x,y,s,.95,true));
     pill(ctx,'Former Lowry Bombing and Gunnery Range, Aurora',440,60,{s:17,bg:'rgba(255,255,255,.92)',bd:C.ink});
     Who.panel(ctx,'In the news',[['📍','east of Aurora, CO'],['📐','about 100 square miles'],['💣','WWII bombing practice'],['🏘️','now homes and parks'],['🚧','crews still find bombs']],['Sources: CDPHE; Arapahoe County','Sheriff; news reports.']);}},

  {rail:'The field',title:'Iron bends Earth’s magnetic field',live:true,
   text(S){return !S.v.iron?'Earth is a giant magnet. Its field runs through the air and the ground everywhere, and near Denver it points steeply down. <b>Bury a steel bomb</b> and watch the field lines.':
     'The field lines bend toward the iron: steel becomes a small magnet of its own in Earth’s field. That adds a tiny <b>extra field</b> at the surface, only a few hundred nanotesla (nT) on top of about 52,000. A sensitive <b>magnetometer</b> can feel it.';},
   alt:'Hold a paperclip near a magnet and the paperclip becomes a weak magnet too. Earth is the big magnet; the buried bomb is the paperclip.',
   ui:[{type:'seg',key:'iron',val:false,label:'Under the ground',opts:[{v:false,l:'Just soil'},{v:true,l:'Bury a steel bomb'}]}],
   todo:[{t:'Bury the bomb and compare',ok:S=>S.v.iron===true}],
   enter(S){S.v.iron=false;},
   draw(ctx,S){bg(ctx);fieldLines(ctx,S,0,0,880,H,S.v.iron);
     Who.panel(ctx,'Magnetic field',[['🌍','Earth: ~52,000 nT'],['🧭','points steeply down here'],['🔩','iron becomes a magnet'],['➕','adds a few hundred nT'],['📟','magnetometer feels it']],['nT = nanotesla, a billionth of','a tesla. Lines are a drawing.']);}},

  {rail:'Sweep it',title:'Sweep the sensor across the ground',live:true,
   text(S){const Sw=S.sw;const cov=Sw.maxX-Sw.minX;if(cov<300)return '<b>Move your mouse (or finger) across the picture</b> to walk the magnetometer along the 20 m line. The graph shows the extra field it reads.';
     if(Sw.flag==null)return 'There’s the spike. The bomb is buried right under the <b>highest point</b>. Notice the small dips on either side: that is what a magnet’s field looks like. <b>Tap the ground where you would plant a flag.</b>';
     const err=Math.abs(xm(Sw.flag))*1;return 'Your flag is <b>'+err.toFixed(1)+' m</b> from the bomb. '+(err<.6?'Right on it. The peak points straight down to the iron.':'Close; the true spot is right under the peak of the graph. Try again.');},
   alt:'It is like playing hot and cold, except the number gets bigger as you get closer and is biggest right on top.',
   todo:[{t:'Walk the whole line',ok:S=>S.sw.maxX-S.sw.minX>600},{t:'Flag the spot within 0.6 m',ok:S=>S.sw.flag!=null&&Math.abs(xm(S.sw.flag))<.6}],
   enter(S){S.sw=newSweep();},tick(S,dt){if(S.mouse.in)sweepAt(S.sw,S.mouse.x,1,S.t);},
   click(S,x,y){if(S.sw.maxX-S.sw.minX>300&&y<330)S.sw.flag=clamp(x,GX0,GX1);},
   draw(ctx,S){bg(ctx);drawSweep(ctx,S,1,{dim:true,showBomb:S.sw.flag!=null});const Sw=S.sw;
     Who.panel(ctx,'Magnetometer',[['📍','position: '+(Sw.cur?(xm(Sw.cur.x)+10).toFixed(1)+' m':'?')],['📈','reading: '+(Sw.cur?Math.round(Sw.cur.v)+' nT':'?')],['🔝','peak = right on top'],['↘️','dips on both sides'],['🚩','flag: '+(Sw.flag!=null?(xm(Sw.flag)+10).toFixed(1)+' m':'not yet')]],['Model: vertical dipole 1 m down,','sensor 0.3 m above the grass.']);}},

  {rail:'How deep',title:'Deeper bombs fade fast: 1/r³',live:true,
   text(S){const d=S.v.dep,z=d+SENS,pk=bz(0,d);return 'A bomb '+d.toFixed(1)+' m down is <b>'+z.toFixed(1)+' m</b> from the sensor. Peak: <b>'+Math.round(pk)+' nT</b>. '+
     (d<2?'Push it deeper.':'A magnet’s field fades as <b>1 ÷ distance³</b>: twice as far is 2 × 2 × 2 = <b>8 times weaker</b>, and the bump spreads wider. '+(pk<NOISE*2?'<b>It is lost in the noise</b> from rocks and soil. That is why deep bombs are missed.':'Still above the noise, but barely.'));},
   alt:'Light from a flashlight gets dimmer as you back away; a magnet’s pull gets weaker much faster. Back away 2 times as far, and the pull is 8 times weaker.',
   ui:[{type:'range',key:'dep',min:.5,max:4,step:.1,val:1,label:'How deep',fmt:v=>v.toFixed(1)+' m',stops:[{v:.5,l:'0.5 m'},{v:1,l:'1 m'},{v:2.3,l:'2.3 m'},{v:4,l:'4 m'}],on(S){S.sw=newSweep();for(let px=GX0;px<=GX1;px+=3)sweepAt(S.sw,px,S.v.dep,0);S.sw.cur=null;}}],
   todo:[{t:'Tap each part of the formula',ok:S=>S.v.termsHit&&S.v.termsHit.b&&S.v.termsHit.r},{t:'Bury it 2.3 m down (twice as far from the sensor)',ok:S=>Math.abs(S.v.dep-2.3)<.05},{t:'Bury it 4 m down',ok:S=>S.v.dep>=4}],
   strip:{terms:[{k:'b',html:'extra field',note:'What the magnetometer reads above the iron, in nanotesla.'},{k:'k',html:'k',note:'How strongly magnetized the object is: bigger, more iron → bigger k.'},{k:'r',html:'r³',note:'Distance from the object to the sensor, cubed. 2× the distance → 2³ = 8× smaller signal.'}],ops:['∝','÷'],hint:'Tap each part: the field ∝ k ÷ r³.'},
   enter(S){S.v.dep=1;S.sw=newSweep();for(let px=GX0;px<=GX1;px+=3)sweepAt(S.sw,px,1,0);S.sw.cur=null;},
   draw(ctx,S){bg(ctx);drawSweep(ctx,S,S.v.dep,{curve:true,depthTag:true});const d=S.v.dep;
     Who.panel(ctx,'The math',[['📏','distance r = '+(d+SENS).toFixed(1)+' m'],['🧮','r³ = '+Math.pow(d+SENS,3).toFixed(1)],['📈','peak = '+Math.round(bz(0,d))+' nT'],['🔁','2× farther → 8× weaker'],['🌫️','noise: about ±10 nT']],['Model: vertical dipole; real','signals depend on shape too.']);}},

  {rail:'Who does it',title:'Clearing the range, square by square',live:true,
   links:[{t:'CDPHE: Former Lowry Bombing and Gunnery Range',u:'https://cdphe.colorado.gov/hm/former-lowry-bombing-gunnery-range',d:'Colorado’s page, with safety rules if you find something'},{t:'How sure is “cleared”? (Raider MathLab)',u:'https://rjedtech.github.io/Raider-MathLab/story/cleared.html',d:'the math of searching only part of a field'}],
   text(S){const F=S.fd,n=F.rows.size;if(n<GR)return 'The Army Corps of Engineers and Colorado’s health department clear the old range in grids. <b>Tap each row</b> to walk it with the magnetometer ('+n+' of '+GR+').';
     if(!F.dug.length)return 'Hot squares light up. <b>Tap the hot ones to flag them</b>, then <b>Dig the flags</b>. Real crews dig slowly, by hand, with experts.';
     const b=F.dug.filter(d=>d.k==='bomb').length,sc=F.dug.filter(d=>d.k==='scrap').length;return 'You dug '+F.dug.length+': <b>'+b+' bomb'+(b===1?'':'s')+'</b> and '+sc+' pieces of scrap iron. A magnetometer finds <b>all</b> iron, so crews dig up a lot of junk. Newer sensors help tell bombs from scrap by the shape of the signal. If you ever find one: <b>don’t touch it, mark the spot, call 911</b>.';},
   alt:'Mowing a lawn in stripes makes sure you miss nothing. Survey crews walk the ground the same way, in tight parallel lines.',
   ui:[{type:'button',label:'⛏️ Dig the flags',act(S){dig(S.fd);},show:S=>S.fd.flags.length>0},{type:'button',label:'Walk every row',ghost:true,act(S){for(let r=0;r<GR;r++)S.fd.rows.add(r);},show:S=>S.fd.rows.size<GR&&S.fd.rows.size>=3}],
   todo:[{t:'Walk all 12 rows',ok:S=>S.fd.rows.size>=GR},{t:'Flag and dig at least 3 hot squares',ok:S=>S.fd.dug.length>=3}],
   enter(S){S.fd=newField();},
   click(S,x,y){fieldClick(S,x,y);},
   draw(ctx,S){drawField(ctx,S);
     Who.panel(ctx,'Lowry Range cleanup',[['🏛️','Army Corps of Engineers'],['🏔️','Colorado health dept.'],['🗺️','search in grids'],['📟','magnetometers + more'],['💣','3,000+ found by 2004'],['🚫','find one? don’t touch it']],['Sources: CDPHE; USACE Omaha;','news reports (2004, 2024).']);}},

  {rail:'Tell it',title:'Now you tell the story',tell:true}
  ]});
})();
