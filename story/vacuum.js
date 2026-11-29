/* Raider PhysLab story: Can air alone fire a ping-pong ball through a soda can? (Pressure, force, the vacuum cannon)
   Built Nov 29, 2026 with Camp CrunchLabs "Vacuum Cannon Explosions" (2024) and "Mark Rober vs LEGO Floor" (2025) as hooks.
   Cannon numbers follow the University of Washington lecture demo; see the teacher notes in vacuum.html. */
(function(){
'use strict';
const {W,FONT,C,ctx,S,$,clamp,lerp,ease,ph,lin,mph,f1,fx1,rr,T,pill,rich,seg,arrow,mul,axes,dot,count}=Story;
const tile=(x,y,w,h,l,v,sub)=>Story.tile(x,y,w,sub?Math.max(h,124):h,l,v,sub);
const H=624,G=9.8;

/* ---------- the model ---------- */
const P0=101325,AB=1.256e-3,MB=.0025,L=3.07,VS=340;      /* sea-level air, 40 mm ball, 2.5 g, 3.07 m barrel */
const pAt=h=>P0*Math.pow(1-2.25577e-5*h,5.25588);        /* standard atmosphere */
const ideal=(P,x)=>Math.sqrt(2*P*AB/MB*x);
/* rough fix: the air rushing in behind the ball can't follow faster than about the speed of sound, so the push fades */
function rough(P){const a=P*AB/MB,out=[[0,0]];let v=.1,x=0;const dt=2e-6;let k=0;while(x<L){v+=a*Math.max(0,1-v/VS)*dt;x+=v*dt;if(++k%200===0)out.push([x,v]);}out.push([L,v]);return out;}
const R0=rough(P0);
/* LEGO: 60 kg on one foot; foot sole 150 cm²; studs 4.8 mm across on an 8 mm grid */
const WT=60*G,FOOT=150,STUD=Math.PI*.24*.24;
const CONTACT=[{k:'foot',n:'Bare floor',a:FOOT,d:'your whole sole touches'},{k:'floor',n:'A LEGO floor',a:Math.round(FOOT/.64)*STUD,d:Math.round(FOOT/.64)+' stud tops touch'},{k:'brick',n:'One brick',a:8*STUD,d:'8 stud tops touch'}];
const kPa=(F,cm2)=>F/(cm2/1e4)/1000;

/* ---------- drawing ---------- */
const TX=120,TY=250,TW=820,TH=44;   /* the tube */
function tube(o){o=o||{};ctx.save();const g=ctx.createLinearGradient(0,TY-TH/2,0,TY+TH/2);g.addColorStop(0,'#f2f3f4');g.addColorStop(.5,'#d9dcdf');g.addColorStop(1,'#b8bdc2');ctx.fillStyle=g;rr(TX,TY-TH/2,TW,TH,6);ctx.fill();ctx.strokeStyle='#8f969d';ctx.lineWidth=1.5;ctx.stroke();
  if(o.inside!=null){ctx.fillStyle='rgba(120,170,230,'+(.08+.35*o.inside)+')';ctx.fillRect(TX+4,TY-TH/2+4,TW-8,TH-8);}
  ctx.fillStyle='rgba(200,205,215,.9)';if(!o.openL)ctx.fillRect(TX-4,TY-TH/2-2,5,TH+4);if(!o.openR)ctx.fillRect(TX+TW-1,TY-TH/2-2,5,TH+4);
  T('3.07 m of PVC pipe',TX+TW/2,TY+TH/2+26,{s:14,c:C.mute,a:'center'});ctx.restore();}
function ppb(x,y,r){ctx.save();const g=ctx.createRadialGradient(x-r*.35,y-r*.35,r*.1,x,y,r);g.addColorStop(0,'#fff');g.addColorStop(1,'#e8e0cf');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();ctx.strokeStyle='rgba(150,140,120,.6)';ctx.lineWidth=1;ctx.stroke();ctx.restore();}
function can(x,y,o){o=o||{};ctx.save();const g=ctx.createLinearGradient(x-16,0,x+16,0);g.addColorStop(0,'#9b1b1b');g.addColorStop(.5,'#e03b3b');g.addColorStop(1,'#8a1616');ctx.fillStyle=g;rr(x-16,y-30,32,60,5);ctx.fill();ctx.fillStyle='#cfd3d8';ctx.fillRect(x-14,y-31,28,4);ctx.fillRect(x-14,y+27,28,4);
  if(o.hole){ctx.fillStyle='#1c1c1f';ctx.beginPath();ctx.arc(x,y,7,0,7);ctx.fill();}ctx.restore();}
function airArrows(x,y,dir,n,col){for(let i=0;i<n;i++){const yy=y-TH/2+6+i*(TH-12)/(n-1||1);arrow(x-dir*54,yy,x-dir*20,yy,col,3,{head:7});}}
function mk(g){g.X=t=>g.x+t*g.w/g.tmax;g.Y=v=>g.y-v*g.ys;return g;}
function foot(cx,cy,mode){ctx.save();ctx.fillStyle='#f2d4bd';ctx.beginPath();ctx.ellipse(cx,cy,64,150,0,0,7);ctx.fill();ctx.strokeStyle='#c99a7c';ctx.lineWidth=2;ctx.stroke();
  [[-38,-160,13],[-12,-170,12],[12,-166,11],[33,-155,10],[50,-138,9]].forEach(t=>{ctx.beginPath();ctx.arc(cx+t[0],cy+t[1],t[2],0,7);ctx.fill();ctx.stroke();});
  ctx.beginPath();ctx.ellipse(cx,cy,64,150,0,0,7);ctx.clip();const p=12;   /* 8 mm grid drawn at 12 px */
  if(mode==='foot'){ctx.fillStyle='rgba(193,20,48,.28)';ctx.fillRect(cx-70,cy-160,140,320);}
  if(mode==='floor'){ctx.fillStyle=C.red;for(let x=cx-72;x<cx+72;x+=p)for(let y=cy-156;y<cy+156;y+=p){ctx.beginPath();ctx.arc(x,y,3.6,0,7);ctx.fill();}}
  if(mode==='brick'){ctx.fillStyle='rgba(255,210,63,.65)';ctx.fillRect(cx-12-6,cy+40-24-6,24+12,48+12);ctx.fillStyle=C.red;for(let i=0;i<2;i++)for(let j=0;j<4;j++){ctx.beginPath();ctx.arc(cx-6+i*p,cy+40-18+j*p,3.6,0,7);ctx.fill();}}
  ctx.restore();}

/* ---------- beats ---------- */
const CH=['The question','Pressure','Air pushes','Fire','Real life','At RJ'];
const GV=mk({x:120,y:560,w:620,h:190,tmax:L,ys:190/600});

const BEATS=[
/* 0 */{ch:0,cap:()=>S.p1==null?'A 2.5 g ping-pong ball sits in a sealed pipe. Pump the air out, open one end, and it blasts through soda cans. No spring, no fuel. <b>How fast does it leave the pipe?</b>':
    'Hold that guess. First: what pressure is, and how plain air can push that hard.',
  alt:'Guess the order of size: highway speed, airliner speed, or rocket speed.',
  need:()=>S.p1==null?'Pick a speed.':null,
  ui:()=>S.p1==null?[['60','About 60 mph'],['600','About 600 mph'],['6000','About 6,000 mph']].map(v=>'<button type="button" class="choice" data-p1="'+v[0]+'">'+v[1]+'</button>').join(''):'<span class="small">You picked <b>about '+Number(S.p1).toLocaleString()+' mph</b>.</span>',
  act(d){if(d.p1&&S.p1==null){S.p1=d.p1;count('story/PhysLab/vacuum/speed-'+(d.p1==='600'?'right':'wrong'));}},
  draw(bt){ctx.fillStyle='#f6f6f3';ctx.fillRect(0,0,W,H);tube({inside:0});ppb(TX+24,TY,20);for(let i=0;i<3;i++)can(TX+TW+70+i*48,TY);
    T('Can air alone fire a ping-pong ball through a soda can?',60,80,{s:28,w:700});T('A classic physics-class demo, and a summer camp episode with a lot of exploding cans.',60,114,{s:17,c:C.mute});
    tile(60,400,250,124,'Ball','2.5 g','40 mm across');tile(330,400,250,124,'Pipe','3.07 m','sealed at both ends');tile(600,400,260,124,'Power source','Air','just the room’s air');
    T('Drawn to scale except the cans.',900,500,{s:14,c:C.mute});}},
/* 1 */{ch:1,cap:()=>'Pressure is force spread over area: <b>P = F ÷ A</b>. Same 588 N person, same weight. <b>Try all three.</b>'+(Object.keys(S.lgSeen).length>=3?' One brick puts all your weight on 8 tiny studs: about 100 times the pressure of bare floor.':''),
  alt:'Same push, smaller area, bigger pressure. That is why a knife cuts and snowshoes don’t sink.',
  need:()=>Object.keys(S.lgSeen).length<3?'Try all three surfaces.':null,
  ui:()=>'<span><b>Stand on</b></span><span class="seg">'+CONTACT.map((c,i)=>'<button type="button" data-lg="'+i+'" class="'+(S.lgSeen[i]?'done':'')+'" aria-pressed="'+(S.lg===i)+'">'+c.n+'</button>').join('')+'</span>',
  act(d){if(d.lg!=null){S.lg=+d.lg;S.lgSeen[S.lg]=1;}},enter(){S.lgSeen[S.lg]=1;},
  draw(){ctx.fillStyle='#f6f6f3';ctx.fillRect(0,0,W,H);const c=CONTACT[S.lg],P=kPa(WT,c.a);foot(200,330,c.k);T('Your sole, from below (to scale)',200,600,{s:14,c:C.mute,a:'center'});T('red = what touches',200,580,{s:14,c:C.red,a:'center',w:700});
    tile(420,40,230,124,'Your weight','588 N','60 kg, one foot');tile(670,40,230,124,'Area touching',(c.a>=10?Math.round(c.a):c.a.toFixed(2))+' cm²',c.d);tile(920,40,240,124,'Pressure',Math.round(P).toLocaleString()+' kPa','= F ÷ A');
    /* bars on a log scale */
    T('Pressure on your skin (log scale)',420,230,{s:17,w:700});CONTACT.forEach((q,i)=>{const p=kPa(WT,q.a),y=260+i*70,w=440*Math.log10(p)/Math.log10(5000);ctx.fillStyle='#eef0f2';rr(420,y,440,40,6);ctx.fill();ctx.fillStyle=i===S.lg?C.red:'rgba(193,20,48,.35)';rr(420,y,w,40,6);ctx.fill();T(q.n,880,y+26,{s:16,w:700});T(Math.round(p).toLocaleString()+' kPa',430,y+26,{s:16,w:700,c:'#fff'});});
    T('A LEGO floor spreads you over ~234 studs, so it is far kinder than one brick.',420,500,{s:16,c:C.mute});T('1 kPa = 1,000 N on each square meter.',420,526,{s:16,c:C.mute});}},
/* 2 */{ch:2,uiStatic:true,uiSync:pSync,cap:'Air pushes too: <b>101 kPa</b> on every surface. On the ball’s 12.6 cm² face that is <b>127 N</b>, the weight of a 13 kg bag. It pushes equally on both sides, so nothing moves. <b>Pump the pipe out.</b>',
  alt:'Air pushing left and right cancels. Take the air off one side and the other side’s push is left over.',
  need:()=>S.vac<.99?'Pump the pipe all the way out.':null,
  ui:()=>'<label>Air pumped out <input type="range" id="vac" min="0" max="100" step="1" value="'+Math.round(S.vac*100)+'"><output id="vaco"></output></label>',
  input(t){if(t.id==='vac'){S.vac=+t.value/100;pSync();}},
  draw(){ctx.fillStyle='#f6f6f3';ctx.fillRect(0,0,W,H);tube({inside:1-S.vac});const bx=TX+24;ppb(bx,TY,20);
    const out=P0*AB,ins=P0*(1-S.vac)*AB,net=out-ins;airArrows(TX-6,TY,1,4,C.blue);if(ins>3){for(let i=0;i<4;i++){const yy=TY-TH/2+6+i*(TH-12)/3;arrow(bx+70,yy,bx+26,yy,'rgba(37,99,201,'+(1-S.vac)+')',3,{head:7});}}
    T('outside air pushes →',TX-60,TY-46,{s:14,c:C.blue,w:700});T(S.vac<.99?'← air inside pushes back':'← nothing pushes back',TX+220,TY-46,{s:14,c:C.blue,w:700,alpha:.4+.6*(1-S.vac)+(S.vac>.99?.6:0)});
    if(net>2)arrow(bx,TY+60,bx+Math.min(net*2.4,320),TY+60,C.red,7);pill('net force '+Math.round(net)+' N',bx+Math.min(net*1.2,160),TY+94,{bg:C.red,c:'#fff',s:14});
    tile(60,400,260,124,'Pressure outside','101 kPa','sea-level air');tile(340,400,260,124,'Pressure inside',Math.round(101.3*(1-S.vac))+' kPa',Math.round(S.vac*100)+'% pumped out');tile(620,400,260,124,'Net force on the ball',Math.round(net)+' N','= ΔP × A');
    T('F = 101,325 Pa × 0.001256 m²',900,440,{s:16});T('= 127 N',900,466,{s:16,w:700});}},
/* 3 */{ch:3,dur:7,cap:'Snip the seal. 127 N on 2.5 g gives a = F ÷ m = <b>50,900 m/s²</b>: about 5,200 g. Over 3.07 m, v² = 2ax predicts <b>559 m/s (1,250 mph)</b>, faster than sound. That is the simple model.',
  alt:'Huge force, tiny mass, so a gigantic acceleration. The longer the pipe, the longer it gets pushed, so the faster it leaves.',
  draw(bt){ctx.fillStyle='#f6f6f3';ctx.fillRect(0,0,W,H);const a=P0*AB/MB,tEnd=Math.sqrt(2*L/a),u=lin(bt,1,4.5),t=u*tEnd,x=Math.min(.5*a*t*t,L),v=a*t;
    tube({inside:0,openL:bt>.8});const bx=TX+24+x/L*(TW-48);ppb(bx,TY,20);for(let i=0;i<3;i++)can(TX+TW+70+i*48,TY,{hole:u>=1&&i<2});
    axes(GV,{yt:[0,200,400,600],ys:GV.ys,tmax:L,tstep:1,tl:m=>m+' m',xl:'distance along the pipe',title:'Ball speed (m/s), simple model',subx:0});
    seg(GV.X(0),GV.Y(343),GV.X(L),GV.Y(343),C.gray,1.5,[6,5]);T('speed of sound 343',GV.X(L),GV.Y(343)-7,{s:13,c:C.mute,a:'right'});
    ctx.save();ctx.strokeStyle=C.ink;ctx.lineWidth=3.5;ctx.beginPath();for(let i=0;i<=60;i++){const xx=x*i/60;const y=GV.Y(ideal(P0,xx));if(i)ctx.lineTo(GV.X(xx),y);else ctx.moveTo(GV.X(xx),y);}ctx.stroke();ctx.restore();dot(GV.X(x),GV.Y(ideal(P0,x)),6,'#fff',C.ink);
    tile(800,340,360,96,'Acceleration','5,200 g');tile(800,450,175,124,'Time in pipe',(Math.min(t,tEnd)*1000).toFixed(1)+' ms','thousandths');tile(990,450,170,124,'Speed',Math.round(ideal(P0,x))+' m/s',Math.round(mph(ideal(P0,x)))+' mph');
    T('Time is slowed about 300 times.',800,600,{s:13,c:C.mute});}},
/* 4 */{ch:4,cap:()=>S.rfSeen?'Measured: about <b>200 m/s</b> in one university’s demo, 690 mph in another. Air rushing in behind the ball can’t follow much faster than sound, so the push fades. With friction and leftover air, the ball gets maybe 13% of the work.':
    'Real cannons are slower than 559 m/s. <b>Switch to the rough fix</b> to see why, and compare with measured speeds.',
  alt:'The simple model pretends air refills behind the ball instantly. Real air has to rush in, and it can’t keep up with a ball going that fast.',
  need:()=>S.rfSeen?null:'Switch to the rough fix.',
  ui:()=>'<span class="seg" role="group" aria-label="Model">'+[[0,'Simple model'],[1,'Rough fix']].map(m=>'<button type="button" data-rf="'+m[0]+'" aria-pressed="'+(S.rf===m[0])+'">'+m[1]+'</button>').join('')+'</span>',
  act(d){if(d.rf!=null){S.rf=+d.rf;if(S.rf)S.rfSeen=1;}},
  draw(){ctx.fillStyle='#f6f6f3';ctx.fillRect(0,0,W,H);tube({inside:0,openL:1});
    axes(GV,{yt:[0,200,400,600],ys:GV.ys,tmax:L,tstep:1,tl:m=>m+' m',xl:'distance along the pipe',title:'Ball speed (m/s)',subx:0});
    ctx.save();ctx.lineWidth=3;ctx.strokeStyle=S.rf?'rgba(0,0,0,.3)':C.ink;ctx.beginPath();for(let i=0;i<=60;i++){const xx=L*i/60,y=GV.Y(ideal(P0,xx));if(i)ctx.lineTo(GV.X(xx),y);else ctx.moveTo(GV.X(xx),y);}ctx.stroke();
    if(S.rf){ctx.strokeStyle=C.red;ctx.beginPath();R0.forEach((p,i)=>{const X=GV.X(p[0]),Y=GV.Y(p[1]);if(i)ctx.lineTo(X,Y);else ctx.moveTo(X,Y);});ctx.stroke();}ctx.restore();
    T('simple: 559',GV.X(L)+8,GV.Y(559)+5,{s:13,w:700});if(S.rf)T('rough fix: '+Math.round(R0[R0.length-1][1]),GV.X(L)+8,GV.Y(R0[R0.length-1][1])+20,{s:13,w:700,c:C.red});
    dot(GV.X(L),GV.Y(200),7,C.flag,C.ink);T('measured ≈ 200 (UW)',GV.X(L)+8,GV.Y(200)+16,{s:13,w:700});dot(GV.X(L),GV.Y(308),7,C.flag,C.ink);T('690 mph (Harvard)',GV.X(L)+8,GV.Y(308)-8,{s:13,w:700});
    tile(60,40,330,124,'Work the air does','390 J','127 N × 3.07 m (most it could be)');tile(410,40,330,124,'Ball’s energy at 200 m/s','50 J','½ × 0.0025 × 200²');tile(760,40,380,124,'Ends up in the ball','≈ 13%','the rest: sound, heat, air shoved along');}},
/* 5 */{ch:5,cap:()=>Object.keys(S.altSeen).length>=2?'At RJ the air is thinner: Denver’s air pushes about 18% less, so the same cannon gets about 105 N and leaves a little slower. Pressure depends on how much air is stacked above you.':
    'Our school is a mile up. <b>Fire the same cannon at sea level, in Denver, and on Pikes Peak.</b> Same pipe, same ball, less air above.',
  alt:'Air pressure is the weight of the air above you. Go up a mile and there is less air on top, so it pushes less.',
  need:()=>Object.keys(S.altSeen).length<2?'Try at least two places.':null,
  ui:()=>'<span class="seg">'+[[0,'Sea level'],[1609,'Denver'],[4302,'Pikes Peak']].map(a=>'<button type="button" data-alt="'+a[0]+'" class="'+(S.altSeen[a[0]]?'done':'')+'" aria-pressed="'+(S.alt===a[0])+'">'+a[1]+'</button>').join('')+'</span>',
  act(d){if(d.alt!=null){S.alt=+d.alt;S.altSeen[S.alt]=1;S.altT=0;}},enter(){S.altT=0;S.altSeen[S.alt]=1;},replay(){S.altT=0;},
  draw(bt,dt){S.altT+=dt;ctx.fillStyle='#f6f6f3';ctx.fillRect(0,0,W,H);const P=pAt(S.alt),F=P*AB,rs=rough(P),vr=rs[rs.length-1][1];
    tube({inside:0,openL:1});const u=lin(S.altT,.5,1.5),bx=TX+24+Math.min(u*u,1)*(TW-48);ppb(bx,TY,20);for(let i=0;i<3;i++)can(TX+TW+70+i*48,TY,{hole:u>=1&&i<(vr>290?2:1)});
    tile(60,40,260,124,'Air pressure',f1(P/1000)+' kPa',S.alt?S.alt.toLocaleString()+' m up':'sea level');tile(340,40,240,124,'Push on the ball',Math.round(F)+' N','= P × A');tile(600,40,260,124,'Simple model',Math.round(ideal(P,L))+' m/s','no losses');tile(880,40,280,124,'Rough fix',Math.round(vr)+' m/s',Math.round(mph(vr))+' mph');
    /* air column */
    T('Air above you',60,378,{s:17,w:700});[[0,'Sea level'],[1609,'Denver'],[4302,'Pikes Peak']].forEach((a,i)=>{const p=pAt(a[0])/P0,x=60+i*150;ctx.fillStyle='#eef3fb';ctx.fillRect(x,420,110,150);ctx.fillStyle=a[0]===S.alt?C.blue:'rgba(37,99,201,.4)';ctx.fillRect(x,420+150*(1-p),110,150*p);T(a[1],x+55,592,{s:14,w:700,a:'center'});T(Math.round(p*100)+'%',x+55,412,{s:14,a:'center',c:C.mute});});
    T('Pikes Peak: 4,302 m. Denver: 1,609 m (one mile).',560,470,{s:16,c:C.mute});T('Pressures from the standard atmosphere.',560,496,{s:16,c:C.mute});}}
];
function pSync(){const o=$('vaco');if(o)o.textContent=Math.round(S.vac*100)+'%';}

Story.run({id:'vacuum',lab:'PhysLab',H:H,off:0,chapters:CH,beats:BEATS,
  title:'Raider PhysLab · Can air alone fire a ping-pong ball through a soda can? (Pressure, story version)',
  words:[['pressure',/pressure/i],['area',/area/i],['force',/force|push/i],['balanced',/balanc|both sides|cancel|equal/i],['acceleration',/accelerat|F ?= ?ma|a ?= ?F/i]],
  order:['Pressure is force spread over area, so a small area means a big pressure.','The air pushes on everything with 101 kPa, equally on both sides, so we don’t notice.','Pump the air out of one side and the other side’s push is left over: 127 N on a 2.5 g ball.','A huge force on a tiny mass gives a huge acceleration, so the ball leaves at hundreds of m/s.'],
  state:{p1:null,lg:0,lgSeen:{},vac:0,rf:0,rfSeen:0,alt:1609,altSeen:{},altT:0},
  frozen(S,qs){if(qs.has('p1'))S.p1=qs.get('p1');if(qs.has('rf')){S.rf=1;S.rfSeen=1;}},
  reset(S){Object.assign(S,{p1:null,lg:0,lgSeen:{},vac:0,rf:0,rfSeen:0,alt:1609,altSeen:{}});},
  copyLines(S){return['My speed guess: '+(S.p1?'about '+Number(S.p1).toLocaleString()+' mph':'(skipped)')+'. (Simple model: 1,250 mph. Measured: about 450–690 mph.)'];}});
window.__vacModel={P0,AB,MB,L,pAt,ideal,rough,CONTACT,kPa,WT};
})();
