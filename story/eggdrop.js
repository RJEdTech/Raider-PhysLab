/* Raider PhysLab story: Can an egg survive a fall from space? (Drag, terminal velocity, thin air, impulse)
   Built Nov 29, 2026 from the "Egg Drop From Space" video (Mark Rober, 2022). Facts about the real flight are cited
   in the teacher notes in eggdrop.html. The falling-egg model is mine: it is tuned to the team's 75 mph terminal speed. */
(function(){
'use strict';
const {W,FONT,C,ctx,S,$,clamp,lerp,ease,ph,lin,mph,f1,fx1,rr,T,pill,rich,seg,arrow,tile,axes,dot,count}=Story;
const H=624,G=9.8;

/* ---------- the model ---------- */
/* A large egg: 57 g, 4.4 cm across. Drag coefficient set so its sea-level terminal speed is 75 mph (33.5 m/s), the team's figure. */
const M=.057,D=.044,A=Math.PI*D*D/4,VT0=75/2.23694,RHO0=1.225,CD=2*M*G/(RHO0*A*VT0*VT0),WT=M*G;
const H0=30480;   /* 100,000 ft, where the balloon let go */
/* US Standard Atmosphere (1976): air density in kg/m³ and the speed of sound in m/s by height */
const RHO=[[0,1.225],[5000,.7364],[10000,.4135],[15000,.1948],[20000,.08891],[25000,.04008],[30000,.01841],[35000,.008463]];
function rho(h){h=clamp(h,0,35000);for(let i=0;i<RHO.length-1;i++)if(h<=RHO[i+1][0]){const f=(h-RHO[i][0])/(RHO[i+1][0]-RHO[i][0]);return Math.exp(lerp(Math.log(RHO[i][1]),Math.log(RHO[i+1][1]),f));}return RHO[RHO.length-1][1];}
const drag=(v,h)=>.5*rho(h)*CD*A*v*v;
/* No air: v = g t, lands after √(2h/g) */
const NT=Math.sqrt(2*H0/G),NV=G*NT;
/* With air: step it forward in time and keep a sample every 0.1 s */
const AIR=(function(){const out=[];let h=H0,v=0,t=0;const dt=.01;let k=0;while(h>0){if(k%10===0)out.push({t,h,v,d:drag(v,h)});const a=G-drag(v,h)/M;v+=a*dt;h-=v*dt;t+=dt;k++;}out.push({t,h:0,v,d:drag(v,0)});return out;})();
const AT=AIR[AIR.length-1].t,AV=AIR[AIR.length-1].v;
const PK=AIR.reduce((a,b)=>b.v>a.v?b:a);
function airAt(t){const i=clamp(Math.floor(t/.1),0,AIR.length-1);return AIR[i];}
/* Landing: same change in momentum, different stopping distance */
const P0=M*VT0;   /* 1.91 kg·m/s */
const SURF=[{k:'concrete',n:'Concrete',d:.001,res:'cracks',bg:'#b7b4ad'},{k:'lawn',n:'A lawn',d:.02,res:'cracks',bg:'#6f9a45'},{k:'mattress',n:'A mattress',d:.30,res:'survived the team’s test',bg:'#e9e4ef'},{k:'airbag',n:'An airbag',d:.60,res:'gentler still',bg:'#f2d9a6'}];
const stopF=d=>M*VT0*VT0/(2*d),stopT=d=>2*d/VT0;
/* Your build: egg + capsule 100 g, capsule 8.7 cm across (Cd 0.8), round parachute Cd 1.5 */
const BM=.1,BCA=.8*.006;
function buildFall(hh,dia){const CA=BCA+1.5*Math.PI*dia*dia/4;let y=hh,v=0,t=0;const dt=.002,p=[[0,hh,0]];while(y>0&&t<30){v+=(G-.5*RHO0*CA*v*v/BM)*dt;y-=v*dt;t+=dt;p.push([t,Math.max(y,0),v]);}return{p,v,t,vt:Math.sqrt(2*BM*G/(RHO0*CA))};}

/* ---------- drawing ---------- */
const CX0=40,CX1=330,TOPY=40,GY=560,PY=h=>GY-h*(GY-TOPY)/32000;
function egg(x,y,r,o){o=o||{};ctx.save();ctx.translate(x,y);if(o.rot)ctx.rotate(o.rot);if(o.sx)ctx.scale(o.sx,o.sy||1);if(o.alpha!=null)ctx.globalAlpha*=o.alpha;
  const g=ctx.createRadialGradient(-r*.35,-r*.45,r*.1,0,0,r*1.5);g.addColorStop(0,'#fffdf8');g.addColorStop(.55,'#f4ecdc');g.addColorStop(1,'#d6c6a8');
  ctx.beginPath();ctx.moveTo(0,-r*1.32);ctx.bezierCurveTo(r*.78,-r*1.32,r*1.02,-r*.1,r,r*.18);ctx.bezierCurveTo(r*.98,r*.86,r*.55,r*1.0,0,r*1.0);ctx.bezierCurveTo(-r*.55,r*1.0,-r*.98,r*.86,-r,r*.18);ctx.bezierCurveTo(-r*1.02,-r*.1,-r*.78,-r*1.32,0,-r*1.32);ctx.closePath();
  ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='rgba(120,100,70,.55)';ctx.lineWidth=Math.max(1,r*.06);ctx.stroke();
  if(o.crack){ctx.strokeStyle='#5b4a30';ctx.lineWidth=Math.max(1.2,r*.07);ctx.beginPath();ctx.moveTo(-r*.9,-r*.05);ctx.lineTo(-r*.45,r*.2);ctx.lineTo(-r*.15,-r*.12);ctx.lineTo(r*.2,r*.22);ctx.lineTo(r*.5,-r*.05);ctx.lineTo(r*.92,r*.15);ctx.stroke();}
  ctx.restore();}
function balloon(x,y,s,o){o=o||{};ctx.save();ctx.translate(x,y);if(o.alpha!=null)ctx.globalAlpha*=o.alpha;
  const g=ctx.createRadialGradient(-s*.3,-s*.35,s*.1,0,0,s);g.addColorStop(0,'rgba(255,255,255,.98)');g.addColorStop(1,'rgba(214,222,232,.92)');
  ctx.beginPath();ctx.ellipse(0,0,s,s*.92,0,0,7);ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='rgba(140,150,165,.6)';ctx.lineWidth=1;ctx.stroke();
  ctx.fillStyle='#c9d1db';ctx.beginPath();ctx.moveTo(-s*.12,s*.9);ctx.lineTo(s*.12,s*.9);ctx.lineTo(s*.05,s*1.08);ctx.lineTo(-s*.05,s*1.08);ctx.fill();
  seg(0,s*1.08,0,s*1.08+(o.cord||s*1.4),'rgba(230,235,240,.9)',1.2);ctx.restore();}
function sky(x0,y0,x1,y1){const g=ctx.createLinearGradient(0,y0,0,y1);g.addColorStop(0,'#05081a');g.addColorStop(.18,'#0e1d4a');g.addColorStop(.5,'#2457a3');g.addColorStop(.82,'#6fb0e6');g.addColorStop(1,'#cfe7f8');ctx.fillStyle=g;ctx.fillRect(x0,y0,x1-x0,y1-y0);}
function column(o){o=o||{};ctx.save();rr(CX0,8,CX1-CX0,GY-8+24,12);ctx.clip();sky(CX0,8,CX1,GY);
  /* stars where the air is thin */
  for(let i=0;i<26;i++){const sx=CX0+((i*97)%(CX1-CX0)),sy=TOPY-14+((i*53)%120);ctx.fillStyle='rgba(255,255,255,'+(.25+((i*7)%5)/10)+')';ctx.fillRect(sx,sy,1.6,1.6);}
  if(o.dots){/* dots for air: one dot stands for the same amount of air at every height */
    for(let b=0;b<32;b++){const n=Math.round(rho(b*1000+500)/RHO0*28),y0=PY(b*1000+1000),y1=PY(b*1000);for(let i=0;i<n;i++){const u=((i*0.618+b*0.31)%1),w=((i*0.377+b*0.17)%1);ctx.fillStyle='rgba(255,255,255,.55)';ctx.fillRect(CX0+70+u*(CX1-CX0-80),y0+w*(y1-y0),2,2);}}}
  /* Everest to scale */
  ctx.fillStyle='#5d6a7a';ctx.beginPath();ctx.moveTo(CX0+150,GY);ctx.lineTo(CX0+205,PY(5200));ctx.lineTo(CX0+232,PY(8849));ctx.lineTo(CX0+258,PY(6400));ctx.lineTo(CX1+10,GY);ctx.closePath();ctx.fill();
  ctx.fillStyle='#eef2f6';ctx.beginPath();ctx.moveTo(CX0+214,PY(6900));ctx.lineTo(CX0+232,PY(8849));ctx.lineTo(CX0+249,PY(7300));ctx.lineTo(CX0+238,PY(7100));ctx.lineTo(CX0+226,PY(7500));ctx.closePath();ctx.fill();
  ctx.fillStyle='#c9b48a';ctx.fillRect(CX0,GY,CX1-CX0,30);ctx.fillStyle='#b09a6e';ctx.fillRect(CX0,GY+10,CX1-CX0,20);
  /* airliner at 11 km */
  const ay=PY(11000);ctx.fillStyle='#e8ecf0';ctx.beginPath();ctx.ellipse(CX0+215,ay,16,2.6,0,0,7);ctx.fill();ctx.beginPath();ctx.moveTo(CX0+212,ay);ctx.lineTo(CX0+205,ay+7);ctx.lineTo(CX0+209,ay+7);ctx.lineTo(CX0+219,ay);ctx.fill();ctx.beginPath();ctx.moveTo(CX0+201,ay);ctx.lineTo(CX0+198,ay-6);ctx.lineTo(CX0+202,ay-6);ctx.lineTo(CX0+206,ay);ctx.fill();
  for(let k=0;k<=30;k+=5){const y=PY(k*1000);seg(CX0,y,CX0+10,y,'rgba(255,255,255,.7)',1.5);T(k+' km',CX0+14,y+5,{s:13,c:'rgba(255,255,255,.92)',w:600});}
  T('airliners 11 km',CX0+238,ay-8,{s:12,c:'#fff',a:'center',w:600});T('Everest 8.8 km',CX0+232,PY(8849)-8,{s:12,c:'#fff',a:'center',w:600});
  if(!o.noTop){seg(CX0+60,PY(H0),CX1-6,PY(H0),'rgba(255,210,63,.9)',1.5,[5,5]);T('balloon lets go: 30.5 km',CX1-8,PY(H0)-7,{s:12,c:C.flag,a:'right',w:700});}
  ctx.restore();ctx.save();rr(CX0,8,CX1-CX0,GY-8+24,12);ctx.strokeStyle=C.line;ctx.lineWidth=1.5;ctx.stroke();ctx.restore();}
function eggAt(h,o){const y=PY(h);egg(CX0+120,y,9,o);}
function mk(g){g.X=t=>g.x+t*g.w/g.tmax;g.Y=v=>g.y-v*g.ys;return g;}
function forces(x,y,v,h,K,o){o=o||{};const d=drag(v,h),wl=WT*K,dl=d*K;egg(x,y,o.r||34);
  arrow(x+(o.r||34)*1.6,y,x+(o.r||34)*1.6,y+wl,C.blue,9);pill('weight '+(WT).toFixed(2)+' N',x+(o.r||34)*1.6,y+wl+20,{bg:C.blue,c:'#fff',s:14});
  if(dl>2){arrow(x-(o.r||34)*1.6,y,x-(o.r||34)*1.6,y-Math.min(dl,o.cap||1e9),C.red,9);pill('drag '+d.toFixed(2)+' N',x-(o.r||34)*1.6,y-Math.min(dl,o.cap||1e9)-20,{bg:C.red,c:'#fff',s:14});if(o.cap&&dl>o.cap)pill('(longer than shown)',x-(o.r||34)*1.6,y-o.cap-46,{bg:'#fff',s:12});}
  else pill('drag 0 N',x-(o.r||34)*1.6,y-20,{bg:C.red,c:'#fff',s:14});}
function graphFrame(g,o){axes(g,o);}

/* ---------- beats ---------- */
const CH=['The question','Air pushes back','Thin air','The landing','What really happened','Your build'];
const GN=mk({x:440,y:540,w:690,h:310,tmax:80,ys:310/800});
const GA=mk({x:440,y:540,w:560,h:310,tmax:420,ys:310/220});
const GT=mk({x:440,y:300,w:330,h:200,tmax:12,ys:200/40});
const GF=mk({x:760,y:560,w:400,h:190,tmax:40,ys:190/160});

const BEATS=[
/* 0 */{ch:0,cap:()=>S.p1==null?'A weather balloon carries a raw egg 30.5 km up: over 100,000 feet, almost three times higher than airliners fly. Then it lets go. <b>If there were no air at all, how fast would the egg hit the ground?</b>':
    'Hold that guess. First, the case with no air at all, so we can see what air changes.',
  alt:'Just guess. No air means nothing pushes back on the egg, so it keeps speeding up the whole way down.',
  need:()=>S.p1==null?'Pick a speed.':null,
  ui:()=>S.p1==null?[['75','About 75 mph'],['450','About 450 mph'],['1730','About 1,700 mph']].map(v=>'<button type="button" class="choice" data-p1="'+v[0]+'">'+v[1]+'</button>').join(''):'<span class="small">You picked <b>'+({75:'about 75 mph',450:'about 450 mph',1730:'about 1,700 mph'}[S.p1])+'</b>.</span>',
  act(d){if(d.p1&&S.p1==null){S.p1=d.p1;count('story/PhysLab/eggdrop/noair-'+(d.p1==='1730'?'right':'wrong'));}},
  draw(){column();balloon(CX0+120,PY(H0)-34,16,{cord:16});eggAt(H0);
    T('Can an egg survive a fall from space?',380,96,{s:32,w:700});T('A real three-year engineering project, done with a weather balloon and a lot of failed eggs.',380,130,{s:18,c:C.mute});
    tile(380,166,250,124,'Let go at','30.5 km','100,000 ft');tile(650,166,250,124,'The egg','57 g','a large egg');tile(920,166,250,124,'Air at 30 km','1/67','of the air at the ground');
    T('Two speeds to compare:',380,350,{s:20,w:700});T('1. With no air at all (only gravity).',400,388,{s:19});T('2. With real air, which gets thinner the higher you go.',400,420,{s:19});
    T('The egg is drawn much larger than life.',380,540,{s:14,c:C.mute});}},
/* 1 */{ch:0,dur:11.5,cap:'With no air, nothing pushes back. The egg gains 9.8 m/s every second for 79 seconds and hits at <b>773 m/s: about 1,730 mph</b>, over twice the speed of sound. The team worked out the real answer: <b>about 75 mph</b>.',
  alt:'Only gravity acts, so the speed graph is a straight line. Air is what stops that line from climbing forever.',
  draw(bt){const t=clamp((bt-.8)*8,0,NT),h=Math.max(0,H0-.5*G*t*t),v=G*t;column();balloon(CX0+120,PY(H0)-34,16,{cord:16,alpha:t>0?.5:1});eggAt(h,{crack:t>=NT});
    axes(GN,{yt:[0,200,400,600,800],ys:GN.ys,tmax:80,tstep:10,title:'Speed of the egg (m/s)',sub:'no air: a straight line',subx:250});
    seg(GN.X(0),GN.Y(0),GN.X(t),GN.Y(v),C.blue,4);dot(GN.X(t),GN.Y(v),6,'#fff',C.ink);
    seg(GN.X(0),GN.Y(343),GN.X(80),GN.Y(343),C.gray,1.5,[6,5]);T('speed of sound at the ground: 343 m/s',GN.X(1),GN.Y(343)-8,{s:13,c:C.mute});
    tile(440,30,215,96,'Time',f1(t)+' s');tile(675,30,215,96,'Height',f1(h/1000)+' km');tile(910,30,220,96,'Speed',Math.round(mph(v)).toLocaleString()+' mph');
    if(t>=NT){T('Real answer, with air: about 75 mph.',GN.X(2),GN.Y(700),{s:24,w:700,c:C.red,alpha:lin(bt,11,.5)});
      if(S.p1)T(S.p1==='75'?'Your guess matches the real egg, with air. Next: why air does that.':(S.p1==='1730'?'Your guess matches the no-air case. Air changes everything.':'In between. The real egg passes 450 mph high up, then slows. Watch for it.'),GN.X(2),GN.Y(640),{s:17,c:C.mute,alpha:lin(bt,11,.5)});}}},
/* 2 */{ch:1,uiStatic:true,uiSync:spSync,
  cap:'Falling through air, the egg shoves air out of its way, and the air shoves back: <b>drag</b>. Drag grows with speed squared, so twice as fast means four times the push. <b>Slide the speed until drag matches the weight.</b>',
  alt:'The blue arrow is gravity pulling down. It never changes. The red arrow is the air pushing up. It grows as the egg goes faster.',
  need:()=>Math.abs(S.sp-VT0)<1.2?null:'Slide the speed until the two arrows are the same length.',
  ui:()=>'<label>Speed <input type="range" id="sp" min="0" max="60" step="0.5" value="'+S.sp+'"><output id="spo"></output></label>',
  input(t){if(t.id==='sp'){S.sp=+t.value;S.spSeen=Math.max(S.spSeen,S.sp);spSync();}},
  draw(){const v=S.sp,d=drag(v,0);sky(0,0,360,H);ctx.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<14;i++){const y=((i*47+performance.now()*v*.012)%H);seg(70+i*19%220,y,70+i*19%220,y+18+v*.8,'rgba(255,255,255,.55)',1.5);}
    forces(180,300,v,0,300,{cap:250});T('air at the ground',180,590,{s:14,c:'#1c1c1f',a:'center',w:600});
    /* drag vs speed */
    const g=mk({x:470,y:470,w:640,h:330,tmax:60,ys:330/2});
    axes(g,{yt:[0,.5,1,1.5,2],ys:g.ys,tmax:60,tstep:10,tl:t=>String(Math.round(mph(t))),xl:'speed (mph)',title:'Drag on the egg (N)',sub:'grows with speed squared',subx:200});
    ctx.save();ctx.strokeStyle=C.red;ctx.lineWidth=3;ctx.beginPath();for(let i=0;i<=120;i++){const s=i/2,y=g.Y(Math.min(drag(s,0),2.1));if(i)ctx.lineTo(g.X(s),y);else ctx.moveTo(g.X(s),y);}ctx.stroke();ctx.restore();
    seg(g.X(0),g.Y(WT),g.X(60),g.Y(WT),C.blue,2.5,[7,5]);T('weight 0.56 N',g.X(60),g.Y(WT)-8,{s:14,c:C.blue,a:'right',w:700});
    dot(g.X(v),g.Y(Math.min(d,2.1)),7,'#fff',C.ink);
    const hit=Math.abs(v-VT0)<1.2;
    if(hit){seg(g.X(VT0),g.y,g.X(VT0),g.Y(WT),C.good,2,[4,4]);pill('drag = weight at 75 mph',g.X(VT0),g.Y(WT)-30,{bg:C.good,c:'#fff',s:14});}
    rich([['At '+Math.round(mph(v))+' mph: drag ',C.ink,500],[d.toFixed(2)+' N',C.red,700],['  vs  weight ',C.ink,500],['0.56 N',C.blue,700]],470,560,21);
    T(hit?'Balanced. The egg stops speeding up.':(d<WT?'Weight wins: the egg still speeds up.':'Drag wins: the egg slows down.'),470,594,{s:17,c:hit?C.good:C.mute,w:hit?700:500});}},
/* 3 */{ch:1,dur:9.5,cap:'A falling egg speeds up less and less until drag equals weight. Then the net force is zero and the speed holds: <b>terminal velocity</b>. “Terminal” means end: the end speed. Near the ground, about 75 mph.',
  alt:'Look at the purple arrow, the net force. It shrinks as drag grows. When it is gone, the speed line goes flat.',
  draw(bt){const t=clamp((bt-.6)*1.4,0,12),v=VT0*Math.tanh(G*t/VT0),d=drag(v,0),net=WT-d;sky(0,0,360,H);
    forces(180,300,v,0,300);if(net*300>3){arrow(180,360,180,360+net*300,C.violet,7);pill('net '+net.toFixed(2)+' N',250,370+net*150,{bg:C.violet,c:'#fff',s:13});}else pill('net force 0',90,380,{bg:C.violet,c:'#fff',s:14});
    axes(GT,{yt:[0,10,20,30,40],ys:GT.ys,tmax:12,tstep:2,title:'Speed (m/s)',sub:'near the ground',subx:120});
    ctx.save();ctx.strokeStyle=C.ink;ctx.lineWidth=3.5;ctx.beginPath();for(let i=0;i<=60;i++){const s=t*i/60,y=GT.Y(VT0*Math.tanh(G*s/VT0));if(i)ctx.lineTo(GT.X(s),y);else ctx.moveTo(GT.X(s),y);}ctx.stroke();ctx.restore();
    seg(GT.X(0),GT.Y(VT0),GT.X(12),GT.Y(VT0),C.good,1.5,[6,5]);T('75 mph',GT.X(12),GT.Y(VT0)-7,{s:13,c:C.good,a:'right',w:700});
    seg(GT.X(0),GT.Y(0),GT.X(2.5),GT.Y(24.5),C.gray,1.5,[3,5]);T('no air',GT.X(2.5)-8,GT.Y(24.5)-4,{s:13,c:C.mute,a:'right'});
    tile(820,100,340,96,'Time',fx1(t)+' s');tile(820,206,340,96,'Speed',Math.round(mph(v))+' mph');
    T('At the end speed, drag = weight:',440,382,{s:19,w:700});
    rich([['½ ρ v² C A',C.red,700],['  =  ',C.ink,500],['m g',C.blue,700]],440,420,24);
    rich([['so  v = √( 2 m g ÷ ρ C A )',C.ink,600]],440,458,22);
    T('ρ (rho) is how dense the air is: 1.2 kg per cubic meter here. Thinner air, faster end speed.',440,494,{s:16,c:C.mute});
    T('Your end speed is about 120 mph. A cat’s is far lower. Heavy for its size means faster.',440,560,{s:16,c:C.mute,alpha:lin(bt,7,.6)});}},
/* 4 */{ch:2,cap:()=>S.p2==null?'Each white dot is the same amount of air. At 30 km there is about 1/67 as much, so the end speed there is far faster. <b>Let go at 30.5 km: what does the egg’s speed do on the way down?</b>':
    'Let’s see. Watch the speed line and the two arrows together.',
  alt:'Thin air pushes back weakly, so drag stays small until the egg is going very fast. Then the air gets thicker below it.',
  need:()=>S.p2==null?'Pick an answer.':null,
  ui:()=>S.p2==null?[['a','Speeds up the whole way down'],['b','Speeds up, then holds at 75 mph'],['c','Speeds up past 400 mph, then slows to 75 mph']].map(v=>'<button type="button" class="choice" data-p2="'+v[0]+'">'+v[1]+'</button>').join(''):'',
  act(d){if(d.p2&&S.p2==null){S.p2=d.p2;count('story/PhysLab/eggdrop/thinair-'+(d.p2==='c'?'right':'wrong'));}},
  draw(){column({dots:1});eggAt(H0);balloon(CX0+120,PY(H0)-34,16,{cord:16});
    T('How much air?',400,80,{s:24,w:700});
    const rows=[[0,'At the ground'],[10000,'At 10 km'],[20000,'At 20 km'],[30000,'At 30 km']];rows.forEach((r,i)=>{const y=130+i*92,q=rho(r[0])/RHO0,vt=VT0*Math.sqrt(RHO0/rho(r[0]));
      T(r[1],400,y+24,{s:18,w:700});ctx.fillStyle='#e7eef8';rr(560,y+4,400,30,6);ctx.fill();ctx.fillStyle=C.blue;rr(560,y+4,Math.max(3,400*q),30,6);ctx.fill();T(q>=.999?'all of it':(q>.1?Math.round(q*100)+'%':'1/'+Math.round(1/q)),975,y+26,{s:17,w:700});
      T('end speed about '+Math.round(mph(vt))+' mph',560,y+60,{s:15,c:C.mute});});}},
/* 5 */{ch:2,dur:16,cap:'Up high, thin air means weak drag, and the egg passes <b>450 mph</b>. Lower, the air thickens, drag beats weight, and the egg <b>slows down while falling</b>, to 75 mph. The fall takes about 7 minutes.',
  alt:'When the red arrow is longer than the blue one, the net force points up, so the egg slows down even though it is still falling.',
  draw(bt){const t=clamp((bt-1)*30,0,AT),s=airAt(t);column();balloon(CX0+120,PY(H0)-34,16,{cord:16,alpha:.5});eggAt(s.h);
    axes(GA,{yt:[0,50,100,150,200],ys:GA.ys,tmax:420,tstep:60,tl:x=>x%120===0?(x/60)+' min':'',title:'Speed of the egg (m/s)',sub:'real air, thin at the top',subx:250,xl:'time'});
    ctx.save();ctx.lineWidth=4;let lastC='';for(let i=1;i<AIR.length&&AIR[i].t<=t;i++){const a=AIR[i-1],b=AIR[i],c=b.d>WT?C.red:C.ink;if(c!==lastC){if(lastC)ctx.stroke();ctx.strokeStyle=c;ctx.beginPath();ctx.moveTo(GA.X(a.t),GA.Y(a.v));lastC=c;}ctx.lineTo(GA.X(b.t),GA.Y(b.v));}if(lastC)ctx.stroke();ctx.restore();
    seg(GA.X(0),GA.Y(VT0),GA.X(420),GA.Y(VT0),C.good,1.5,[6,5]);T('75 mph',GA.X(420),GA.Y(VT0)-7,{s:13,c:C.good,a:'right',w:700});
    if(t>=PK.t){dot(GA.X(PK.t),GA.Y(PK.v),6,C.flag,C.ink);pill('top speed: '+Math.round(mph(PK.v))+' mph at '+f1(PK.h/1000)+' km',GA.X(PK.t)+150,GA.Y(PK.v)-6,{bg:C.flag,s:14});}
    if(t>PK.t+20)pill('slowing down while falling: drag is bigger than weight',GA.X(200),GA.Y(170),{bg:C.red,c:'#fff',s:14});
    dot(GA.X(t),GA.Y(s.v),6,'#fff',C.ink);
    /* the two arrows on a big egg beside the graph */
    const K=110,ex=1095,ey=360;egg(ex,ey,20);arrow(ex+34,ey,ex+34,ey+WT*K,C.blue,7);arrow(ex-34,ey,ex-34,ey-Math.min(s.d*K,150),C.red,7);
    T('weight',ex+34,ey+WT*K+20,{s:13,c:C.blue,a:'center',w:700});T('drag',ex-34,ey-Math.min(s.d*K,150)-10,{s:13,c:C.red,a:'center',w:700});
    tile(440,30,250,96,'Time',(t<60?Math.round(t)+' s':Math.floor(t/60)+' min '+String(Math.round(t%60)).padStart(2,'0')+' s'));tile(705,30,170,96,'Height',f1(s.h/1000)+' km');tile(890,30,270,96,'Speed',Math.round(mph(s.v))+' mph');}},
/* 6 */{ch:3,cap:()=>'Every surface must take away the same momentum: <b>1.91 kg·m/s</b>. A longer stop means a smaller force. <b>Try three surfaces.</b>'+(Object.keys(S.sfSeen).length>=3?' The area under each force line is the same: the <b>impulse</b>.':''),
  alt:'Force times time is the same every time. Make the time 300 times longer and the force is 300 times smaller.',
  need:()=>Object.keys(S.sfSeen).length<3?'Try another surface.':null,
  ui:()=>'<span><b>Land on</b></span><span class="seg">'+SURF.map((s,i)=>'<button type="button" data-sf="'+i+'" class="'+(S.sfSeen[i]?'done':'')+'" aria-pressed="'+(S.sf===i)+'">'+s.n+'</button>').join('')+'</span>',
  act(d){if(d.sf!=null){S.sf=+d.sf;S.sfSeen[S.sf]=1;S.sfT=0;}},enter(){S.sfT=0;S.sfSeen[S.sf]=1;},replay(){S.sfT=0;},
  draw(bt,dt){S.sfT+=dt;const sf=SURF[S.sf],F=stopF(sf.d),tt=stopT(sf.d)*1000,T0=.9,ph1=clamp((S.sfT-T0)/.9,0,1);
    /* the landing, slowed way down */
    ctx.fillStyle='#eef5fb';ctx.fillRect(0,0,700,H);ctx.fillStyle=sf.bg;const pad=Math.max(6,Math.min(sf.d*260,150)),gy=470;rr(40,gy-pad,620,pad+40,8);ctx.fill();
    if(sf.k==='mattress'){ctx.strokeStyle='#c9c1d6';ctx.lineWidth=2;for(let x=70;x<640;x+=60){ctx.beginPath();ctx.arc(x,gy-pad+10,3,0,7);ctx.stroke();}}
    if(sf.k==='lawn'){ctx.strokeStyle='#4f7a2e';ctx.lineWidth=2;for(let x=46;x<656;x+=9)seg(x,gy-pad,x+3,gy-pad-8,'#4f7a2e',2);}
    const fall=S.sfT<T0,y=fall?lerp(110,gy-pad-34,S.sfT/T0):gy-pad-34+ph1*Math.min(sf.d*260,150)*.85,squish=fall?0:ph1;
    const broke=(sf.res==='cracks')&&!fall;
    if(!fall&&sf.d>.05){ctx.fillStyle='rgba(0,0,0,.08)';ctx.beginPath();ctx.ellipse(350,y+34,60*(1+squish*.3),10,0,0,7);ctx.fill();}
    egg(350,y,32,{crack:broke,sx:1+(broke?.0:squish*.06),sy:1-(broke?0:squish*.05)});
    if(fall)arrow(410,y-20,410,y+30,C.ink,4);
    T(fall?'75 mph, falling':(broke?'stopped in '+(sf.d*1000<10?(sf.d*1000)+' mm':Math.round(sf.d*100)+' cm')+': it cracks':'stopped in '+Math.round(sf.d*100)+' cm: '+sf.res),350,40,{s:19,w:700,a:'center',c:broke?C.red:C.ink});
    T('Stopping distances are rough estimates.',40,600,{s:13,c:C.mute});
    /* force against time: same area */
    axes(GF,{yt:[0,40,80,120,160],ys:GF.ys,tmax:40,tstep:10,xl:'time (ms)',title:'Force on the egg (N)',sub:'while it stops',subx:170});
    SURF.forEach((s,i)=>{if(!S.sfSeen[i]||i===S.sf)return;const f=stopF(s.d),w=stopT(s.d)*1000;ctx.strokeStyle='rgba(90,90,100,.45)';ctx.lineWidth=1.5;ctx.strokeRect(GF.X(0),GF.Y(Math.min(f,165)),GF.X(w)-GF.X(0),GF.y-GF.Y(Math.min(f,165)));});
    const wf=GF.X(Math.max(tt,.25))-GF.X(0),hf=GF.y-GF.Y(Math.min(F,165)),gr=lin(S.sfT,T0,.9);ctx.fillStyle='rgba(193,20,48,.3)';ctx.fillRect(GF.X(0),GF.y-hf*gr,wf,hf*gr);ctx.strokeStyle=C.red;ctx.lineWidth=2.5;ctx.strokeRect(GF.X(0),GF.y-hf*gr,wf,hf*gr);
    if(F>165&&gr>=1)pill('goes up to '+Math.round(F).toLocaleString()+' N: '+Math.round(F/160)+'× off the top',GF.X(3)+120,GF.Y(150),{bg:C.red,c:'#fff',s:13});
    tile(760,40,195,96,'Stops in',sf.d<.01?(sf.d*1000)+' mm':Math.round(sf.d*100)+' cm');tile(965,40,195,96,'Takes',tt<1?tt.toFixed(2)+' ms':f1(tt)+' ms');
    tile(760,146,400,122,'Average force on the egg',Math.round(F).toLocaleString()+' N',Math.round(F/WT).toLocaleString()+' times its weight');
    rich([['force × time = ',C.ink,500],['1.91',C.red,700],[' every time',C.ink,500]],760,306,20);}},
/* 7 */{ch:4,cap:'The real project took three years. Fins sent the first rocket spinning, and the egg broke. Then a Mars-landing engineer helped. The egg finally landed on a parachute and an airbag, both borrowed from NASA’s Mars rovers.',
  alt:'Every failure taught the team something. The final landing used the same two ideas that landed robots on Mars: slow it down, then cushion it.',
  ui:()=>'<span class="small"><b>Go deeper:</b> <a href="https://www.youtube.com/watch?v=BYVZh5kqaFg" target="_blank" rel="noopener">Watch the original video, “Egg Drop From Space” (27 min) ↗</a> · <a href="https://www.jpl.nasa.gov/news/heres-how-curiositys-sky-crane-changed-the-way-nasa-explores-mars/" target="_blank" rel="noopener">How NASA lands rovers on Mars ↗</a></span>',uiStatic:true,
  draw(bt){ctx.fillStyle='#f7f7f5';ctx.fillRect(0,0,W,H);
    const cards=[['Year 1','Find the end speed','The team works out about 75 mph for an egg, then drops one onto a mattress at that speed. It doesn’t crack.'],
      ['Test flights','Spin, then a broken egg','The rocket’s fins send it into a spin it can’t control. The egg falls from 1,400 ft and breaks.'],
      ['A Mars engineer','Adam Steltzner helps','He led the team that landed the Curiosity rover on Mars. He finds an error in the rocket’s code.'],
      ['The final flight','Parachute and airbag','A parachute sewn from leftover Curiosity test nylon, and an airbag like Spirit’s and Opportunity’s. The egg survives.']];
    cards.forEach((c,i)=>{const x=40+i*290,a=lin(bt,.3+i*.5,.5);ctx.save();ctx.globalAlpha=a;ctx.fillStyle='#fff';rr(x,40,270,250,12);ctx.fill();ctx.strokeStyle=C.line;ctx.lineWidth=1.5;ctx.stroke();
      T(c[0],x+18,72,{s:14,w:700,c:C.red});T(c[1],x+18,102,{s:19,w:700});
      const words=c[2].split(' ');let line='',ly=136;ctx.font='500 16px '+FONT;for(const w of words){const tr=line?line+' '+w:w;if(ctx.measureText(tr).width>234){T(line,x+18,ly,{s:16});ly+=23;line=w;}else line=tr;}if(line)T(line,x+18,ly,{s:16});
      if(i<3)arrow(x+272,165,x+288,165,C.gray,3,{head:7});ctx.restore();});
    /* parachute + airbag drawing */
    const a=lin(bt,2.4,.8),cx=360,cy=330;ctx.save();ctx.globalAlpha=a;
    ctx.fillStyle='#e8eef5';ctx.fillRect(0,300,W,H-300);
    ctx.beginPath();ctx.moveTo(cx-90,cy+60);ctx.quadraticCurveTo(cx,cy-30,cx+90,cy+60);ctx.quadraticCurveTo(cx+60,cy+48,cx+30,cy+60);ctx.quadraticCurveTo(cx,cy+48,cx-30,cy+60);ctx.quadraticCurveTo(cx-60,cy+48,cx-90,cy+60);ctx.fillStyle='#f0f2f4';ctx.fill();ctx.strokeStyle='#9aa4af';ctx.lineWidth=1.5;ctx.stroke();
    ctx.fillStyle='#e07a2f';ctx.beginPath();ctx.moveTo(cx-30,cy+60);ctx.quadraticCurveTo(cx,cy+4,cx+30,cy+60);ctx.quadraticCurveTo(cx,cy+48,cx-30,cy+60);ctx.fill();
    for(const dx of[-90,-30,30,90])seg(cx+dx,cy+60,cx,cy+180,'#7a828c',1.2);
    ctx.beginPath();ctx.arc(cx,cy+214,40,0,7);const bg=ctx.createRadialGradient(cx-14,cy+198,6,cx,cy+214,42);bg.addColorStop(0,'rgba(255,255,255,.9)');bg.addColorStop(1,'rgba(205,215,228,.75)');ctx.fillStyle=bg;ctx.fill();ctx.strokeStyle='#9aa4af';ctx.stroke();egg(cx,cy+216,13);
    T('slow it down',cx+110,cy+50,{s:17,w:700});T('a parachute adds drag, so the end speed drops',cx+110,cy+74,{s:15,c:C.mute});
    T('then cushion it',cx+110,cy+204,{s:17,w:700});T('an airbag stretches out the stop, so the force drops',cx+110,cy+228,{s:15,c:C.mute});
    T('On Mars:',820,cy+50,{s:17,w:700});T('Spirit and Opportunity landed inside airbags',820,cy+74,{s:15,c:C.mute});T('that bounced more than 15 times (2004).',820,cy+96,{s:15,c:C.mute});T('Curiosity was too heavy for airbags, so',820,cy+130,{s:15,c:C.mute});T('Steltzner’s team built the sky crane (2012).',820,cy+152,{s:15,c:C.mute});
    ctx.restore();}},
/* 8 */{ch:5,uiStatic:true,uiSync:bSync,replay(){S.bT=0;},
  cap:()=>S.bHit?'Both targets met. A parachute lowers the end speed; a cushion stretches out the stop. That is the whole plan, from your class egg drop to a rover on Mars.':
    'Now your class egg drop: egg plus capsule, 100 g. <b>Design it to land slower than 4 m/s with a force under 50 times its weight.</b> Pick a parachute and a cushion, then drop it.',
  alt:'Two separate jobs. The parachute decides how fast it lands. The cushion decides how hard the stop is.',
  need:()=>S.bHit?null:'Meet both targets in one drop.',
  ui:()=>'<label>Drop height <input type="range" id="bh" min="4" max="12" step="1" value="'+S.bh+'"><output id="bho"></output></label><label>Parachute <input type="range" id="bd" min="0" max="60" step="5" value="'+S.bd+'"><output id="bdo"></output></label><label>Cushion <input type="range" id="bc" min="0.5" max="10" step="0.5" value="'+S.bc+'"><output id="bco"></output></label><button type="button" class="btn" data-drop="1">▼ Drop it</button>',
  act(d){if(d.drop){S.bT=0;S.bTries++;}},input(t){if(t.id==='bh')S.bh=+t.value;if(t.id==='bd')S.bd=+t.value;if(t.id==='bc')S.bc=+t.value;S.bT=-1;bSync();},
  enter(){S.bT=-1;},
  draw(bt,dt){const f=buildFall(S.bh,S.bd/100),run=S.bT>=0;if(run)S.bT+=dt;const t=run?Math.max(0,S.bT-.6):0,idx=clamp(Math.round(t/.002),0,f.p.length-1),p=f.p[idx],landed=run&&idx>=f.p.length-1,v=f.v,Fx=v*v/(2*G*(S.bc/100)),okV=v<4,okF=Fx<50;
    if(landed&&!S.bDone){S.bDone=1;S.bLast={v,Fx};if(okV&&okF)S.bHit=true;count('story/PhysLab/eggdrop/build-'+(okV&&okF?'hit':'miss'));}
    if(!landed)S.bDone=0;
    /* building and drop path */
    const BX=60,BW=200,GY2=560,SC=(GY2-80)/12,Y=h=>GY2-h*SC;{const g=ctx.createLinearGradient(0,0,0,GY2);g.addColorStop(0,'#5fa3df');g.addColorStop(1,'#d6ecfa');ctx.fillStyle=g;ctx.fillRect(0,0,560,GY2);}ctx.fillStyle='#8c8f94';ctx.fillRect(BX,Y(12.6),BW,Y(0)-Y(12.6));
    for(let fl=0;fl<4;fl++)for(let w=0;w<4;w++){ctx.fillStyle='#b9d6ee';ctx.fillRect(BX+18+w*46,Y(fl*3+2.4),28,1.4*SC);}
    ctx.fillStyle='#7a9e4c';ctx.fillRect(0,GY2,560,H-GY2);seg(BX+BW,Y(S.bh),BX+BW+70,Y(S.bh),C.flag,3);T(S.bh+' m',BX+BW+76,Y(S.bh)+5,{s:15,w:700,c:'#fff'});
    const cush=Math.max(4,S.bc*3);ctx.fillStyle='#e9e2c8';rr(330,GY2-cush,130,cush,4);ctx.fill();ctx.strokeStyle='#b8ad86';ctx.stroke();
    const ex=395,ey=run?Y(p[1])-14:Y(S.bh)-14;
    if(S.bd>0&&(!landed)){const R=S.bd*.9;ctx.beginPath();ctx.moveTo(ex-R,ey-30);ctx.quadraticCurveTo(ex,ey-30-R*1.1,ex+R,ey-30);ctx.closePath();ctx.fillStyle='#e9463f';ctx.fill();seg(ex-R,ey-30,ex-6,ey-8,'#555',1);seg(ex+R,ey-30,ex+6,ey-8,'#555',1);}
    ctx.fillStyle='#d6dbe2';rr(ex-16,ey-10,32,28,5);ctx.fill();ctx.strokeStyle='#8f98a3';ctx.stroke();egg(ex,ey+4,8,{crack:landed&&!(okV&&okF)&&Fx>150});
    /* the numbers */
    tile(600,30,270,124,'End speed with this parachute',f1(f.vt)+' m/s',Math.round(mph(f.vt))+' mph');tile(890,30,270,124,'Lands at',f1(v)+' m/s','like a drop from '+(v*v/(2*G)<1?Math.round(v*v/(2*G)*100)+' cm':f1(v*v/(2*G))+' m'));
    tile(600,166,560,104,'Force while stopping, with a '+S.bc+' cm cushion',Math.round(Fx)+' times its weight');
    const chk=(ok,txt,y)=>{T((ok?'✓ ':'✗ ')+txt,610,y,{s:19,w:700,c:ok?C.good:C.red});};
    chk(okV,'Lands slower than 4 m/s',316);chk(okF,'Force under 50 times its weight',348);
    T('Parachute: end speed  v = √( 2 m g ÷ ρ C A ).',610,404,{s:17});T('Twice as wide = 4× the area = half the end speed.',610,430,{s:17,c:C.mute});
    T('Cushion: force = m v² ÷ (2 × stopping distance).',610,474,{s:17});T('Twice the cushion = half the force.',610,500,{s:17,c:C.mute});
    if(landed)pill(okV&&okF?'Both targets met ✓':'Not yet: change one thing and drop again',860,560,{bg:okV&&okF?C.good:C.red,c:'#fff',s:15});
    T('Targets are this page’s design brief, not a measured breaking point.',610,600,{s:13,c:C.mute});}}
];
function spSync(){const o=$('spo');if(o)o.textContent=Math.round(mph(S.sp))+' mph · '+f1(S.sp)+' m/s';}
function bSync(){const a=$('bho'),b=$('bdo'),c=$('bco');if(a)a.textContent=S.bh+' m';if(b)b.textContent=S.bd?S.bd+' cm across':'none';if(c)c.textContent=S.bc+' cm';}

Story.run({id:'eggdrop',lab:'PhysLab',H:H,off:0,chapters:CH,beats:BEATS,
  title:'Raider PhysLab · Can an egg survive a fall from space? (Drag and impulse, story version)',
  words:[['drag',/drag|air resistance/i],['weight',/weight|gravity/i],['terminal velocity',/terminal|end speed/i],['thin air',/thin|density|dense|thick/i],['impulse',/impulse|momentum/i],['stopping distance',/stop(ping)? (distance|time)|longer|cushion/i]],
  order:['The balloon lets go. The air is thin, so drag is weak and the egg speeds up fast.','The air thickens. Drag grows bigger than the weight, so the egg slows down.','Drag equals the weight. The egg falls at a steady 75 mph: terminal velocity.','A cushion stretches out the stop, so the force on the egg is much smaller.'],
  state:{p1:null,p2:null,sp:10,spSeen:0,sf:2,sfSeen:{},sfT:0,bh:8,bd:0,bc:1,bT:-1,bTries:0,bHit:false,bDone:0,bLast:null},
  frozen(S,qs){if(qs.has('p1'))S.p1=qs.get('p1');if(qs.has('p2'))S.p2=qs.get('p2');if(qs.has('sfall'))S.sfSeen={0:1,1:1,2:1,3:1};if(qs.has('hit'))S.bHit=true;},
  reset(S){Object.assign(S,{p1:null,p2:null,sp:10,spSeen:0,sf:2,sfSeen:{},bh:8,bd:0,bc:1,bT:-1,bTries:0,bHit:false,bDone:0,bLast:null});},
  copyLines(S){return['No-air guess: '+({75:'about 75 mph',450:'about 450 mph',1730:'about 1,700 mph'}[S.p1]||'(skipped)')+'. (With no air it would be about 1,730 mph. With air it is about 75 mph.)',
    'Thin-air guess: '+({a:'speeds up the whole way',b:'speeds up, then holds at 75 mph',c:'speeds up past 400 mph, then slows to 75 mph'}[S.p2]||'(skipped)')+'. (It passes 450 mph, then slows to 75 mph.)',
    'My egg drop design: '+(S.bHit?'met both targets':'not finished')+' with a '+S.bh+' m drop, '+(S.bd?S.bd+' cm parachute':'no parachute')+', '+S.bc+' cm cushion'+(S.bTries?', after '+S.bTries+(S.bTries===1?' drop':' drops'):'')+'.'];}});
window.__eggModel={M,A,CD,VT0,NT,NV,AT,AV,PK,rho,drag,stopF,stopT,buildFall,SURF};
})();
