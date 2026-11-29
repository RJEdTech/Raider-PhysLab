/* Test yourself questions for "How much energy does a Jell-O pool take?" Steps are 1-based story steps. */
TestYourself.mount({lab:'PhysLab',id:'jello',title:'Raider PhysLab · How much energy does a Jell-O pool take?',el:'#ty',scrollTo:'#stagebox',go:i=>window.__story.go(i),
 questions:[
 {q:'How much energy heats 2 kg of water from 20°C to 70°C? (c = 4,186 J per kg per °C)',answer:418600,tol:200,unit:'J',
  hint:'Q = m c ΔT = 2 × 4,186 × 50.',step:2,stepName:'heat it',
  why:'2 × 4,186 × 50 = 418,600 J.'},
 {q:'A 1,500 W kettle delivers all its energy to the water. How many seconds to deliver 300,000 J?',answer:200,tol:1,unit:'s',
  hint:'Time = energy ÷ power = 300,000 ÷ 1,500.',step:3,stepName:'how long',
  why:'300,000 J ÷ 1,500 J/s = 200 s, a little over 3 minutes.'},
 {q:'You double the mass of the batch and also double the number of burners. What happens to the heating time?',choices:['It stays the same','It doubles','It halves','It goes up 4 times'],answer:0,
  hint:'Twice the energy needed, but twice the power delivering it.',step:3,stepName:'how long',
  why:'Q doubles and power doubles, so time = Q ÷ P stays the same.'},
 {q:'A 60 kg student (density 985 kg/m³) floats in salt water of density 1,030 kg/m³. About what percent of her is below the surface?',answer:95.6,tol:.6,unit:'%',
  hint:'Fraction under = your density ÷ the liquid’s density = 985 ÷ 1,030.',step:4,stepName:'can you swim?',
  why:'985 ÷ 1,030 ≈ 0.956, so about 96% under. Denser liquid, you ride higher.'},
 {q:'Why can’t you swim forward in a pool of firm Jell-O, even though you float?',choices:['The gel won’t flow backward when you push it, so it can’t push you forward','Jell-O is less dense than water','Gravity is stronger in Jell-O','Jell-O is too cold'],answer:0,
  hint:'Swimming is Newton’s third law: you push the water back, it pushes you forward. What does the gel do instead?',step:4,stepName:'can you swim?',
  why:'You only move forward by throwing fluid backward. A firm gel tears instead of flowing, so there is little push back on you.'}]});
