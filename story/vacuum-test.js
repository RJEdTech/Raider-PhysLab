/* Test yourself questions for "Can air alone fire a ping-pong ball through a soda can?" (vacuum cannon story). Steps are 1-based story steps. */
TestYourself.mount({lab:'PhysLab',id:'vacuum',title:'Raider PhysLab · Can air alone fire a ping-pong ball?',el:'#ty',scrollTo:'#stagebox',go:i=>window.__story.go(i),
 questions:[
 {q:'A 500 N push is spread over 0.25 m². What is the pressure, in pascals (N/m²)?',answer:2000,tol:1,unit:'Pa',
  hint:'Pressure = force ÷ area = 500 ÷ 0.25.',step:2,stepName:'pressure',
  why:'500 N ÷ 0.25 m² = 2,000 Pa.'},
 {q:'Why do snowshoes keep you from sinking into deep snow?',choices:['They spread your weight over a bigger area, so the pressure is smaller','They make you lighter','They push the snow down harder','They trap air under your feet'],answer:0,
  hint:'Your weight doesn’t change. What changes is the area it is spread over.',step:2,stepName:'pressure',
  why:'Same force over a much bigger area means much less pressure, so the snow can hold you.'},
 {q:'Sea-level air pushes 101,000 Pa. What force does it put on a window of 0.5 m² if the other side has no air?',answer:50500,tol:50,unit:'N',
  hint:'Force = pressure × area = 101,000 × 0.5.',step:3,stepName:'air pushes',
  why:'101,000 Pa × 0.5 m² = 50,500 N. Normally air on the other side pushes back just as hard, so the window is fine.'},
 {q:'A net force of 10 N acts on a 2 g (0.002 kg) ball. What is its acceleration?',answer:5000,tol:1,unit:'m/s²',
  hint:'a = F ÷ m = 10 ÷ 0.002. Use kilograms.',step:4,stepName:'fire',
  why:'10 ÷ 0.002 = 5,000 m/s², about 500 g.'},
 {q:'The same vacuum cannon is fired at sea level and in Denver. Why is it a little slower in Denver?',choices:['The air pressure is lower, so the push on the ball is smaller','Gravity is weaker in Denver','The ball is lighter in Denver','Cold air slows the ball'],answer:0,
  hint:'The push comes from the outside air. How much air is above you a mile up?',step:6,stepName:'at RJ',
  why:'Less air above you means lower pressure (about 83 kPa in Denver), so less force on the ball and a lower speed.'}]});
