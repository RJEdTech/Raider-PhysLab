/* Test yourself questions for "How do you find a bomb you can't see?" Steps are 1-based story steps. */
TestYourself.mount({lab:'PhysLab',id:'uxo',title:'Raider PhysLab · How do you find a bomb you can’t see?',el:'#ty',scrollTo:'#story',go:i=>window.Story.go(i),
 questions:[
 {q:'Why can a magnetometer find a buried steel bomb?',choices:['The steel becomes a small magnet in Earth’s field and adds a little extra field','The bomb gives off radio waves','Steel is hot and the sensor feels heat','The sensor sees through soil like an X-ray'],answer:0,
  hint:'In step 2, what happened to the field lines near the bomb?',step:2,stepName:'iron bends Earth’s magnetic field',
  why:'Earth’s field magnetizes the steel. Its own small field adds to Earth’s, and the magnetometer measures that extra bit.'},
 {q:'A magnetometer reads +250 nT at one spot and about 0 nT everywhere else along the line. Where should you dig?',choices:['Right under the +250 nT reading','Halfway between the spike and the end of the line','Where the reading is lowest','Anywhere: the spike is just noise'],answer:0,
  hint:'In step 3, where was the bomb compared with the peak?',step:3,stepName:'sweep the sensor',
  why:'For an upright buried magnet the strongest reading is straight above it, with small dips on either side.'},
 {q:'A buried object gives a 400 nT peak when the sensor is 1.3 m away. What is the peak if the sensor is 2.6 m away (twice as far)?',answer:50,tol:2,unit:'nT',
  hint:v=>Math.abs(v-200)<5?'That would be 1/r. A magnet’s field falls as 1/r³.':'Twice as far: divide by 2 × 2 × 2.',step:4,stepName:'deeper bombs fade fast',
  why:'400 ÷ 2³ = 400 ÷ 8 = 50 nT. Doubling the distance cuts the signal to one eighth.'},
 {q:'Rocks and soil make about ±10 nT of noise. Why are deep bombs often missed?',choices:['Their signal falls as 1/r³ and can drop below the noise','Deep bombs are not made of iron','The magnetometer only works on the surface','Deep bombs are always smaller'],answer:0,
  hint:'In step 4, slide to 4 m. Where is the peak compared with the gray band?',step:4,stepName:'deeper bombs fade fast',
  why:'Distance cubed grows fast. A bomb a few meters down can make a bump smaller than the natural ups and downs of the ground.'},
 {q:'A crew digs up 10 hot spots and finds 2 bombs and 8 pieces of scrap iron. What explains all the scrap?',choices:['A magnetometer responds to any iron, not just bombs','The magnetometer was broken','Scrap iron turns into bombs over time','Bombs are not magnetic'],answer:0,
  hint:'In step 5, what else was buried in the grid?',step:5,stepName:'clearing the range',
  why:'Nails, horseshoes and fence wire make the same kind of signal. That is why digging is slow, and why newer sensors try to tell bombs from scrap by the signal’s shape.'}]});
