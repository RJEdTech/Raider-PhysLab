/* Raider PhysLab story: How fast can a robot set up 100,000 dominoes? (Rates, parallel work, bottlenecks, precision)
   Built Nov 29, 2026 from the "World Record Domino Robot" video (Mark Rober, 2021). Record facts are in domino.html;
   the cycle times, arm speed and domino size are my model. */
(function(){
'use strict';
const {W,FONT,C,ctx,S,$,clamp,lerp,ease,ph,lin,f1,fx1,rr,T,pill,rich,seg,arrow,mul,axes,dot,count}=Story;
const tile=(x,y,w,h,l,v,sub)=>Story.tile(x,y,w,sub?Math.max(h,124):h,l,v,sub);
const H=624;

/* ---------- the model ---------- */
const N=102600,HRS=24,TRAY=300,TRAYS=Math.ceil(N/TRAY);          /* 342 trays */
const rate=N/HRS;                                                /* ≈ 4,275 per hour */
const UNITS=[['day',1/24],['hour',1],['minute',60],['second',3600]];
/* bottleneck: the arm loads chutes (sec per domino) while the robot drives, lines up and drops a full tray (min per trip) */
const cycleMin=(arm,trip)=>Math.max(arm*TRAY/60,trip);
const totalH=(arm,trip)=>TRAYS*cycleMin(arm,trip)/60;
/* precision: a typical toppling domino 48 mm tall, 24 mm wide, 7.5 mm thick */
const DH=48,DW=24,DT=7.5;

/* ---------- drawing ---------- */
const COLS=['#d23b2f','#f2c230','#2563c9','#1b7339','#ffffff','#1c1c1f','#e07a2f'];
function dom(x,y,w,h,col,o){o=o||{};ctx.save();ctx.translate(x,y);if(o.rot)ctx.rotate(o.rot);ctx.fillStyle=col;rr(-w/2,-h,w,h,Math.min(2,w/4));ctx.fill();ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=1;ctx.stroke();ctx.restore();}
function robot(x,y,s,o){o=o||{};ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#e9ecef';rr(-60,-50,120,50,10);ctx.fill();ctx.strokeStyle='#8f98a3';ctx.lineWidth=2;ctx.stroke();
  ctx.fillStyle='#2f3338';for(const wx of[-40,40]){ctx.beginPath();ctx.arc(wx,0,13,0,7);ctx.fill();}
  ctx.fillStyle='#fff';for(const ex of[-18,18]){ctx.beginPath();ctx.arc(ex,-32,11,0,7);ctx.fill();ctx.strokeStyle='#333';ctx.lineWidth=1.5;ctx.stroke();ctx.fillStyle='#111';ctx.beginPath();ctx.arc(ex+3,-30,5,0,7);ctx.fill();ctx.fillStyle='#fff';}
  ctx.restore();}
function mk(g){g.X=t=>g.x+t*g.w/g.tmax;g.Y=v=>g.y-v*g.ys;return g;}

/* precision chain: positions with random error; finds where the chain stops */
function chain(gap,err,seed){const r=mul(seed),n=24,p=[];let x=0;for(let i=0;i<n;i++){const g=i?gap+(r()*2-1)*err:0,off=(r()*2-1)*err;x+=i?g+DT:0;p.push({x,off,g});}
  let stop=n;for(let i=1;i<n;i++){const g=p[i].g,side=Math.abs(p[i].off-p[i-1].off);if(g+DT>DH*.95||g<1||side>DW*.6){stop=i;break;}}return{p,stop};}

/* ---------- beats ---------- */
const CH=['The question','Rates','300 at once','Bottleneck','Precision'];
const BEATS=[
/* 0 */{ch:0,cap:()=>S.p1==null?'A robot set up 102,600 dominoes in a little over 24 hours: a world record mural. <b>About how many dominoes is that each second?</b>':
    'Hold that guess. First, the same rate in different units.',
  alt:'There are 86,400 seconds in a day. Compare that with about 100,000 dominoes.',
  need:()=>S.p1==null?'Pick a rate.':null,
  ui:()=>S.p1==null?[['0.1','About 1 every 10 s'],['1','About 1 per second'],['10','About 10 per second']].map(v=>'<button type="button" class="choice" data-p1="'+v[0]+'">'+v[1]+'</button>').join(''):'<span class="small">You picked <b>'+({'0.1':'about 1 every 10 seconds','1':'about 1 per second','10':'about 10 per second'}[S.p1])+'</b>.</span>',
  act(d){if(d.p1&&S.p1==null){S.p1=d.p1;count('story/PhysLab/domino/rate-'+(d.p1==='1'?'right':'wrong'));}},
  draw(bt){ctx.fillStyle='#efe9df';ctx.fillRect(0,0,W,H);const r=mul(4);for(let y=0;y<22;y++)for(let x=0;x<64;x++){if(x*14+y*3>(bt*90)%1100+500)continue;dom(80+x*12,170+y*14,7,12,COLS[Math.floor(r()*COLS.length)]);}
    robot(80+Math.min(64,(bt*90)%1100/14)*12,520,1);T('How fast can a robot set up 100,000 dominoes?',60,90,{s:30,w:700});T('A five-year engineering build that beat a team of expert domino builders.',60,124,{s:17,c:C.mute});
    tile(880,420,280,124,'Record','102,600','dominoes, just over 24 h');}},
/* 1 */{ch:1,cap:()=>'A rate is an amount ÷ a time: 102,600 ÷ 24 h. <b>Switch the units.</b> Each step down divides by 60 (or 24): 4,275 an hour, 71 a minute, about <b>1.2 every second</b>, all day and all night.'+(S.uSeen>=3&&S.p1==='1'?' Your guess was right.':''),
  alt:'Same robot, same speed. Only the unit changes, like saying 60 mph or 1 mile per minute.',
  need:()=>S.uSeen<3?'Try at least three units.':null,
  ui:()=>'<span><b>Per</b></span><span class="seg">'+UNITS.map((u,i)=>'<button type="button" data-u="'+i+'" class="'+(S.uK[i]?'done':'')+'" aria-pressed="'+(S.u===i)+'">'+u[0]+'</button>').join('')+'</span>',
  act(d){if(d.u!=null){S.u=+d.u;S.uK[S.u]=1;S.uSeen=Object.keys(S.uK).length;S.uT=0;}},enter(){S.uK[S.u]=1;S.uSeen=Object.keys(S.uK).length;S.uT=0;},
  draw(bt,dt){S.uT+=dt;ctx.fillStyle='#f6f6f3';ctx.fillRect(0,0,W,H);const u=UNITS[S.u],r=rate/u[1];
    UNITS.forEach((q,i)=>{const y=80+i*110,v=rate/q[1],on=i===S.u;ctx.fillStyle=on?'#fff':'#eef0f2';rr(60,y,520,90,12);ctx.fill();if(on){ctx.strokeStyle=C.red;ctx.lineWidth=3;ctx.stroke();}
      T('per '+q[0],80,y+34,{s:17,w:700,c:on?C.red:C.mute});T((v>=10?Math.round(v).toLocaleString():v.toFixed(2)),80,y+74,{s:32,w:800});
      if(i<3)T(i===0?'÷ 24':'÷ 60',600,y+100,{s:16,w:700,c:C.blue});});
    /* a visual: dots for one unit */
    const n=Math.min(400,Math.round(r)),cols=20;T('One '+u[0]+' of work'+(r>400?' (first 400 shown)':''),700,80,{s:17,w:700});
    for(let i=0;i<n;i++){const x=700+(i%cols)*22,y=110+Math.floor(i/cols)*22;if(i/n>S.uT/1.5)break;dom(x+6,y+18,9,16,COLS[i%COLS.length]);}
    if(r<1){T('Less than one domino.',700,140,{s:20,w:700});}}},
/* 2 */{ch:2,dur:8,cap:'The trick: the robot drops a tray of <b>300 dominoes at once</b>. A champion domino artist placed them one at a time and lost by about 10 times. Doing work <b>in parallel</b> multiplies the rate.',
  alt:'One trip, 300 dominoes. A person’s hand makes 300 trips for the same work.',
  draw(bt){ctx.fillStyle='#efe9df';ctx.fillRect(0,0,W,H);const tH=lin(bt,.5,7),tR=lin(bt,.5,.9);
    T('One at a time',60,70,{s:20,w:700});T('All 300 at once',640,70,{s:20,w:700});
    const nh=Math.floor(tH*30);for(let i=0;i<300;i++){const x=80+(i%20)*24,y=110+Math.floor(i/20)*26;if(i<nh)dom(x,y+20,8,18,COLS[i%COLS.length]);else{ctx.strokeStyle='rgba(0,0,0,.1)';ctx.strokeRect(x-4,y+2,8,18);}}
    for(let i=0;i<300;i++){const x=660+(i%20)*24,y=110+Math.floor(i/20)*26;dom(x,y+20-(1-tR)*30,8,18,COLS[i%COLS.length],{});}
    robot(1100,560,.7);T(nh+' placed so far',60,530,{s:20,w:700});T('one hand: about 10× slower',60,560,{s:16,c:C.mute});T(tR>=1?'300 placed':'dropping…',640,530,{s:20,w:700});T('one drop of the tray',640,560,{s:16,c:C.mute});}},
/* 3 */{ch:3,uiStatic:true,uiSync:bSync,cap:()=>S.bHit?'Done in 24 hours. Speeding up the faster job changes nothing: the slowest job, the <b>bottleneck</b>, sets the pace. Engineers find it first, then fix that one.':
    'Two jobs run side by side: an arm loads the next tray, one domino at a time, while the robot drives out and drops the last one. <b>Make 342 trays fit in 24 hours.</b>',
  alt:'A tray can’t go out until it is loaded, and the robot can’t load until it is back. Each cycle takes as long as the slower of the two.',
  need:()=>S.bHit?null:'Get the total under 24 hours.',
  ui:()=>'<label>Arm: seconds per domino <input type="range" id="arm" min="0.3" max="2" step="0.05" value="'+S.arm+'"><output id="armo"></output></label><label>Robot trip <input type="range" id="trip" min="1" max="8" step="0.25" value="'+S.trip+'"><output id="tripo"></output></label>',
  input(t){if(t.id==='arm')S.arm=+t.value;if(t.id==='trip')S.trip=+t.value;if(totalH(S.arm,S.trip)<=24&&!S.bHit){S.bHit=1;count('story/PhysLab/domino/bottleneck-hit');}bSync();},
  draw(){ctx.fillStyle='#f6f6f3';ctx.fillRect(0,0,W,H);const la=S.arm*TRAY/60,cy=cycleMin(S.arm,S.trip),tot=totalH(S.arm,S.trip),slowA=la>=S.trip;
    T('One cycle (minutes)',60,70,{s:18,w:700});const sc=420/10;
    [['Arm loads 300 chutes',la,slowA],['Robot drives, lines up, drops',S.trip,!slowA]].forEach((b,i)=>{const y=100+i*80;T(b[0],60,y,{s:16,w:700,c:b[2]?C.red:C.ink});ctx.fillStyle='#eef0f2';rr(60,y+10,420,40,6);ctx.fill();ctx.fillStyle=b[2]?C.red:C.blue;rr(60,y+10,Math.min(420,b[1]*sc),40,6);ctx.fill();T(f1(b[1])+' min',490,y+38,{s:16,w:700});if(b[2])pill('bottleneck',560+40,y+30,{bg:C.red,c:'#fff',s:13});});
    T('cycle = the longer one = '+f1(cy)+' min',60,300,{s:20,w:700});
    T('342 trays × '+f1(cy)+' min = '+f1(tot)+' hours',60,340,{s:20,w:700,c:tot<=24?C.good:C.red});
    ctx.fillStyle='#eef0f2';rr(60,370,560,32,6);ctx.fill();ctx.fillStyle=tot<=24?C.good:C.red;rr(60,370,Math.min(560,560*tot/48),32,6);ctx.fill();seg(60+280,362,60+280,410,C.ink,2);T('24 h',340,428,{s:14,a:'center',w:700});T('48 h',620,428,{s:14,a:'right',c:C.mute});
    tile(700,40,460,124,'Dominoes per hour',Math.round(TRAY/cy*60).toLocaleString(),'= 300 ÷ cycle time');tile(700,180,460,124,'Speed up the faster job?','No change','until it becomes the slow one');
    T('The real loading station used a robotic arm and 300 chutes;',700,360,{s:15,c:C.mute});T('arm and trip times here are my model.',700,382,{s:15,c:C.mute});}},
/* 4 */{ch:4,uiStatic:true,uiSync:pSync,replay(){S.pT=0;S.seed++;},
  cap:()=>S.pOk&&S.pFail?'One misplaced domino stops the whole mural. That is why the robot tracks markers on the floor with cameras: being fast is useless without being exact.':
    'Speed isn’t enough. Each domino must stand close enough to hit the next, and in line with it. <b>Make the placement sloppy, then careful, and topple the row.</b>',
  alt:'A falling domino reaches only about its own height forward, and only hits if the next one is in front of it, not off to the side.',
  need:()=>S.pOk&&S.pFail?null:(S.pFail?'Now make it careful enough for the whole row to fall.':'Try a sloppy placement first.'),
  ui:()=>'<label>Placement error <input type="range" id="er" min="0" max="20" step="1" value="'+S.er+'"><output id="ero"></output></label><button type="button" class="btn" data-tip="1">▶ Topple it</button>',
  input(t){if(t.id==='er'){S.er=+t.value;S.pT=-1;pSync();}},act(d){if(d.tip){S.pT=0;S.seed++;const c=chain(30,S.er,S.seed);if(c.stop<24)S.pFail=1;else S.pOk=1;}},enter(){S.pT=-1;},
  draw(bt,dt){ctx.fillStyle='#efe9df';ctx.fillRect(0,0,W,H);if(S.pT>=0)S.pT+=dt;const c=chain(30,S.er,S.seed),m=1.2,x0=110,y0=250;
    T('Top view, to scale: each domino 48 mm tall, 24 mm wide, 7.5 mm thick, set 30 mm apart',60,60,{s:15,c:C.mute});
    c.p.forEach((q,i)=>{const fallen=S.pT>=0&&i<c.stop&&S.pT>i*.12,x=x0+q.x*m,y=y0+q.off*m;ctx.fillStyle=i<c.stop||S.pT<0?COLS[i%3]:'#999';
      const w=fallen?DH*m:DT*m,h=DW*m;ctx.fillRect(x,y-h/2,w,h);ctx.strokeStyle='rgba(0,0,0,.4)';ctx.lineWidth=1;ctx.strokeRect(x,y-h/2,w,h);});
    if(S.pT>c.stop*.12+.3){if(c.stop<24){const q=c.p[c.stop];pill('stops here',x0+q.x*m,y0+q.off*m-50,{bg:C.red,c:'#fff',s:14});}else pill('the whole row fell ✓',600,y0-70,{bg:C.good,c:'#fff',s:15});}
    tile(60,430,300,124,'Placement error','± '+S.er+' mm','how far off each one lands');tile(380,430,340,124,'Rule of thumb','gap < height','and in line within half a width');
    T('The real robot found its place with cameras',760,470,{s:15,c:C.mute});T('tracking markers on the floor.',760,492,{s:15,c:C.mute});}}
];
function bSync(){const a=$('armo'),b=$('tripo');if(a)a.textContent=S.arm.toFixed(2)+' s';if(b)b.textContent=S.trip+' min';}
function pSync(){const o=$('ero');if(o)o.textContent='± '+S.er+' mm';}

Story.run({id:'domino',lab:'PhysLab',H:H,off:0,chapters:CH,beats:BEATS,
  title:'Raider PhysLab · How fast can a robot set up 100,000 dominoes? (Rates and bottlenecks, story version)',
  words:[['rate',/rate|per (hour|minute|second)/i],['parallel',/parallel|at once|same time/i],['bottleneck',/bottleneck|slowest/i],['precision',/precis|exact|accura|error/i]],
  order:['102,600 dominoes in 24 hours is about 1.2 every second.','Dropping 300 at once makes the robot about 10 times faster than one-at-a-time.','Two jobs run side by side, and the slower one, the bottleneck, sets the pace.','Every domino must be placed exactly, or the chain stops.'],
  state:{p1:null,u:1,uK:{},uSeen:0,uT:0,arm:1.2,trip:5,bHit:0,er:12,pT:-1,seed:1,pOk:0,pFail:0},
  frozen(S,qs){if(qs.has('p1'))S.p1=qs.get('p1');},
  reset(S){Object.assign(S,{p1:null,u:1,uK:{},uSeen:0,arm:1.2,trip:5,bHit:0,er:12,pT:-1,seed:1,pOk:0,pFail:0});},
  copyLines(S){return['My rate guess: '+({'0.1':'about 1 every 10 seconds','1':'about 1 per second','10':'about 10 per second'}[S.p1]||'(skipped)')+'. (About 1.2 per second.)',
    'Bottleneck: '+(S.bHit?'I got 342 trays under 24 hours (arm '+S.arm.toFixed(2)+' s per domino, trip '+S.trip+' min)':'not finished')+'.'];}});
window.__domModel={rate,cycleMin,totalH,chain,TRAYS};
})();
