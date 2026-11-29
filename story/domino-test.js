/* Test yourself questions for "How fast can a robot set up 100,000 dominoes?" Steps are 1-based story steps. */
TestYourself.mount({lab:'PhysLab',id:'domino',title:'Raider PhysLab · How fast can a robot set up 100,000 dominoes?',el:'#ty',scrollTo:'#stagebox',go:i=>window.__story.go(i),
 questions:[
 {q:'A robot places 7,200 parts in 2 hours. How many is that per minute?',answer:60,tol:.01,unit:'per minute',
  hint:'First per hour: 7,200 ÷ 2. Then divide by 60 minutes.',step:2,stepName:'rates',
  why:'7,200 ÷ 2 = 3,600 per hour; 3,600 ÷ 60 = 60 per minute.'},
 {q:'A gripper picks up 1 part every 2 seconds. A new gripper picks up 4 parts at once, still every 2 seconds. How many parts per minute now?',answer:120,tol:.01,unit:'per minute',
  hint:'30 grabs a minute (60 ÷ 2), and each grab now carries 4.',step:3,stepName:'300 at once',
  why:'30 grabs × 4 parts = 120 per minute, four times the old rate.'},
 {q:'Loading a tray takes 6 minutes and the delivery trip takes 4 minutes, and they happen at the same time. You make the trip 2 minutes faster. How long is each cycle now?',answer:6,tol:.01,unit:'min',
  hint:'The cycle is set by the slower job. Which one is it?',step:4,stepName:'bottleneck',
  why:'Still 6 minutes: loading is the bottleneck. Speeding up the trip changes nothing.'},
 {q:'Why must a domino robot place each domino precisely, not just fast?',choices:['One gap that is too wide, or one domino out of line, stops the whole chain','Dominoes are expensive','Fast placement breaks dominoes','Precise placement is faster'],answer:0,
  hint:'Watch where the chain stops when the placement is sloppy.',step:5,stepName:'precision',
  why:'A chain reaction is only as good as its worst link: one miss stops everything after it.'}]});
