/* Test yourself questions for "Can you sink the shot?" (cannon story). Steps are 1-based story steps. */
TestYourself.mount({lab:'PhysLab',id:'cannon',title:'Raider PhysLab · Can you sink the shot?',el:'#ty',scrollTo:'#stagebox',go:i=>window.__story.go(i),
 questions:[
 {q:'A ball is launched at 20 m/s, 30° above level. What is its sideways speed? (cos 30° ≈ 0.866)',answer:17.3,tol:.1,unit:'m/s',
  hint:v=>Math.abs(v-10)<.1?'10 m/s is the up part (20 × sin 30°). Sideways uses cos.':'Sideways = speed × cos(angle) = 20 × 0.866.',step:2,stepName:'split the launch',
  why:'20 × cos 30° ≈ 17.3 m/s sideways (and 20 × sin 30° = 10 m/s up).'},
 {q:'Ignoring air, a ball leaves level ground going up at 9.8 m/s. How long is it in the air?',answer:2,tol:.05,unit:'s',
  hint:v=>Math.abs(v-1)<.05?'1 s gets it to the top. It needs the same time to come back down.':'Its up speed drops 9.8 m/s every second, so it reaches the top in 1 s. Then it falls back.',step:3,stepName:'range',
  why:'1 s up and 1 s down: 2 × 9.8 ÷ 9.8 = 2 s.'},
 {q:'With no air, a launcher at 45° lands its ball 30 m away. Where does it land at 15°? (Hint: 15° and 75° land at the same spot; sin 30° = 0.5)',answer:15,tol:.1,unit:'m',
  hint:'Range = v² sin(2θ) ÷ g. At 45°, sin 90° = 1 gives 30 m. At 15°, sin 30° = 0.5.',step:3,stepName:'range',
  why:'Range scales with sin(2θ): 30 m × sin 30° = 15 m.'},
 {q:'With no air, which other angle lands at the same spot as a 20° launch at the same speed?',answer:70,tol:.01,unit:'°',
  hint:'Angles that add up to 90° land together, like 30° and 60°.',step:4,stepName:'the bucket',
  why:'sin(2 × 20°) = sin 40° = sin 140° = sin(2 × 70°), so 20° and 70° land together.'},
 {q:'Why does a real tennis ball go farthest at a little less than 45°?',choices:['Air drag takes more from high shots, which stay up longer','Gravity is weaker for low shots','The ball spins faster at low angles','A launcher always works best at low angles'],answer:0,
  hint:'Watch the 60° shot with air on. It spends the longest time in the air.',step:5,stepName:'real air',
  why:'Drag acts the whole time the ball flies. High shots fly longest, so they lose the most; tilting a little lower wins.'}]});
