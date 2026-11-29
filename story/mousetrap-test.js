/* Test yourself questions for "How does one ball set off 4,000 traps?" (mousetrap story). Steps are 1-based story steps. */
TestYourself.mount({lab:'PhysLab',id:'mousetrap',title:'Raider PhysLab · How does one ball set off 4,000 traps?',el:'#ty',scrollTo:'#stagebox',go:i=>window.__story.go(i),
 questions:[
 {q:'A spring’s torque grows steadily from 0.2 N·m to 0.6 N·m as you twist it through 2 radians. How much energy does it store, in joules?',answer:.8,tol:.01,unit:'J',
  hint:'Energy is the area under the torque–angle line. It is a trapezoid: ½ × (0.2 + 0.6) × 2.',step:2,stepName:'setting the trap',
  why:'Area = ½ × (0.2 + 0.6) × 2 = 0.8 J.'},
 {q:'A 2.7 g ball leaves a trap and rises 0.8 m. About how much kinetic energy did it leave with? (g = 9.8 m/s²)',answer:.021,tol:.002,unit:'J',
  hint:'All its kinetic energy turns into height: KE = m g h = 0.0027 × 9.8 × 0.8.',step:3,stepName:'where the energy goes',
  why:'m g h = 0.0027 × 9.8 × 0.8 ≈ 0.021 J. Going up, kinetic energy becomes gravitational energy.'},
 {q:'A mousetrap car’s wheels spin at the start and it barely moves. What change helps most?',choices:['A longer lever on the trap’s bar','A shorter lever on the trap’s bar','A stronger mousetrap','Tie the string closer to the bar’s hinge'],answer:0,
  hint:'Spinning wheels mean the push is bigger than the grip. Which change spreads the same energy over a longer, gentler pull?',step:4,stepName:'your car',
  why:'A longer lever pulls more string with a smaller force. Same energy, smaller push at the tire, so the wheels grip.'},
 {q:'Each fired trap sets off exactly 3 new traps. Starting from one trap, how many traps fire in round 5 alone?',answer:243,tol:.01,unit:'traps',
  hint:'Round 1: 3, round 2: 9, round 3: 27… Each round is 3 times the last: 3⁵.',step:5,stepName:'doubling',
  why:'3⁵ = 243. Multiplying by the same number each round is exponential growth.'},
 {q:'In a reactor, on average each split nucleus causes 0.97 more splits. What happens?',choices:['The reaction slowly dies out','It holds steady','It grows faster and faster','It explodes at once'],answer:0,
  hint:'k = 0.97 is less than 1. Is each round bigger or smaller than the last?',step:7,stepName:'the reactor',
  why:'With k below 1, each round is a little smaller, so the reaction fades. Operators keep k at exactly 1 for steady power.'}]});
