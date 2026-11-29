/* Raider PhysLab story: How much energy does a Jell-O pool take? (Q = mcΔT, power and time, buoyancy and swimming)
   Built Nov 29, 2026 from "World's Largest Jello Pool" (Mark Rober, 2019). Batch size, drums and the 160°F finding are
   from the video (sources in jello.html); burner power, efficiency and densities are my estimates. */
(function(){
'use strict';
const {W,FONT,C,ctx,S,$,clamp,lerp,ease,ph,lin,f1,fx1,rr,T,pill,rich,seg,arrow,mul,axes,dot,count}=Story;
const tile=(x,y,w,h,l,v,sub)=>Story.tile(x,y,w,sub?Math.max(h,124):h,l,v,sub);
const H=624;

/* ---------- the model ---------- */
const GAL=3.785,C_W=4186;                          /* liters per gallon; J per kg per °C (mostly water) */
const BATCH=550*GAL;                               /* one day: 10 drums × 55 gal ≈ 2,082 kg */
const F2C=f=>(f-32)*5/9;
const Q=(kg,fromF,toF)=>kg*C_W*(F2C(toF)-F2C(fromF));
const BURNER=15000;                                /* a propane drum burner, about 15 kW (≈ 51,000 BTU/h) */
const hours=(q,p,n,eff)=>q/(p*n*eff)/3600;
/* swimming: 70 kg person, density 985 kg/m³; Jell-O about 1,050 kg/m³ (water plus sugar) */
const PM=70,PR=985,RW=1000,RJ=1050;

/* ---------- drawing ---------- */
function drum(x,y,s,fill,col,o){o=o||{};ctx.save();const w=56*s,h=84*s;const g=ctx.createLinearGradient(x-w/2,0,x+w/2,0);g.addColorStop(0,'#3b4a5a');g.addColorStop(.5,'#6d8094');g.addColorStop(1,'#33414f');ctx.fillStyle=g;rr(x-w/2,y-h,w,h,5*s);ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.25)';ctx.lineWidth=2*s;[.3,.7].forEach(f=>{ctx.beginPath();ctx.moveTo(x-w/2,y-h*f);ctx.lineTo(x+w/2,y-h*f);ctx.stroke();});
  if(fill>0){ctx.fillStyle=col||'rgba(200,30,50,.85)';ctx.fillRect(x-w/2+4*s,y-4*s-(h-8*s)*fill,w-8*s,(h-8*s)*fill);}
  if(o.flame){const t=performance.now()/120;for(let i=0;i<5;i++){const fx=x-w/2+w*(i+.5)/5,fh=(10+6*Math.sin(t+i*1.7))*s;ctx.fillStyle='rgba(60,120,255,.85)';ctx.beginPath();ctx.moveTo(fx-5*s,y+12*s);ctx.quadraticCurveTo(fx,y+12*s-fh*2,fx+5*s,y+12*s);ctx.fill();}}
  ctx.restore();}
function thermo(x,y,h,tF){ctx.save();ctx.fillStyle='#fff';rr(x-9,y-h,18,h,9);ctx.fill();ctx.strokeStyle='#9aa1a8';ctx.lineWidth=2;ctx.stroke();ctx.beginPath();ctx.arc(x,y+6,15,0,7);ctx.fillStyle=C.red;ctx.fill();
  const f=clamp((tF-30)/(200-30),0,1);ctx.fillStyle=C.red;ctx.fillRect(x-4,y-(h-8)*f,8,(h-8)*f+6);
  [32,100,160,212].forEach(v=>{const yy=y-(h-8)*(v-30)/170;seg(x+10,yy,x+18,yy,C.gray,1.5);T(v+'°F',x+22,yy+5,{s:13,c:v===160?C.red:C.mute,w:v===160?700:500});});ctx.restore();}
function person(x,y,s,sub,o){o=o||{};ctx.save();ctx.translate(x,y);ctx.scale(s,s);ctx.fillStyle='#e8b996';ctx.beginPath();ctx.ellipse(0,0,70,13,0,0,7);ctx.fill();ctx.beginPath();ctx.arc(80,-2,12,0,7);ctx.fill();
  ctx.strokeStyle='#e8b996';ctx.lineWidth=8;ctx.lineCap='round';const a=o.stroke||0;ctx.beginPath();ctx.moveTo(40,-4);ctx.lineTo(40+Math.cos(a)*55,-4+Math.sin(a)*40);ctx.stroke();ctx.beginPath();ctx.moveTo(-60,4);ctx.lineTo(-100,10);ctx.stroke();ctx.restore();}

/* ---------- beats ---------- */
const CH=['The question','Heat it','How long','Can you swim?'];
const BEATS=[
/* 0 */{ch:0,cap:()=>S.p1==null?'A real backyard pool, filled with 15 tons of red Jell-O. Each day: 550 gallons heated in 55-gallon drums to 160°F. <b>With one propane burner, how long would one day’s batch take?</b>':
    'Hold that guess. First: how much energy that heating takes.',
  alt:'550 gallons is about 2,000 kg of water-like mix. Heating that much by about 100°F is a lot of energy.',
  need:()=>S.p1==null?'Pick a time.':null,
  ui:()=>S.p1==null?[['0.3','About 20 minutes'],['2','About 2 hours'],['18','About 18 hours']].map(v=>'<button type="button" class="choice" data-p1="'+v[0]+'">'+v[1]+'</button>').join(''):'<span class="small">You picked <b>'+({'0.3':'about 20 minutes','2':'about 2 hours','18':'about 18 hours'}[S.p1])+'</b>.</span>',
  act(d){if(d.p1&&S.p1==null){S.p1=d.p1;count('story/PhysLab/jello/time-'+(d.p1==='18'?'right':'wrong'));}},
  draw(bt){ctx.fillStyle='#f6f6f3';ctx.fillRect(0,0,W,H);
    /* pool */
    ctx.fillStyle='#d9d4c7';rr(60,250,520,240,14);ctx.fill();const g=ctx.createLinearGradient(0,270,0,470);g.addColorStop(0,'#e0283c');g.addColorStop(1,'#8f0f1f');ctx.fillStyle=g;rr(76,266,488,208,10);ctx.fill();
    ctx.fillStyle='rgba(255,255,255,.25)';for(let i=0;i<6;i++){ctx.beginPath();ctx.ellipse(130+i*75,300+(i%2)*40,22,5,0,0,7);ctx.fill();}
    T('15 tons of Jell-O',320,520,{s:16,c:C.mute,a:'center'});
    for(let i=0;i<4;i++)drum(680+i*80,470,1,.7,null,{flame:true});T('55-gallon drums',830,520,{s:16,c:C.mute,a:'center'});
    T('How much energy does a Jell-O pool take?',60,90,{s:30,w:700});T('A real engineering problem: heat, time, and whether you can swim in it.',60,124,{s:17,c:C.mute});
    tile(620,160,260,124,'Each day','550 gal','10 drums × 55 gal');tile(900,160,260,124,'Heat it to','160°F','or it won’t set firm');}},
/* 1 */{ch:1,uiStatic:true,uiSync:hSync,cap:'Energy to heat something: <b>Q = m c ΔT</b>. Mass 2,082 kg, c = 4,186 J per kg per °C (it is mostly water), and ΔT from tap water to 160°F. <b>Change the start temperature</b> and watch Q.',
  alt:'Q is heat energy. Twice the mass or twice the temperature rise means twice the energy.',
  need:()=>S.tSeen<2?'Move the start temperature slider.':null,
  ui:()=>'<label>Start temperature <input type="range" id="t0" min="35" max="100" step="1" value="'+S.t0+'"><output id="t0o"></output></label>',
  input(t){if(t.id==='t0'){S.t0=+t.value;S.tSeen++;hSync();}},
  draw(){ctx.fillStyle='#f6f6f3';ctx.fillRect(0,0,W,H);const q=Q(BATCH,S.t0,160),dT=F2C(160)-F2C(S.t0);
    for(let i=0;i<10;i++)drum(90+(i%5)*70,i<5?260:400,.8,.85,'rgba(120,170,220,.8)');T('one day: 10 drums',230,440,{s:15,c:C.mute,a:'center'});
    thermo(470,420,300,S.t0);seg(450,420-292*(S.t0-30)/170,430,420-292*(S.t0-30)/170,C.blue,3);T('start',425,420-292*(S.t0-30)/170+5,{s:13,c:C.blue,a:'right',w:700});
    tile(560,40,280,124,'Mass','2,082 kg','550 gal of mostly water');tile(860,40,300,124,'Temperature rise',f1(dT)+' °C',S.t0+'°F → 160°F');
    rich([['Q = ',C.ink,600],['2,082',C.ink,700],[' × ',C.ink,500],['4,186',C.ink,700],[' × ',C.ink,500],[f1(dT),C.red,700]],560,240,24);
    T('= '+Math.round(q/1e6)+' million joules',560,284,{s:30,w:800,c:C.red});
    T('= '+Math.round(q/3.6e6)+' kWh, about '+Math.round(q/(15*3600)).toLocaleString()+' phone charges',560,322,{s:18,c:C.mute});
    T('Every day, for a week.',560,380,{s:18,w:700});T('Why 160°F? The team’s tests showed the Jell-O set firm',560,420,{s:16,c:C.mute});T('only when the mix got hotter than that.',560,444,{s:16,c:C.mute});}},
/* 2 */{ch:2,uiStatic:true,uiSync:hSync,cap:()=>'Power is energy per second: <b>time = Q ÷ power</b>. One 15 kW burner with half the heat lost to the air takes about 18 hours. <b>Change the drums heated at once.</b>'+(S.p1==='18'?' Your guess was right.':''),
  alt:'Ten burners at once deliver ten times the power, so the same energy goes in ten times faster.',
  need:()=>S.nSeen<2?'Try more drums at once.':null,
  ui:()=>'<label>Drums heated at once <input type="range" id="nb" min="1" max="10" step="1" value="'+S.nb+'"><output id="nbo"></output></label><label>Heat that reaches the mix <input type="range" id="ef" min="20" max="90" step="5" value="'+S.ef+'"><output id="efo"></output></label>',
  input(t){if(t.id==='nb'){S.nb=+t.value;S.nSeen++;}if(t.id==='ef')S.ef=+t.value;hSync();},
  draw(){ctx.fillStyle='#f6f6f3';ctx.fillRect(0,0,W,H);const q=Q(BATCH,60,160),hr=hours(q,BURNER,S.nb,S.ef/100);
    for(let i=0;i<10;i++)drum(90+(i%5)*70,i<5?230:370,.8,.85,null,{flame:i<S.nb});T(S.nb+' burner'+(S.nb>1?'s':'')+' lit',230,420,{s:15,c:C.mute,a:'center'});
    tile(560,40,280,124,'Energy needed',Math.round(q/1e6)+' MJ','60°F → 160°F');tile(860,40,300,124,'Power in',f1(BURNER*S.nb*S.ef/100/1000)+' kW',S.nb+' × 15 kW × '+S.ef+'%');
    T('time = '+Math.round(q/1e6)+' MJ ÷ '+f1(BURNER*S.nb*S.ef/100/1000)+' kW',560,230,{s:20,w:600});T('= '+(hr<1?Math.round(hr*60)+' minutes':f1(hr)+' hours'),560,276,{s:34,w:800,c:C.red});
    /* bar: hours in a day */
    ctx.fillStyle='#eef0f2';rr(560,320,560,36,6);ctx.fill();ctx.fillStyle=hr>24?C.red:C.good;rr(560,320,Math.min(560,560*hr/24),36,6);ctx.fill();T('one day = 24 h',1120,374,{s:14,c:C.mute,a:'right'});
    T(hr>24?'Too slow: the batch would not be ready before the next one.':'Fits in a day.',560,410,{s:17,w:700,c:hr>24?C.red:C.good});
    T('Burner power and the share of heat that reaches the mix are my estimates.',560,600,{s:13,c:C.mute});}},
/* 3 */{ch:3,uiStatic:true,uiSync:wSync,cap:()=>S.wSeen>=2?'Floating works: Jell-O is a bit denser than water, so you ride a little higher. Swimming doesn’t: your hand can’t throw the gel backward, so it can’t push you forward. In the team’s words, like swimming in snot.':
    'Can you swim in it? Two questions: do you float, and can you push yourself along? <b>Switch between water and Jell-O.</b>',
  alt:'Floating: the pool pushes up with the weight of what you shove aside. Swimming: you move forward only by throwing water backward, Newton’s third law.',
  need:()=>S.wSeen<2?'Try both pools.':null,
  ui:()=>'<span class="seg">'+[[0,'Water'],[1,'Jell-O']].map(a=>'<button type="button" data-pl="'+a[0]+'" aria-pressed="'+(S.pl===a[0])+'">'+a[1]+'</button>').join('')+'</span>',
  act(d){if(d.pl!=null){S.pl=+d.pl;S.wK[S.pl]=1;S.wSeen=Object.keys(S.wK).length;}},enter(){S.wK[S.pl]=1;S.wSeen=Object.keys(S.wK).length;},
  draw(bt){ctx.fillStyle='#f6f6f3';ctx.fillRect(0,0,W,H);const jel=S.pl===1,rho=jel?RJ:RW,sub=PR/rho;
    const top=230;const g=ctx.createLinearGradient(0,top,0,520);if(jel){g.addColorStop(0,'#e0283c');g.addColorStop(1,'#8f0f1f');}else{g.addColorStop(0,'#7cc4ec');g.addColorStop(1,'#2a6fa8');}
    const stroke=(bt*2.2)%(Math.PI*2);person(330,top+(sub-.5)*34,1.3,sub,{stroke:Math.sin(stroke)*1.2});ctx.save();ctx.globalAlpha=.82;ctx.fillStyle=g;rr(40,top,620,290,10);ctx.fill();ctx.restore();seg(40,top,660,top,'rgba(255,255,255,.8)',2);
    T('surface',48,top-8,{s:13,c:C.mute});
    if(!jel){for(let i=0;i<6;i++){const x=250-((bt*90+i*40)%220);arrow(x+20,top+60+i*8,x-20,top+60+i*8,'rgba(255,255,255,.8)',2,{head:6});}arrow(470,top-24,560,top-24,C.good,5);pill('you move forward',515,top-48,{bg:C.good,c:'#fff',s:13});}
    else{ctx.strokeStyle='rgba(255,255,255,.55)';ctx.lineWidth=2;for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(380+i*12,top+20);ctx.lineTo(372+i*12,top+60);ctx.lineTo(384+i*12,top+90);ctx.stroke();}pill('the gel tears instead of flowing back',330,top-40,{bg:C.red,c:'#fff',s:13});}
    tile(700,40,220,124,'Pool density',rho.toLocaleString(),'kg/m³ · '+(jel?'with sugar (est.)':'fresh water'));tile(940,40,220,124,'You (70 kg)','985','kg/m³ · a typical person');
    tile(700,180,460,124,'Part of you below the surface',Math.round(sub*100)+'%','= your density ÷ the pool’s density');
    T('Floating: the pool pushes up with the',700,350,{s:16});T('weight of the stuff you shove aside.',700,374,{s:16});T('Swimming: throw fluid back, get pushed',700,420,{s:16});T('forward (Newton’s third law).',700,444,{s:16});}}
];
function hSync(){const a=$('t0o'),b=$('nbo'),c=$('efo');if(a)a.textContent=S.t0+'°F';if(b)b.textContent=S.nb;if(c)c.textContent=S.ef+'%';}
function wSync(){}

Story.run({id:'jello',lab:'PhysLab',H:H,off:0,chapters:CH,beats:BEATS,
  title:'Raider PhysLab · How much energy does a Jell-O pool take? (Heat, power, floating, story version)',
  words:[['Q = mcΔT',/mc|ΔT|specific heat|heat energy/i],['power',/power|watt|kW/i],['time',/hour|time|minute/i],['density',/densit|dense/i],['third law',/third law|push(es)? back|throw/i]],
  order:['Heating each day’s 550 gallons to 160°F takes about 490 million joules: Q = mcΔT.','Time = energy ÷ power, so one burner would take most of a day.','Heating many drums at once multiplies the power and cuts the time.','You float in Jell-O, but you can’t swim, because the gel won’t flow back for you to push on.'],
  state:{p1:null,t0:60,tSeen:0,nb:1,nSeen:0,ef:50,pl:0,wK:{},wSeen:0},
  frozen(S,qs){if(qs.has('p1'))S.p1=qs.get('p1');},
  reset(S){Object.assign(S,{p1:null,t0:60,tSeen:0,nb:1,nSeen:0,ef:50,pl:0,wK:{},wSeen:0});},
  copyLines(S){return['My time guess for one burner: '+({'0.3':'about 20 minutes','2':'about 2 hours','18':'about 18 hours'}[S.p1]||'(skipped)')+'. (About 18 hours with half the heat lost.)'];}});
window.__jelloModel={Q,BATCH,hours,BURNER};
})();
