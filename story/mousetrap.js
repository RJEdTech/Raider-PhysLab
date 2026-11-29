/* Raider PhysLab story: How does one ball set off 4,000 traps? (Spring energy, the mousetrap car, chain reactions)
   Built Nov 29, 2026 from the Camp CrunchLabs "4,000 Mouse Trap Chain Reaction" episode (2024). The trap, car and
   chain-reaction numbers are a model (see teacher notes in mousetrap.html); the Chicago Pile-1 facts are sourced there. */
(function(){
'use strict';
const {W,FONT,C,ctx,S,$,clamp,lerp,ease,ph,lin,f1,fx1,rr,T,pill,rich,seg,arrow,mul,axes,dot,count}=Story;
const tile=(x,y,w,h,l,v,sub)=>Story.tile(x,y,w,sub?Math.max(h,124):h,l,v,sub);
const H=624,G=9.8;

/* ---------- the model ---------- */
/* One trap: 4.5 cm snap bar; the force at its tip grows from 3 N (closed) to 11 N (set, 180°). Energy = area under torque–angle. */
const ARM=.045,F0=3,F1=11,TQ=th=>ARM*(F0+(F1-F0)*th/Math.PI),EN=th=>ARM*(F0*th+(F1-F0)*th*th/(2*Math.PI)),E=EN(Math.PI);  /* ≈ 0.99 J */
const BALL=.0027;   /* ping-pong ball, 2.7 g */
/* the mousetrap car: 250 g, 5 cm drive wheels, 4 mm axle, grip and rolling resistance */
const CAR=.25,RW=.05,RA=.004,GRIP=.6*.5*CAR*G,RR=.03*CAR*G;
const carFor=L=>{const Fs=E/(2*L),push=Fs*RA/RW;return{Fs,push,pull:2*L,dist:2*L*RW/RA,spin:push>GRIP,stuck:push<RR};};
/* the chain reaction: 4,000 traps in 80 × 50, 2 balls each, landing anywhere within 0.6 m; a ball that lands within ~10 × 10 cm of a set trap trips it */
const NX=80,NY=50,NT=NX*NY,REACH=.6,ZONE=.01;
const pTrip=s=>Math.min(1,ZONE/(s*s));

/* ---------- drawing ---------- */
function trap(x,y,sc,th,o){o=o||{};/* side view; th = bar angle from closed (0) to set (π) */
  ctx.save();ctx.translate(x,y);ctx.scale(sc,sc);
  const g=ctx.createLinearGradient(0,-1,0,1);g.addColorStop(0,'#d9b27a');g.addColorStop(1,'#b8884c');ctx.fillStyle=g;rr(-5,0,10,1,.15);ctx.fill();
  ctx.strokeStyle='rgba(120,80,40,.35)';ctx.lineWidth=.05;for(let i=-4;i<5;i+=1.3){ctx.beginPath();ctx.moveTo(i,.2);ctx.quadraticCurveTo(i+.6,.5,i+1.1,.8);ctx.stroke();}
  /* spring coil at the hinge */
  ctx.strokeStyle='#8d949c';ctx.lineWidth=.12;for(let i=0;i<5;i++){ctx.beginPath();ctx.ellipse(-.3+i*.15,-.35,.12,.35,0,0,7);ctx.stroke();}
  /* trigger plate */
  ctx.fillStyle='#c9cdd2';rr(2.2,-.25,1.6,.25,.08);ctx.fill();
  /* the snap bar: pivot at (0,-.35), length 4.5 cm (sc per cm) */
  const a=th,bx=Math.cos(a)*4.5,by=-.35-Math.sin(a)*4.5;ctx.strokeStyle='#5f666e';ctx.lineWidth=.22;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(0,-.35);ctx.lineTo(bx,by);ctx.stroke();
  if(o.ball){ctx.fillStyle='#fffdf6';ctx.beginPath();ctx.arc(o.ball[0],o.ball[1],1.0,0,7);ctx.fill();ctx.strokeStyle='#d3c9b2';ctx.lineWidth=.06;ctx.stroke();}
  ctx.restore();return[x+bx*sc,y+by*sc];}
function ppBall(x,y,r){ctx.save();const g=ctx.createRadialGradient(x-r*.35,y-r*.35,r*.1,x,y,r);g.addColorStop(0,'#fff');g.addColorStop(1,'#e8e0cf');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.strokeStyle='rgba(150,140,120,.5)';ctx.lineWidth=1;ctx.stroke();ctx.restore();}
function mk(g){g.X=t=>g.x+t*g.w/g.tmax;g.Y=v=>g.y-v*g.ys;return g;}
function bar(x,y,w,h,frac,col,label,val){ctx.save();ctx.fillStyle='#eef0f2';rr(x,y,w,h,6);ctx.fill();ctx.fillStyle=col;rr(x,y+h*(1-frac),w,Math.max(2,h*frac),6);ctx.fill();ctx.restore();T(label,x+w/2,y+h+20,{s:14,c:C.mute,a:'center',w:600});T(val,x+w/2,y-8,{s:15,a:'center',w:700});}

/* ---------- the chain reaction (stochastic, on the 80 × 50 grid) ---------- */
const CR={state:null,s:.12,t:0,rnd:mul(7),fired:0,hist:[],flights:[]};
function crReset(s,seed){CR.s=s;CR.state=new Uint8Array(NT);CR.t=0;CR.fired=0;CR.hist=[[0,0]];CR.flights=[];CR.rnd=mul(seed||7);
  const c=(NY>>1)*NX+(NX>>1);CR.flights.push({from:[NX/2+.5,-6],to:c,t0:0,t1:.7});}
function crStep(dt){if(!CR.state)return;const t0=CR.t;CR.t+=dt;const keep=[],land=[];for(const f of CR.flights)(f.t1<=CR.t?land:keep).push(f);CR.flights=keep;
  for(const f of land){if(f.to>=0&&CR.state[f.to]===0){CR.state[f.to]=1;CR.fired++;launch(f.to,f.t1);}}
  if(Math.floor(CR.t*10)!==Math.floor(t0*10))CR.hist.push([CR.t,CR.fired]);}
function launch(i,t){const x=i%NX,y=(i/NX)|0,s=CR.s,p=pTrip(s);for(let b=0;b<2;b++){const r=REACH*Math.sqrt(CR.rnd()),a=CR.rnd()*Math.PI*2,lx=x+r*Math.cos(a)/s,ly=y+r*Math.sin(a)/s,cx=Math.round(lx),cy=Math.round(ly);
  let to=-1;if(cx>=0&&cx<NX&&cy>=0&&cy<NY&&CR.rnd()<p)to=cy*NX+cx;CR.flights.push({from:[x,y],land:[lx,ly],to,t0:t,t1:t+.45+CR.rnd()*.2});}}
const GRID={x:40,y:60,w:640,h:400};
function crDraw(){const cw=GRID.w/NX,ch=GRID.h/NY;ctx.fillStyle='#e9e4da';rr(GRID.x-8,GRID.y-8,GRID.w+16,GRID.h+16,10);ctx.fill();
  for(let i=0;i<NT;i++){const x=GRID.x+(i%NX)*cw,y=GRID.y+((i/NX)|0)*ch;ctx.fillStyle=CR.state&&CR.state[i]?'#55402a':'#cfa66d';ctx.fillRect(x+cw*.12,y+ch*.15,cw*.76,ch*.7);}
  ctx.fillStyle='#fff';let n=0;for(const f of CR.flights){if(n++>700)break;const u=clamp((CR.t-f.t0)/(f.t1-f.t0),0,1),to=f.land||[f.to%NX,(f.to/NX)|0],x=lerp(f.from[0],to[0],u),y=lerp(f.from[1],to[1],u)-Math.sin(u*Math.PI)*3;
    const px=GRID.x+(x+.5)*cw,py=GRID.y+(y+.5)*ch;if(px<GRID.x-20||px>GRID.x+GRID.w+20||py<GRID.y-60||py>GRID.y+GRID.h+20)continue;ctx.beginPath();ctx.arc(px,py,2.2+Math.sin(u*Math.PI)*1.6,0,7);ctx.fill();}}

/* ---------- beats ---------- */
const CH=['The question','One trap','Where it goes','Your car','Doubling','4,000 traps','The reactor'];
const GQ=mk({x:720,y:500,w:420,h:270,tmax:Math.PI,ys:270/.55});
const GC=mk({x:730,y:470,w:420,h:260,tmax:12,ys:260/4000});

const BEATS=[
/* 0 */{ch:0,cap:()=>S.p1==null?'4,000 set mousetraps, each holding two ping-pong balls. One ball drops in. Say every ball sets off one new trap. <b>How many rounds until all 4,000 have gone off?</b>':
    'Hold that guess. First, what is stored in one trap, and where it goes when it snaps.',
  alt:'One trap fires two balls. Those two set off two traps, which fire four balls. Keep going until you pass 4,000.',
  need:()=>S.p1==null?'Pick an answer.':null,
  ui:()=>S.p1==null?[['12','About 12 rounds'],['100','About 100 rounds'],['2000','About 2,000 rounds']].map(v=>'<button type="button" class="choice" data-p1="'+v[0]+'">'+v[1]+'</button>').join(''):'<span class="small">You picked <b>about '+Number(S.p1).toLocaleString()+' rounds</b>.</span>',
  act(d){if(d.p1&&S.p1==null){S.p1=d.p1;count('story/PhysLab/mousetrap/rounds-'+(d.p1==='12'?'right':'wrong'));}},
  enter(){if(!CR.state||CR.s!==.1)crReset(.1,3);},
  draw(bt,dt){if(bt>1.2)crStep(dt*.6);if(CR.t>7)crReset(.1,3+((bt*10)|0));crDraw();
    T('How does one ball set off 4,000 traps?',720,110,{s:28,w:700});T('A real chain reaction built by an engineering team,',720,146,{s:17,c:C.mute});T('and the same math as a nuclear reactor.',720,170,{s:17,c:C.mute});
    tile(720,210,210,112,'Traps','4,000','set, in a grid');tile(950,210,210,112,'Balls per trap','2','ping-pong, 2.7 g');
    T('Each trap is drawn to scale for a 10 cm trap; the balls are drawn larger.',720,450,{s:14,c:C.mute});}},
/* 1 */{ch:1,uiStatic:true,uiSync:aSync,cap:'Set one trap. <b>Drag the bar back to 180°.</b> The spring pushes back harder the farther you go. The work you do is stored in the spring: the <b>area under the torque line</b>, about 1 joule.',
  alt:'Torque is the twisting push of the spring. Each small turn of the bar takes torque × angle of work. Add them up and you get the shaded area.',
  need:()=>S.th<3.1?'Drag the slider (or the bar) all the way to 180°.':null,
  ui:()=>'<label>Bar angle <input type="range" id="th" min="0" max="180" step="1" value="'+Math.round(S.th*180/Math.PI)+'"><output id="tho"></output></label>',
  input(t){if(t.id==='th'){S.th=+t.value*Math.PI/180;aSync();}},
  draw(){ctx.fillStyle='#f4efe6';ctx.fillRect(0,0,660,H);const tip=trap(320,400,52,S.th);
    const F=F0+(F1-F0)*S.th/Math.PI,ux=Math.sin(S.th),uy=Math.cos(S.th);arrow(tip[0],tip[1],tip[0]+ux*F*8,tip[1]+uy*F*8,C.red,6);pill('spring pushes it shut: '+f1(F)+' N',clamp(tip[0]+ux*F*8,120,560),tip[1]+uy*F*8+(uy<0?-20:24),{bg:C.red,c:'#fff',s:14});
    T('trigger end',320+3*52,400+30,{s:14,c:C.mute,a:'center'});
    T('Side view, to scale (×5)',40,40,{s:14,c:C.mute});T('bar: 4.5 cm',320,520,{s:15,a:'center',c:C.mute});
    axes(GQ,{yt:[0,.1,.2,.3,.4,.5],ys:GQ.ys,tmax:Math.PI,noT:true,xl:'bar angle',title:'Spring torque (N·m)',sub:'= force × 4.5 cm',subx:170});
    [0,45,90,135,180].forEach(d=>{const x=GQ.X(d*Math.PI/180);seg(x,GQ.y,x,GQ.y+5,C.gray,1.5);T(d+'°',x,GQ.y+21,{s:14,c:C.mute,a:'center'});});
    ctx.fillStyle='rgba(193,20,48,.25)';ctx.beginPath();ctx.moveTo(GQ.X(0),GQ.y);for(let i=0;i<=40;i++){const a=S.th*i/40;ctx.lineTo(GQ.X(a),GQ.Y(TQ(a)));}ctx.lineTo(GQ.X(S.th),GQ.y);ctx.closePath();ctx.fill();
    seg(GQ.X(0),GQ.Y(TQ(0)),GQ.X(Math.PI),GQ.Y(TQ(Math.PI)),'rgba(0,0,0,.25)',2,[5,5]);seg(GQ.X(0),GQ.Y(TQ(0)),GQ.X(S.th),GQ.Y(TQ(S.th)),C.ink,3.5);dot(GQ.X(S.th),GQ.Y(TQ(S.th)),6,'#fff',C.ink);
    tile(700,40,215,96,'Torque now',TQ(S.th).toFixed(2)+' N·m');tile(930,40,230,96,'Energy stored',EN(S.th).toFixed(2)+' J');
    T('A trapezoid: ½ × (0.14 + 0.50) × π ≈ 1.0 J',720,580,{s:17,c:C.mute,alpha:S.th>3.1?1:0});},
  down(x,y){if(x<660){this.move(x,y);return true;}},move(x,y){const a=Math.atan2(400-18-y,x-320);S.th=clamp(a<-Math.PI/2?a+2*Math.PI:a,0,Math.PI);aSync();}},
/* 2 */{ch:2,dur:7,cap:'Snap. The ball jumps about 1.3 m, so it left at 5 m/s carrying ½mv² = <b>0.03 J</b>: about 3% of the spring’s 1 J. The rest goes into the swinging bar, the bang, a shake and some heat.',
  alt:'Energy is never lost, it just goes places you did not want. Only a thin slice ends up in the ball.',
  draw(bt){ctx.fillStyle='#f4efe6';ctx.fillRect(0,0,660,H);const snap=bt>1,u=clamp((bt-1)/.08,0,1),th=snap?Math.PI*(1-u):Math.PI,fl=clamp((bt-1.05)/1.03,0,1),h=fl<.5?1.3*(1-Math.pow(1-fl*2,2)):1.3*(1-Math.pow(fl*2-1,2));
    const PXM=300;T('Close-up',60,60,{s:14,c:C.mute,w:700});trap(250,200,26,th,{ball:snap?null:[-3.4,-2.0]});if(snap&&bt<1.3)arrow(250+26*1.5,200-26*3.2,250+26*3.4,200-26*1.6,C.red,4);
    seg(40,250,640,250,C.line,1);trap(330,557,3,th);ppBall(318+fl*30,548-h*PXM,6);
    seg(600,560,600,560-1.3*PXM,C.gray,1.5,[5,5]);T('1.3 m',608,560-.65*PXM,{s:15,w:700});T('to scale: the trap is 10 cm long',40,600,{s:13,c:C.mute});
    if(bt>1&&bt<1.4)T('SNAP',330,450,{s:40,w:800,c:C.red,a:'center',alpha:1-lin(bt,1.1,.3)});
    const parts=[['ball',.034,C.good],['bar’s swing',.42,C.blue],['sound and shake',.28,C.violet],['heat in the spring',.256,C.amber]];
    T('Where the 0.99 J goes (estimate)',700,60,{s:20,w:700});let y=90;const a=lin(bt,2.2,1.2);
    for(const p of parts){T(p[0]+': '+(p[1]<.1?p[1].toFixed(2):p[1].toFixed(2))+' J',700,y+16,{s:16,w:700});ctx.fillStyle='#eef0f2';rr(700,y+24,440,22,6);ctx.fill();ctx.fillStyle=p[2];rr(700,y+24,Math.max(4,440*p[1]/.99*a),22,6);ctx.fill();y+=62;}
    T('Ball: v = √(2 g h) = √(2 × 9.8 × 1.3) ≈ 5.0 m/s',700,370,{s:17});T('KE = ½ × 0.0027 kg × 5.0² ≈ 0.034 J',700,398,{s:17});
    T('Only the ball part comes from the jump.',700,446,{s:15,c:C.mute});T('The other three slices are rough estimates.',700,468,{s:15,c:C.mute});}},
/* 3 */{ch:3,uiStatic:true,uiSync:cSync,cap:()=>S.cOk?'That lever works. A long lever pulls the string with a smaller force over a longer distance: same energy, but the wheels grip. Engineering Unit 4 is exactly this trade.':
    'Engineering Unit 4: one trap powers a car. A string from the bar wraps the axle. <b>Pick a lever length so the car moves without spinning its wheels.</b>',
  alt:'Same 1 J of work either way. Short lever: big pull over a short string, and the wheels slip. Long lever: gentle pull over a long string.',
  need:()=>S.cOk?null:'Find a lever length where the wheels grip and the car still moves.',
  ui:()=>'<label>Lever length <input type="range" id="lv" min="2" max="60" step="1" value="'+S.lv+'"><output id="lvo"></output></label>',
  input(t){if(t.id==='lv'){S.lv=+t.value;const c=carFor(S.lv/100);if(!c.spin&&!c.stuck)S.cOk=1;S.cT=0;cSync();}},enter(){S.cT=0;},
  draw(bt,dt){S.cT+=dt;const c=carFor(S.lv/100),L=S.lv/100;ctx.fillStyle='#f4efe6';ctx.fillRect(0,0,660,H);
    const go=!c.spin&&!c.stuck,x0=120+(go?Math.min(S.cT*60,300):0);seg(20,470,640,470,'#9b8a72',3);
    /* car: base, wheels, lever */
    ctx.fillStyle='#d9b27a';rr(x0-60,420,170,14,3);ctx.fill();const wr=34,sp=c.spin?S.cT*20:(go?S.cT*60/wr:0);
    for(const wx of[x0-40,x0+95]){ctx.save();ctx.translate(wx,470-wr);ctx.rotate(sp);ctx.fillStyle='#2f3338';ctx.beginPath();ctx.arc(0,0,wr,0,7);ctx.fill();ctx.fillStyle='#9aa1a8';ctx.beginPath();ctx.arc(0,0,wr*.55,0,7);ctx.fill();seg(-wr*.5,0,wr*.5,0,'#2f3338',3);ctx.restore();}
    const pl=Math.min(L*560,330),ang=-Math.PI*.42;seg(x0+40,420,x0+40+Math.cos(ang)*pl,420+Math.sin(ang)*pl,'#5f666e',4);seg(x0+40+Math.cos(ang)*pl,420+Math.sin(ang)*pl,x0-40,470-wr,'#b8323a',1.5);
    if(c.spin){for(let i=0;i<6;i++)seg(x0-40-wr-6-i*7,470-4-i*3,x0-40-wr-16-i*7,470-8-i*3,'rgba(120,100,80,.6)',2);pill('wheels spin: the push beats the grip',330,90,{bg:C.red,c:'#fff',s:15});}
    else if(c.stuck)pill('too gentle: the push can’t beat rolling friction',330,90,{bg:C.red,c:'#fff',s:15});else pill('it rolls ✓',330,90,{bg:C.good,c:'#fff',s:15});
    T('Lever drawn shortened when it is long.',40,600,{s:13,c:C.mute});
    tile(700,30,220,104,'String pull',f1(c.Fs)+' N','over '+Math.round(c.pull*100)+' cm');tile(940,30,220,104,'Push at the tire',c.push.toFixed(2)+' N','forward');
    /* push vs limits */
    const bx=720,by=200,bw=420,sc=bw/1.2;ctx.fillStyle='#eef0f2';rr(bx,by,bw,40,6);ctx.fill();ctx.fillStyle=c.spin||c.stuck?C.red:C.good;rr(bx,by,Math.min(bw,c.push*sc),40,6);ctx.fill();
    seg(bx+GRIP*sc,by-12,bx+GRIP*sc,by+52,C.ink,2.5);T('grip limit '+GRIP.toFixed(2)+' N',bx+GRIP*sc,by-18,{s:13,a:'center',w:700});seg(bx+RR*sc,by-12,bx+RR*sc,by+52,C.gray,2.5);T('rolling friction '+RR.toFixed(2)+' N',bx+RR*sc+4,by+70,{s:13,w:700,c:C.mute});
    T('Same energy, traded:',720,340,{s:19,w:700});T('work = force × distance = 1 J',720,370,{s:17});T('average string pull ≈ 1 J ÷ (2 × lever length)',720,398,{s:17});T('push at tire = string pull × (axle ÷ wheel) = × 0.08',720,426,{s:17});
    T(go?'Pushed for about '+f1(c.dist)+' m, then it coasts.':'',720,480,{s:18,w:700,c:C.good});
    T('Model car: 250 g, 5 cm wheels, 4 mm axle.',720,600,{s:13,c:C.mute});}},
/* 4 */{ch:4,dur:9,cap:()=>'One trap fires 2 balls; each sets off a trap, which fires 2 more: 1, 2, 4, 8… That is <b>2ⁿ</b>. After <b>12 rounds</b>, 1 + 2 + 4 + … + 2,048 = 4,095 traps have gone off.'+(S.p1?(S.p1==='12'?' Your guess was right.':''):''),
  alt:'Doubling grows slowly, then all at once. Ten doublings is already over 1,000.',
  draw(bt){const n=Math.min(11,Math.floor(lin(bt,.5,7.5)*11.99));ctx.fillStyle='#fff';ctx.fillRect(0,0,W,H);
    /* tree for the first 6 rounds */
    for(let r=0;r<=Math.min(n,6);r++){const k=1<<r,y=60+r*62;for(let i=0;i<k;i++){const x=30+(i+.5)*560/k;ctx.fillStyle='#cfa66d';ctx.fillRect(x-Math.min(9,280/k),y-5,Math.min(18,560/k-2),10);if(r>0){const px=30+((i>>1)+.5)*560/(k>>1);seg(px,y-62+6,x,y-6,'rgba(90,90,100,.35)',1);}}
      T('round '+r+': '+k,600,y+5,{s:14,w:700});}
    if(n>6)T('…and it keeps doubling',310,500,{s:18,c:C.mute,a:'center'});
    const g=mk({x:790,y:540,w:360,h:320,tmax:11,ys:320/4096});axes(g,{yt:[0,1000,2000,3000,4000],ys:g.ys,tmax:11,tstep:1,tl:r=>r%2?'':String(r),xl:'round',title:'Traps set off (total)',subx:0});
    for(let r=0;r<=n;r++){const tot=(1<<(r+1))-1;ctx.fillStyle=r===n?C.red:'rgba(193,20,48,.45)';const bw=g.w/12-4;ctx.fillRect(g.X(r)-bw/2,g.Y(Math.min(tot,4096)),bw,g.y-g.Y(Math.min(tot,4096)));}
    seg(g.X(0),g.Y(4000),g.X(12),g.Y(4000),C.ink,1.5,[6,5]);T('4,000 traps',g.X(0)+6,g.Y(4000)-8,{s:13,w:700});
    tile(790,30,170,96,'Rounds',String(n+1));tile(975,30,175,96,'Gone off so far',((1<<(n+1))-1).toLocaleString());
    if(n>=11)T('2¹² − 1 = 4,095',g.X(5),g.Y(2600),{s:28,w:700,a:'center',c:C.red});}},
/* 5 */{ch:5,uiStatic:true,uiSync:sSync,replay(){crReset(S.sp/100,11);},
  cap:()=>'Real balls miss. Spread the traps out and a ball is more likely to land between them. <b>Try close and far spacing, then drop the ball.</b> What matters is <b>k</b>: new traps each trap sets off.'+(S.spSeen>=2?' Above k = 1 it takes off; below, it fizzles.':''),
  alt:'k = 2 balls × the chance each one hits a set trap. If k is bigger than 1, each round is bigger than the last.',
  need:()=>S.spSeen>=2?null:'Try a close spacing and a wide one.',
  ui:()=>'<label>Trap spacing <input type="range" id="sp" min="10" max="22" step="1" value="'+S.sp+'"><output id="spo"></output></label><button type="button" class="btn" data-drop="1">▼ Drop the ball</button>',
  act(d){if(d.drop){crReset(S.sp/100,11+S.tries++);const k=2*pTrip(S.sp/100);S.spK[k>1?'hi':'lo']=1;S.spSeen=Object.keys(S.spK).length;}},
  input(t){if(t.id==='sp'){S.sp=+t.value;sSync();}},enter(){crReset(S.sp/100,11);},
  draw(bt,dt){crStep(dt);crDraw();const k=2*pTrip(CR.s);
    axes(GC,{yt:[0,1000,2000,3000,4000],ys:GC.ys,tmax:12,tstep:2,title:'Traps gone off',subx:0});
    ctx.save();ctx.strokeStyle=C.red;ctx.lineWidth=3;ctx.beginPath();CR.hist.forEach((p,i)=>{const X=GC.X(Math.min(p[0],12)),Y=GC.Y(p[1]);if(i)ctx.lineTo(X,Y);else ctx.moveTo(X,Y);});ctx.stroke();ctx.restore();
    tile(730,30,200,104,'k for this spacing',k.toFixed(2),k>1.02?'grows':(k<.98?'fizzles':'just holds'));tile(945,30,205,104,'Gone off',CR.fired.toLocaleString(),'of 4,000');
    T('k = 2 balls × chance each lands on a set trap',730,545,{s:16});T('chance ≈ (10 cm × 10 cm) ÷ spacing²',730,570,{s:16,c:C.mute});
    T('At spacing '+S.sp+' cm, drawn to the same grid.',40,500,{s:13,c:C.mute});}},
/* 6 */{ch:6,uiStatic:true,uiSync:rSync,
  cap:()=>S.rOk?'Held steady. On December 2, 1942, Enrico Fermi’s team pulled control rods out of Chicago Pile-1 until k reached 1, ran it 28 minutes, then pushed the rods back in. Nuclear power plants run on that balance.':
    'Same math inside a reactor. A splitting uranium nucleus frees 2 or 3 neutrons; some split more nuclei. Control rods soak up neutrons. <b>Slide the rods until k = 1 and the reaction holds steady.</b>',
  alt:'Rods in: more neutrons are absorbed, k drops, the reaction fades. Rods out: k climbs above 1 and it grows. Engineers keep it right at 1.',
  need:()=>S.rOk?null:'Hold k at 1.00 so the line goes flat.',
  ui:()=>'<label>Control rods in <input type="range" id="rd" min="0" max="100" step="1" value="'+S.rd+'"><output id="rdo"></output></label>',
  input(t){if(t.id==='rd'){S.rd=+t.value;rSync();}},enter(){S.rN=[100];S.rHold=0;},
  draw(bt,dt){const k=rK();S.rAcc=(S.rAcc||0)+dt;while(S.rAcc>.12){S.rAcc-=.12;const n=S.rN[S.rN.length-1]*k;S.rN.push(clamp(n,1,1e5));if(S.rN.length>120)S.rN.shift();}
    if(Math.abs(k-1)<.006){S.rHold+=dt;if(S.rHold>2.5&&!S.rOk){S.rOk=1;count('story/PhysLab/mousetrap/reactor-held');}}else S.rHold=0;
    /* core picture */
    ctx.fillStyle='#10202e';rr(40,40,600,460,12);ctx.fill();const R=mul(5);const glow=clamp(Math.log10(S.rN[S.rN.length-1])/4,0,1);
    for(let i=0;i<8;i++){const x=90+i*72;ctx.fillStyle='#4f5b66';ctx.fillRect(x,70,26,400);}
    for(let i=0;i<7;i++){const x=126+i*72,depth=S.rd/100*400;ctx.fillStyle='#b9bec4';ctx.fillRect(x+2,70,18,depth);}
    const nn=Math.min(160,Math.round(S.rN[S.rN.length-1]/4));ctx.fillStyle='rgba(120,200,255,'+(.4+glow*.5)+')';for(let i=0;i<nn;i++){const x=60+R()*560,y=60+((R()*440+performance.now()*.05*(1+R()))%430);ctx.beginPath();ctx.arc(x,y,2.2,0,7);ctx.fill();}
    T('fuel',103,494,{s:13,c:'#cfd7df',a:'center'});T('rods',137,494,{s:13,c:'#cfd7df',a:'center'});T('dots: free neutrons (not to scale)',630,490,{s:13,c:'#cfd7df',a:'right'});
    const g=mk({x:730,y:470,w:420,h:260,tmax:120,ys:1});axes(g,{yt:[],ys:1,tmax:120,noT:true,title:'Neutrons (log scale)',subx:0,xl:'time →'});
    [1,10,100,1000,10000].forEach(v=>{const y=g.y-Math.log10(v)/5*g.h;seg(g.x,y,g.x+g.w,y,C.grid,1);T(v.toLocaleString(),g.x-8,y+5,{s:13,c:C.mute,a:'right'});});
    ctx.save();ctx.strokeStyle=k>1.006?C.red:(k<.994?C.blue:C.good);ctx.lineWidth=3;ctx.beginPath();S.rN.forEach((n,i)=>{const X=g.X(i),Y=g.y-Math.log10(n)/5*g.h;if(i)ctx.lineTo(X,Y);else ctx.moveTo(X,Y);});ctx.stroke();ctx.restore();
    tile(730,30,200,104,'k',k.toFixed(3),k>1.006?'growing':(k<.994?'dying out':'steady: critical'));tile(945,30,205,104,'Rods in',S.rd+'%');
    T('Energy check: splitting all of 1 g of uranium-235',730,540,{s:15,c:C.mute});T('gives about as much as 80 billion set mousetraps.',730,562,{s:15,c:C.mute});}}
];
function rK(){return 1.08-.16*S.rd/100;}   /* rods fully out: k 1.08; fully in: 0.92; k = 1 at 50% */
function aSync(){const o=$('tho'),e=$('th');if(o)o.textContent=Math.round(S.th*180/Math.PI)+'° · '+EN(S.th).toFixed(2)+' J';if(e&&document.activeElement!==e)e.value=Math.round(S.th*180/Math.PI);}
function cSync(){const o=$('lvo');if(o)o.textContent=S.lv+' cm';}
function sSync(){const o=$('spo');if(o){const k=2*pTrip(S.sp/100);o.textContent=S.sp+' cm · k = '+k.toFixed(2);}}
function rSync(){const o=$('rdo');if(o)o.textContent=S.rd+'% · k = '+rK().toFixed(3);}

Story.run({id:'mousetrap',lab:'PhysLab',H:H,off:0,chapters:CH,beats:BEATS,
  frame(){},
  title:'Raider PhysLab · How does one ball set off 4,000 traps? (Spring energy and chain reactions, story version)',
  words:[['spring energy',/spring|elastic|stored|potential/i],['work',/work|area|torque/i],['energy losses',/heat|sound|lost|waste|efficien/i],['doubling',/doubl|2\^|2ⁿ|exponential/i],['k',/\bk\b|critical/i],['control rods',/rod|absorb/i]],
  order:['Setting the trap stores about 1 J in the spring: the area under the torque line.','The trap snaps. Only about 3% of that energy goes into the ball.','Each trap fires 2 balls, so if they all hit, the count doubles every round.','When each trap sets off more than one new trap (k > 1), the chain grows; below 1 it fizzles.'],
  state:{p1:null,th:0,lv:4,cOk:0,cT:0,sp:12,spK:{},spSeen:0,tries:0,rd:20,rN:[100],rHold:0,rOk:0},
  frozen(S,qs){if(qs.has('p1'))S.p1=qs.get('p1');if(qs.has('th'))S.th=+qs.get('th')*Math.PI/180;},
  reset(S){Object.assign(S,{p1:null,th:0,lv:4,cOk:0,sp:12,spK:{},spSeen:0,tries:0,rd:20,rN:[100],rHold:0,rOk:0});},
  copyLines(S){return['My guess for the rounds: '+(S.p1?'about '+Number(S.p1).toLocaleString():'(skipped)')+'. (After 12 rounds of doubling, 4,095 traps have gone off.)',
    'My mousetrap car lever: '+S.lv+' cm '+(S.cOk?'(it rolled without wheel spin)':'(not finished)')+'.',
    'Reactor: '+(S.rOk?'I held k at 1':'not finished')+'.'];}});
window.__trapModel={E,EN,TQ,carFor,pTrip,GRIP,RR,rK};
})();
