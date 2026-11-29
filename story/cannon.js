/* Raider PhysLab story: Can you sink the shot? (Projectiles at an angle, components, range, air drag)
   Built Nov 29, 2026, with the CrunchLabs "$10,000 Tennis Ball Cannon Challenge" (2024) as the hook. The shot here is
   this page's own (a bucket 20 m away), not the episode's. The air model is mine; see the teacher notes in cannon.html. */
(function(){
'use strict';
const {W,FONT,C,ctx,S,$,clamp,lerp,ease,ph,lin,mph,f1,fx1,rr,T,pill,rich,seg,arrow,mul,axes,dot,count}=Story;
const tile=(x,y,w,h,l,v,sub)=>Story.tile(x,y,w,sub?Math.max(h,124):h,l,v,sub);
const H=624,G=9.8;

/* ---------- the model ---------- */
/* Tennis ball: 57 g, 6.7 cm across; drag coefficient 0.55 (a fuzzy ball); air 1.2 kg/m³ */
const MB=.057,DB=.067,AB=Math.PI*DB*DB/4,CD=.55,KD=.5*1.2*CD*AB/MB,VT=Math.sqrt(G/KD);
const V0=16,TGT=20,CUP=.3;   /* launcher speed 16 m/s; bucket 20 m away, 30 cm hit zone each side */
const rad=d=>d*Math.PI/180;
const cache={};
function shot(v,deg,air){const key=v+'|'+deg+'|'+(air?1:0);if(cache[key])return cache[key];const th=rad(deg);let x=0,y=0,vx=v*Math.cos(th),vy=v*Math.sin(th),t=0;const dt=.004,p=[[0,0,0,vx,vy]];
  while(t<12){const s=air?Math.hypot(vx,vy):0;vx+=-KD*s*vx*dt;vy+=(-G-KD*s*vy)*dt;x+=vx*dt;y+=vy*dt;t+=dt;if(y<0){const f=p[p.length-1],u=f[2]/(f[2]-y);x=lerp(f[1],x,u);t=lerp(f[0],t,u);p.push([t,x,0,vx,vy]);break;}p.push([t,x,y,vx,vy]);}
  const r={p,R:p[p.length-1][1],T:p[p.length-1][0],top:Math.max(...p.map(q=>q[2]))};cache[key]=r;return r;}
function at(r,t){const i=clamp(Math.round(t/.004),0,r.p.length-1);return r.p[i];}
const R0=(v,deg)=>v*v*Math.sin(2*rad(deg))/G;

/* ---------- drawing ---------- */
const X0=70,GY=400,PXM=32,PX=x=>X0+x*PXM,PY=y=>GY-y*PXM;
function field(o){o=o||{};const g=ctx.createLinearGradient(0,0,0,GY);g.addColorStop(0,'#86bfe9');g.addColorStop(1,'#dff0fb');ctx.fillStyle=g;ctx.fillRect(0,0,W,GY);
  ctx.fillStyle='#6f9e3f';ctx.fillRect(0,GY,W,26);ctx.fillStyle='#5e8a35';ctx.fillRect(0,GY+26,W,8);ctx.fillStyle='#fff';ctx.fillRect(0,GY+34,W,H-GY-34);
  for(let m=0;m<=30;m+=5){const x=PX(m);seg(x,GY+26,x,GY+34,'#fff',2);T(m+' m',x,GY+52,{s:13,c:C.mute,a:'center'});}
  if(o.bucket!==false)bucket(o.bucket||TGT);}
function bucket(xm){const x=PX(xm);ctx.save();ctx.fillStyle='#d23b2f';ctx.beginPath();ctx.moveTo(x-12,GY-22);ctx.lineTo(x+12,GY-22);ctx.lineTo(x+9,GY);ctx.lineTo(x-9,GY);ctx.closePath();ctx.fill();ctx.fillStyle='#8f1f17';ctx.beginPath();ctx.ellipse(x,GY-22,12,3.5,0,0,7);ctx.fill();ctx.restore();}
function launcher(deg){const x=PX(0),y=GY;ctx.save();ctx.strokeStyle='#4b5157';ctx.lineWidth=3;seg(x-12,y,x,y-14,'#4b5157',3);seg(x+12,y,x,y-14,'#4b5157',3);ctx.translate(x,y-14);ctx.rotate(-rad(deg));
  const g=ctx.createLinearGradient(0,-7,0,7);g.addColorStop(0,'#9aa3ac');g.addColorStop(1,'#5d656d');ctx.fillStyle=g;rr(-10,-7,46,14,4);ctx.fill();ctx.fillStyle='#2f3338';rr(30,-8,8,16,2);ctx.fill();ctx.restore();}
function ball(xm,ym,o){o=o||{};const x=PX(xm),y=PY(ym)-14;ctx.save();if(o.alpha!=null)ctx.globalAlpha*=o.alpha;const r=o.r||7;const g=ctx.createRadialGradient(x-r*.3,y-r*.3,1,x,y,r);g.addColorStop(0,'#f3ff7a');g.addColorStop(1,'#bcd22a');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(x-r*.9,y,r*.75,-.9,.9);ctx.stroke();ctx.beginPath();ctx.arc(x+r*.9,y,r*.75,Math.PI-.9,Math.PI+.9);ctx.stroke();ctx.restore();}
function path(r,t1,o){o=o||{};ctx.save();ctx.strokeStyle=o.col||'rgba(255,255,255,.95)';ctx.lineWidth=o.w||2.5;if(o.dash)ctx.setLineDash(o.dash);ctx.beginPath();let first=true;for(const q of r.p){if(q[0]>t1)break;const X=PX(q[1]),Y=Math.max(PY(q[2])-14,4);if(first){ctx.moveTo(X,Y);first=false;}else ctx.lineTo(X,Y);}ctx.stroke();ctx.restore();}
function landPill(r,o){o=o||{};const hit=Math.abs(r.R-TGT)<=CUP;pill(hit?'in the bucket ✓':f1(r.R)+' m'+(o.noMiss?'':(r.R<TGT?' (short)':' (long)')),clamp(PX(r.R),70,W-70),GY-40,{bg:hit?C.good:(o.col||C.ink),c:'#fff',s:13});return hit;}
function mk(g){g.X=t=>g.x+t*g.w/g.tmax;g.Y=v=>g.y-v*g.ys;return g;}

/* ---------- beats ---------- */
const CH=['The question','Split the launch','Range','The bucket','Real air','Your shot'];
const GR=mk({x:810,y:226,w:320,h:130,tmax:90,ys:130/30});
function card(){ctx.save();ctx.fillStyle='rgba(255,255,255,.93)';rr(750,30,410,236,12);ctx.fill();ctx.restore();}

const BEATS=[
/* 0 */{ch:0,cap:()=>S.p1==null?'In a $10,000 trick-shot challenge, friends tried to sink one tennis-ball cannon shot. Here is your launcher: always 16 m/s. <b>Which angle sends the ball farthest?</b>':
    'Hold that guess. First, what an angle does to a launch.',
  alt:'Too low and the ball hits the ground fast. Too high and it goes up but not far. Something in between wins.',
  need:()=>S.p1==null?'Pick an angle.':null,
  ui:()=>S.p1==null?[['30','30°'],['45','45°'],['60','60°'],['tie','30° and 60° tie']].map(v=>'<button type="button" class="choice" data-p1="'+v[0]+'">'+v[1]+'</button>').join(''):'<span class="small">You picked <b>'+(S.p1==='tie'?'30° and 60° tie':S.p1+'°')+'</b>.</span>',
  act(d){if(d.p1&&S.p1==null){S.p1=d.p1;count('story/PhysLab/cannon/angle-'+(d.p1==='45'?'right':'wrong'));}},
  draw(bt){field();const a=30+15*Math.sin(bt*.9)+15;launcher(a);T('Can you sink the shot?',60,90,{s:32,w:700});T('Same launcher speed every time. Only the angle changes.',60,124,{s:18,c:C.mute});
    tile(60,470,250,124,'Launch speed','16 m/s','about 36 mph');tile(330,470,250,124,'Tennis ball','57 g','6.7 cm across');tile(600,470,250,124,'Bucket','20 m away','sink it to win');
    T('Ball drawn larger than life.',880,560,{s:14,c:C.mute});}},
/* 1 */{ch:1,uiStatic:true,uiSync:aSync,cap:'Every launch is two motions at once. <b>Change the angle and launch.</b> The 16 m/s splits into a <b>sideways</b> part, 16 cos θ, and an <b>up</b> part, 16 sin θ. Steeper means more up and less sideways.',
  alt:'Picture the launch arrow as the long side of a right triangle. The bottom side is the sideways speed; the tall side is the up speed.',
  need:()=>Object.keys(S.aSeen).length<3?'Launch at three different angles.':null,
  ui:()=>'<label>Angle <input type="range" id="ang" min="10" max="80" step="1" value="'+S.ang+'"><output id="ango"></output></label><button type="button" class="btn" data-fire="1">▶ Launch</button>',
  input(t){if(t.id==='ang'){S.ang=+t.value;aSync();}},act(d){if(d.fire){S.aT=0;S.aSeen[S.ang]=1;S.aLog.push(S.ang);if(S.aLog.length>4)S.aLog.shift();}},enter(){S.aT=-1;},
  draw(bt,dt){field({bucket:false});if(S.aT>=0)S.aT+=dt;const r=shot(V0,S.ang,0);
    for(const a of S.aLog){if(a===S.ang&&S.aT>=0)continue;const q=shot(V0,a,0);path(q,99,{col:'rgba(255,255,255,.45)',w:2,dash:[5,5]});pill(a+'°: '+f1(q.R)+' m',clamp(PX(q.R),60,W-60),GY+14,{bg:'rgba(255,255,255,.92)',s:12});}
    launcher(S.ang);if(S.aT>=0){const t=Math.min(S.aT,r.T),q=at(r,t);path(r,t);ball(q[1],q[2]);if(S.aT>=r.T)pill(f1(r.R)+' m',PX(r.R),GY-40,{bg:C.ink,c:'#fff',s:13});}
    /* the triangle */
    const cx=790,cy=236,K=10,vx=V0*Math.cos(rad(S.ang)),vy=V0*Math.sin(rad(S.ang));ctx.fillStyle='rgba(255,255,255,.9)';rr(cx-40,cy-200,410,250,12);ctx.fill();
    arrow(cx,cy,cx+vx*K,cy,C.blue,6);arrow(cx+vx*K,cy,cx+vx*K,cy-vy*K,C.red,6);arrow(cx,cy,cx+vx*K,cy-vy*K,C.teal,5);
    T('16 m/s at '+S.ang+'°',cx+vx*K/2-60,cy-vy*K/2-12,{s:16,w:700,c:C.teal});T('sideways '+f1(vx)+' m/s',cx,cy+26,{s:16,w:700,c:C.blue});T('up '+f1(vy)+' m/s',cx+vx*K+10,cy-vy*K/2,{s:16,w:700,c:C.red});
    T('16 × cos '+S.ang+'° = '+f1(vx),60,480,{s:20,c:C.blue,w:700});T('16 × sin '+S.ang+'° = '+f1(vy),60,514,{s:20,c:C.red,w:700});T('cos and sin split the launch into its two parts.',60,548,{s:16,c:C.mute});}},
/* 2 */{ch:2,uiStatic:true,uiSync:aSync,cap:'The up part sets the time in the air: up and back takes 2 × (up speed) ÷ 9.8. The sideways part times that time is the range. <b>Slide the angle</b>: the product peaks at <b>45°</b>, and 30° matches 60°.',
  alt:'A low shot is fast sideways but lands quickly. A high shot stays up long but creeps sideways. 45° balances the two.',
  need:()=>S.rMax<60||S.rMin>30?'Slide the angle from below 30° to above 60°.':null,
  ui:()=>'<label>Angle <input type="range" id="ang" min="5" max="85" step="1" value="'+S.ang+'"><output id="ango"></output></label>',
  input(t){if(t.id==='ang'){S.ang=+t.value;S.rMax=Math.max(S.rMax,S.ang);S.rMin=Math.min(S.rMin,S.ang);aSync();}},
  draw(bt){field({bucket:false});launcher(S.ang);const vx=V0*Math.cos(rad(S.ang)),vy=V0*Math.sin(rad(S.ang)),tt=2*vy/G,R=vx*tt;
    for(const a of[30,60])path(shot(V0,a,0),99,{col:'rgba(255,255,255,.4)',w:2,dash:[4,5]});path(shot(V0,S.ang,0),99);
    pill(f1(R)+' m',clamp(PX(R),60,W-60),GY-40,{bg:C.ink,c:'#fff',s:13});
    /* time box: sideways speed × time */
    const bx=60,by=470;T('time in the air',bx,by+10,{s:15,c:C.mute});rich([['2 × ',C.ink,500],[f1(vy),C.red,700],[' ÷ 9.8 = ',C.ink,500],[fx1(tt)+' s',C.violet,700]],bx,by+42,22);
    T('range = sideways × time',bx,by+86,{s:15,c:C.mute});rich([[f1(vx),C.blue,700],[' × ',C.ink,500],[fx1(tt),C.violet,700],[' = ',C.ink,500],[f1(R)+' m',C.ink,800]],bx,by+118,22);
    /* range vs angle */
    card();axes(GR,{yt:[0,10,20,30],ys:GR.ys,tmax:90,tstep:15,tl:a=>a+'°',xl:' ',title:'Range (m), no air, by angle',subx:0});
    ctx.save();ctx.strokeStyle=C.ink;ctx.lineWidth=3;ctx.beginPath();for(let a=0;a<=90;a++){const y=GR.Y(R0(V0,a));if(a)ctx.lineTo(GR.X(a),y);else ctx.moveTo(GR.X(a),y);}ctx.stroke();ctx.restore();
    seg(GR.X(30),GR.Y(R0(V0,30)),GR.X(60),GR.Y(R0(V0,60)),C.violet,2,[4,4]);T('30° = 60°',GR.X(45),GR.Y(R0(V0,30))+18,{s:13,c:C.violet,a:'center',w:700});
    dot(GR.X(S.ang),GR.Y(R),7,'#fff',C.ink);T('best: 45° → 26.1 m',GR.X(45),GR.Y(26.1)-10,{s:13,w:700,a:'center'});
    T('Range is a “box”: sideways speed tall, time in the air wide.',420,592,{s:15,c:C.mute});}},
/* 3 */{ch:3,uiStatic:true,uiSync:aSync,cap:()=>S.hits.length>=2?'Two angles sink it: a low, quick shot and a high, slow one. In the low shot the ball is in the air about half as long. Same range, very different trip.':
    (S.hits.length?'In the bucket. <b>Find the other angle that also works.</b> Remember 30° and 60°.':'The bucket is 20 m away. No air yet. <b>Find an angle that sinks it.</b> Hint: 20 m is less than the 26 m best, so more than one angle works.'),
  alt:'A range of 20 m needs sin(2θ) = 9.8 × 20 ÷ 16² ≈ 0.77. Two angles give that: one below 45° and one the same distance above.',
  need:()=>S.hits.length<2?(S.hits.length?'Find the second angle.':'Sink the ball in the bucket.'):null,
  ui:()=>'<label>Angle <input type="range" id="ang" min="10" max="80" step="1" value="'+S.ang+'"><output id="ango"></output></label><button type="button" class="btn" data-fire="1">▶ Shoot</button><span class="small">'+(S.hits.length?'Hits so far: '+S.hits.map(a=>a+'°').join(', '):'')+'</span>',
  input(t){if(t.id==='ang'){S.ang=+t.value;aSync();}},act(d){if(d.fire){S.bT=0;S.bTries++;S.bAng=S.ang;}},enter(){S.bT=-1;},
  draw(bt,dt){field();if(S.bT>=0)S.bT+=dt;launcher(S.ang);
    for(const a of S.hits){path(shot(V0,a,0),99,{col:'rgba(27,115,57,.6)',w:2.5,dash:[6,4]});}
    if(S.bT>=0){const r=shot(V0,S.bAng,0),t=Math.min(S.bT,r.T),q=at(r,t);path(r,t);ball(q[1],q[2]);if(S.bT>=r.T){const hit=landPill(r);if(hit&&!S.hits.some(a=>Math.abs(a-S.bAng)<10)){S.hits.push(S.bAng);count('story/PhysLab/cannon/bucket-'+S.hits.length);}}}
    tile(60,470,260,96,'Shots',String(S.bTries));
    if(S.hits.length>=2){const a=Math.min(...S.hits),b=Math.max(...S.hits);tile(340,470,370,124,'Low shot: '+a+'°','in the air '+fx1(shot(V0,a,0).T)+' s','peaks at '+f1(shot(V0,a,0).top)+' m');tile(730,470,410,124,'High shot: '+b+'°','in the air '+fx1(shot(V0,b,0).T)+' s','peaks at '+f1(shot(V0,b,0).top)+' m');}}},
/* 4 */{ch:4,cap:()=>S.air?'With air, a fuzzy 57 g ball loses speed fast. The 45° shot lands near 19 m, not 26 m. The best angle drops to about 42°, and low shots now beat high ones. <b>The bucket is out of reach at 16 m/s.</b>':
    'All of that ignored air. A tennis ball is light and fuzzy, so drag is big. <b>Switch the air on.</b>',
  alt:'Drag pushes against the ball’s motion and grows with speed squared. High shots spend longer in the air, so drag takes more from them.',
  need:()=>S.airSeen?null:'Switch the air on.',
  ui:()=>'<span class="seg" role="group" aria-label="Air">'+[[0,'No air'],[1,'With air']].map(a=>'<button type="button" data-air="'+a[0]+'" aria-pressed="'+(S.air===a[0])+'">'+a[1]+'</button>').join('')+'</span>',
  act(d){if(d.air!=null){S.air=+d.air;if(S.air)S.airSeen=1;S.wT=0;}},enter(){S.wT=0;},replay(){S.wT=0;},
  draw(bt,dt){S.wT+=dt;field();launcher(45);const angs=[30,45,60];
    angs.forEach((a,i)=>{const n=shot(V0,a,0),w=shot(V0,a,1),r=S.air?w:n,t=Math.min(S.wT,r.T);path(n,99,{col:'rgba(255,255,255,'+(S.air?.35:.9)+')',w:2,dash:S.air?[5,5]:null});if(S.air){path(w,t,{col:['#2563c9','#1c1c1f','#C11430'][i],w:3});const q=at(w,t);ball(q[1],q[2]);if(S.wT>=w.T)pill(a+'°: '+f1(w.R)+' m',clamp(PX(w.R),60,W-60),GY-40-i*26,{bg:['#2563c9','#1c1c1f','#C11430'][i],c:'#fff',s:12});}});
    card();axes(GR,{yt:[0,10,20,30],ys:GR.ys,tmax:90,tstep:15,tl:a=>a+'°',xl:' ',title:'Range (m) by angle',sub:'no air gray, air red',subx:180});
    ctx.save();ctx.lineWidth=3;ctx.strokeStyle='rgba(0,0,0,.3)';ctx.beginPath();for(let a=0;a<=90;a++){const y=GR.Y(R0(V0,a));if(a)ctx.lineTo(GR.X(a),y);else ctx.moveTo(GR.X(a),y);}ctx.stroke();
    if(S.air){ctx.strokeStyle=C.red;ctx.beginPath();for(let a=2;a<=88;a+=2){const y=GR.Y(shot(V0,a,1).R);if(a>2)ctx.lineTo(GR.X(a),y);else ctx.moveTo(GR.X(a),y);}ctx.stroke();}ctx.restore();
    seg(GR.X(0),GR.Y(TGT),GR.X(90),GR.Y(TGT),C.good,1.5,[6,4]);T('bucket 20 m',GR.X(90),GR.Y(TGT)-6,{s:12,c:C.good,a:'right',w:700});
    tile(60,470,300,124,'Best angle',S.air?'about 42°':'45°',S.air?'18.9 m with air':'26.1 m with no air');tile(380,470,320,124,'Drag at launch',(KD*V0*V0*MB).toFixed(2)+' N','weight is 0.56 N');}},
/* 5 */{ch:5,uiStatic:true,uiSync:aSync,cap:()=>S.mHit?'Sunk, with real air. More speed, and less than 45°. Real launch builders aim from test shots, not from the no-air formula: the model shows the idea, the test finds the number.':
    'Your shot, with real air. The bucket is still 20 m away. <b>Change the speed and the angle until it goes in.</b> Try to use as little speed as you can.',
  alt:'Air takes more from fast, high shots. So add some speed, and aim a bit lower than 45°.',
  need:()=>S.mHit?null:'Sink it with the air on.',
  ui:()=>'<label>Angle <input type="range" id="ang" min="10" max="80" step="1" value="'+S.ang+'"><output id="ango"></output></label><label>Speed <input type="range" id="spd" min="12" max="26" step="0.5" value="'+S.spd+'"><output id="spdo"></output></label><button type="button" class="btn" data-fire="1">▶ Shoot</button>',
  input(t){if(t.id==='ang')S.ang=+t.value;if(t.id==='spd')S.spd=+t.value;aSync();},act(d){if(d.fire){S.mT=0;S.mTries++;S.mShot=[S.spd,S.ang];}},enter(){S.mT=-1;},
  draw(bt,dt){field();if(S.mT>=0)S.mT+=dt;launcher(S.ang);
    if(S.mT>=0){const r=shot(S.mShot[0],S.mShot[1],1),t=Math.min(S.mT,r.T),q=at(r,t);path(r,t,{col:C.red,w:3});ball(q[1],q[2]);if(S.mT>=r.T){const hit=landPill(r,{col:C.red});if(hit&&!S.mHit){S.mHit=1;S.mBest=S.mShot.slice();count('story/PhysLab/cannon/air-hit');}if(hit&&S.mShot[0]<S.mBest[0])S.mBest=S.mShot.slice();}}
    const r=shot(S.spd,S.ang,1);tile(60,470,250,124,'Speed',f1(S.spd)+' m/s',Math.round(mph(S.spd))+' mph');tile(330,470,250,124,'With air this lands at',f1(r.R)+' m','no air: '+f1(R0(S.spd,S.ang))+' m');
    tile(600,470,260,96,'Shots',String(S.mTries));if(S.mHit)tile(880,470,280,124,'Least speed that sank it',f1(S.mBest[0])+' m/s','at '+S.mBest[1]+'°');}}
];
function aSync(){const o=$('ango'),p=$('spdo');if(o)o.textContent=S.ang+'°';if(p)p.textContent=f1(S.spd)+' m/s';}

Story.run({id:'cannon',lab:'PhysLab',H:H,off:0,chapters:CH,beats:BEATS,
  title:'Raider PhysLab · Can you sink the shot? (Projectiles at an angle, story version)',
  words:[['sideways',/sideways|horizontal|cos/i],['up',/\bup\b|vertical|sin/i],['time in the air',/time|hang/i],['45°',/45/],['air drag',/drag|air resistance|air/i]],
  order:['The launch splits into a sideways part and an up part.','The up part decides how long the ball stays in the air.','Sideways speed × time in the air gives the range, which peaks at 45° with no air.','Air drag shortens every shot, and most of all the high ones, so the best angle drops below 45°.'],
  state:{p1:null,ang:45,aT:-1,aSeen:{},aLog:[],rMax:0,rMin:90,hits:[],bT:-1,bTries:0,bAng:45,air:0,airSeen:0,wT:0,spd:16,mT:-1,mTries:0,mHit:0,mShot:[16,45],mBest:[99,45]},
  frozen(S,qs){if(qs.has('p1'))S.p1=qs.get('p1');if(qs.has('air')){S.air=1;S.airSeen=1;}},
  reset(S){Object.assign(S,{p1:null,ang:45,aT:-1,aSeen:{},aLog:[],rMax:0,rMin:90,hits:[],bT:-1,bTries:0,air:0,airSeen:0,spd:16,mT:-1,mTries:0,mHit:0,mBest:[99,45]});},
  copyLines(S){return['My guess for the farthest angle: '+(S.p1?(S.p1==='tie'?'30° and 60° tie':S.p1+'°'):'(skipped)')+'. (With no air it is 45°; with air about 42°.)',
    'Angles that sank the 20 m bucket with no air: '+(S.hits.length?S.hits.map(a=>a+'°').join(' and '):'(none yet)')+(S.bTries?', in '+S.bTries+' shots':'')+'.',
    'With air: '+(S.mHit?'sank it at '+f1(S.mBest[0])+' m/s and '+S.mBest[1]+'°, in '+S.mTries+' shots':'not finished')+'.'];}});
window.__cannonModel={shot,R0,KD,VT,V0};
})();
