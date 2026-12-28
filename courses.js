/* Raider PhysLab: topic sections and course pathways (from the courses' Canvas modules, Fall 2026 + Spring 2026).
   Tool ids that are not built yet are skipped automatically. */
BioLab.setSections({
  units: { 1: 'Motion (kinematics)', 2: 'Forces and Newton’s laws', 3: 'Work, energy and power', 4: 'Momentum and collisions',
           5: 'Torque and rotation', 6: 'Oscillations', 7: 'Fluids', 8: 'Waves and sound', 9: 'Light and optics',
           10: 'Electrostatics', 11: 'Circuits', 12: 'Magnetism and induction' },
  extra: { 0: 'Science skills and data', 13: 'Go further' },
  order: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
  further: 13,
  unitPrefix: ''
});

BioLab.COURSES = [
  { id: 'phys',finals:[{"t": "Physics fall final review", "units": [0, 1, 2, 3], "note": "Covers Units 1 to 4: motion, projectiles, forces, circular motion and gravity. Your teacher decides what is on the final, so check the study guide."}, {"t": "Physics spring final review", "units": [4, 5, 6, 7], "note": "Covers Units 5 to 8: energy, momentum, waves and sound, and light. Your teacher decides what is on the final, so check the study guide."}], name: 'Physics',
    blurb: 'Tools in the order Physics covers them, unit by unit.',
    units: [
      { n: 'Unit 1', t: 'One-dimensional motion', ids: ['motion1d', 'freefall'], links: [{ lesson: true, href: 'https://jackson-classroom.github.io/physics/1d-kinematics/position-time-graphs/', title: 'Position–time graphs', label: 'Mr. Jackson’s lesson', text: 'Read the graph, then walk the graph: slope, distance and displacement.', kind: 'Lesson' }] },
      { n: 'Unit 2', t: 'Two-dimensional motion and projectiles', ids: ['vectors2d', 'projectile'], links: [{ href: 'story/cannon.html', title: 'Can you sink the shot?', label: 'PhysLab story', text: 'A tennis-ball launcher at an angle: components, 45°, two angles that work, and real air.', kind: 'Story' }] },
      { n: 'Unit 3', t: 'Forces and Newton’s laws', ids: ['forces', 'friction', 'atwood', 'incline', 'elevator', 'twobody'], links: [{ lesson: true, href: 'https://jackson-classroom.github.io/physics/forces/newtons-first-law/', title: 'Newton’s first law', label: 'Mr. Jackson’s lesson', text: 'Free-body diagrams: balanced or unbalanced?', kind: 'Lesson' }, { lesson: true, href: 'https://jackson-classroom.github.io/physics/forces/net-force/', title: 'Net force and F = ma', label: 'Mr. Jackson’s lesson', text: 'Find the net force, then the acceleration.', kind: 'Lesson' }] },
      { n: 'Unit 4', t: 'Circular motion and gravity', ids: ['circular', 'gravity'] },
      { n: 'Unit 5', t: 'Work, power and energy', ids: ['skatepark', 'power', 'workenergy'], links: [{ href: 'story/mousetrap.html', title: 'How does one ball set off 4,000 traps?', label: 'PhysLab story', text: 'Spring energy as an area, where it goes, a mousetrap car, then chain reactions.', kind: 'Story' }, { href: 'story/jello.html', title: 'How much energy does a Jell-O pool take?', label: 'PhysLab story', text: 'Q = mcΔT for 550 gallons a day, time = energy ÷ power, and why you float but can’t swim.', kind: 'Story' }] },
      { n: 'Unit 6', t: 'Momentum', ids: ['collisions', 'impulse'] },
      { n: 'Unit 7', t: 'Waves and sound', ids: ['waves', 'sound'] },
      { n: 'Unit 8', t: 'Light and optics', ids: ['color', 'refraction', 'lenses'] }
    ],
    further: ['rocket', 'chaos', 'relativity'] },
  { id: 'honors',finals:[{"t": "Honors Physics fall final review", "units": [0, 1, 2, 3, 4], "note": "Covers Units 1 to 5, through work, energy and power. Your teacher decides what is on the final, so check the study guide."}, {"t": "Honors Physics spring final review", "units": [5, 6, 7, 8], "note": "Covers Units 6 to 9: momentum, waves and sound, optics, and circuits. Your teacher decides what is on the final, so check the study guide."}], name: 'Honors Physics',
    blurb: 'Tools in the order Honors Physics covers them: first semester, then second.',
    units: [
      { n: 'Unit 1', t: 'One-dimensional motion', ids: ['motion1d', 'freefall', 'linearize'] },
      { n: 'Unit 2', t: 'Two-dimensional motion', ids: ['vectors2d', 'projectile'], links: [{ href: 'story/cannon.html', title: 'Can you sink the shot?', label: 'PhysLab story', text: 'A tennis-ball launcher at an angle: components, 45°, two angles that work, and real air.', kind: 'Story' }] },
      { n: 'Unit 3', t: 'Forces and Newton’s laws', ids: ['forces', 'friction', 'incline', 'elevator', 'twobody', 'atwood'] },
      { n: 'Unit 4', t: 'Circular motion and gravity', ids: ['circular', 'gravity'] },
      { n: 'Unit 5', t: 'Work, power and energy', ids: ['skatepark', 'power', 'workenergy', 'springs'], links: [{ href: 'story/mousetrap.html', title: 'How does one ball set off 4,000 traps?', label: 'PhysLab story', text: 'Spring energy as an area, where it goes, a mousetrap car, then chain reactions.', kind: 'Story' }, { href: 'story/jello.html', title: 'How much energy does a Jell-O pool take?', label: 'PhysLab story', text: 'Q = mcΔT for 550 gallons a day, time = energy ÷ power, and why you float but can’t swim.', kind: 'Story' }] },
      { n: 'Unit 6', t: 'Momentum and collisions', ids: ['collisions', 'impulse'] },
      { n: 'Unit 7', t: 'Waves and sound', ids: ['pendulum', 'waves', 'sound'] },
      { n: 'Unit 8', t: 'Optics', ids: ['color', 'refraction', 'lenses'] },
      { n: 'Unit 9', t: 'Circuits and electricity', ids: ['coulomb', 'circuit', 'magnetism'] }
    ],
    further: ['rocket', 'chaos', 'relativity', 'photoelectric', 'doubleslit'] },
  { id: 'ap1',finals:[{"t": "AP Physics 1 fall final review", "units": [0, 1, 2, 3], "note": "Covers AP Units 1 to 4: kinematics, dynamics, energy and momentum. Your teacher decides what is on the final, so check the study guide. For AP-style drill, try <a href=\"https://wpwillson.github.io/Physics-Study-Game/?course=p1\" target=\"_blank\" rel=\"noopener\">Mr. Willson’s AP Physics Study Showdown</a>."}, {"t": "AP Physics 1 spring final review", "units": [4, 5, 6, 7], "note": "Covers AP Units 5 to 8: rotation, oscillations and fluids. Your teacher decides what is on the final, so check the study guide."}, {"t": "AP Physics 1 exam review", "units": [0, 1, 2, 3, 4, 5, 6, 7], "note": "Covers every unit that has a Raider Labs tool, in class order. For official practice questions, use AP Classroom."}], name: 'AP Physics 1',
    blurb: 'Tools in the order AP Physics 1 covers them, matching the AP units.',
    units: [
      { n: 'Unit 1', t: 'Kinematics', ids: ['motion1d', 'freefall', 'vectors2d', 'projectile', 'linearize'], links: [{ href: 'story/cannon.html', title: 'Can you sink the shot?', label: 'PhysLab story', text: 'A tennis-ball launcher at an angle: components, 45°, two angles that work, and real air.', kind: 'Story' }] },
      { n: 'Unit 2', t: 'Force and translational dynamics', ids: ['forces', 'friction', 'incline', 'elevator', 'atwood', 'twobody', 'circular', 'gravity'] },
      { n: 'Unit 3', t: 'Work, energy and power', ids: ['skatepark', 'power', 'workenergy', 'springs'], links: [{ href: 'story/mousetrap.html', title: 'How does one ball set off 4,000 traps?', label: 'PhysLab story', text: 'Spring energy as an area, where it goes, a mousetrap car, then chain reactions.', kind: 'Story' }, { href: 'story/jello.html', title: 'How much energy does a Jell-O pool take?', label: 'PhysLab story', text: 'Q = mcΔT for 550 gallons a day, time = energy ÷ power, and why you float but can’t swim.', kind: 'Story' }] },
      { n: 'Unit 4', t: 'Linear momentum', ids: ['collisions', 'impulse'] },
      { n: 'Unit 5', t: 'Torque and rotational dynamics', ids: ['torque', 'rotation'] },
      { n: 'Unit 6', t: 'Energy and momentum of rotating systems', ids: ['rotation'] },
      { n: 'Unit 7', t: 'Oscillations', ids: ['pendulum', 'springs'] },
      { n: 'Unit 8', t: 'Fluids', ids: ['buoyancy', 'fluidflow'], links: [{ href: 'story/vacuum.html', title: 'Can air alone fire a ping-pong ball?', label: 'PhysLab story', text: 'Pressure = force ÷ area, from one LEGO brick to a vacuum cannon, and why Denver’s air pushes less.', kind: 'Story' }, { href: 'story/jello.html', title: 'How much energy does a Jell-O pool take?', label: 'PhysLab story', text: 'Q = mcΔT for 550 gallons a day, time = energy ÷ power, and why you float but can’t swim.', kind: 'Story' }] }
    ],
    further: ['rocket', 'chaos', 'relativity', 'photoelectric', 'doubleslit'] },
  { id: 'apc',finals:[{"t": "AP Physics C fall final review", "units": [0, 1, 2], "note": "Covers kinematics, Newton’s laws, work, energy and momentum. Add rotation if your class has reached it. Your teacher decides what is on the final, so check the study guide. For AP-style drill, try <a href=\"https://wpwillson.github.io/Physics-Study-Game/?course=cm\" target=\"_blank\" rel=\"noopener\">Mr. Willson’s AP Physics Study Showdown</a>."}, {"t": "AP Physics C spring final review", "units": [3, 4, 5, 6, 7], "note": "Covers rotation and oscillations, then electricity and magnetism. Your teacher decides what is on the final, so check the study guide."}, {"t": "AP Physics C: Mechanics exam review", "units": [0, 1, 2, 3], "note": "Covers every unit that has a Raider Labs tool, in class order. For official practice questions, use AP Classroom."}, {"t": "AP Physics C: Electricity and Magnetism exam review", "units": [4, 5, 6, 7], "note": "Covers every unit that has a Raider Labs tool, in class order. For official practice questions, use AP Classroom."}], name: 'AP Physics C',
    blurb: 'Tools in the order AP Physics C covers them: Mechanics in the fall, Electricity and Magnetism in the spring.',
    units: [
      { n: 'Fall', t: 'Kinematics', ids: ['motion1d', 'projectile', 'linearize'] },
      { n: 'Fall', t: 'Newton’s laws', ids: ['forces', 'atwood', 'circular', 'gravity'] },
      { n: 'Fall', t: 'Work, energy and momentum', ids: ['workenergy', 'skatepark', 'collisions', 'impulse'] },
      { n: 'Fall', t: 'Rotation and oscillations', ids: ['rotation', 'torque', 'pendulum', 'springs'] },
      { n: 'Spring', t: 'Electrostatics', ids: ['coulomb', 'efield'] },
      { n: 'Spring', t: 'Electric potential and capacitance', ids: ['efield', 'capacitor'] },
      { n: 'Spring', t: 'Circuits', ids: ['circuit', 'capacitor'] },
      { n: 'Spring', t: 'Magnetism and induction', ids: ['magnetism', 'induction'] }
    ],
    further: ['chaos', 'rocket', 'relativity', 'photoelectric', 'doubleslit'] },
  { id: 'eng', name: 'Engineering Principles & Design',
    blurb: 'Tools for each spring build in Engineering Principles & Design: the physics behind the truss, the earthquake tower, the mousetrap car and the egg drop.',
    units: [
      { n: 'Unit 1', t: 'Forces and the design process', ids: ['forces', 'torque'] },
      { n: 'Unit 2', t: 'Structures: the roof truss', ids: ['forces', 'twobody', 'incline'], links: [{ href: 'https://rjedtech.github.io/Raider-MathLab/truss', title: 'Truss forces', label: 'Raider MathLab', text: 'Find the force in each member of a roof truss.', kind: 'MathLab' }, { href: 'https://rjedtech.github.io/Raider-MathLab/ramp', title: 'Ramp slope', label: 'Raider MathLab', text: 'Rise, run and the angle of a ramp.', kind: 'MathLab' }] },
      { n: 'Unit 3', t: 'Earthquake tower and vibrations', ids: ['quaketower', 'springs', 'pendulum'] },
      { n: 'Unit 4', t: 'Mousetrap car: energy, gears and friction', ids: ['gears', 'skatepark', 'power', 'friction', 'rotation', 'torque'], links: [{ href: 'story/mousetrap.html', title: 'How does one ball set off 4,000 traps?', label: 'PhysLab story', text: 'One mousetrap’s energy, a car that doesn’t spin its wheels, then chain reactions.', kind: 'Story' }] },
      { n: 'Unit 5', t: 'Aerospace, fluids and the egg drop', ids: ['projectile', 'fluidflow', 'rocket', 'impulse'], links: [{ href: 'story/eggdrop.html', title: 'Can an egg survive a fall from space?', label: 'PhysLab story', text: 'An egg from 30.5 km up: drag, end speed, impulse, then design your own egg drop.', kind: 'Story' }, { href: 'story/vacuum.html', title: 'Can air alone fire a ping-pong ball?', label: 'PhysLab story', text: 'Pressure = force ÷ area, from one LEGO brick to a vacuum cannon, and why Denver’s air pushes less.', kind: 'Story' }] },
      { n: 'Unit 6', t: 'Final design project', ids: ['quaketower', 'gears', 'impulse'] }
    ],
    further: ['collisions', 'buoyancy'] },
  { id: 'robo', name: 'Robotics 1',
    blurb: 'Tools for each Robotics 1 challenge: timing a program, motors and gears, sensors and collisions.',
    units: [
      { n: 'Unit 1', t: 'Obstacle course: program by time', ids: ['botdrive', 'motion1d', 'circular'], links: [{ href: 'story/domino.html', title: 'How fast can a robot set up 100,000 dominoes?', label: 'PhysLab story', text: 'Rates, 300 at once, finding the bottleneck, and why precision matters.', kind: 'Story' }] },
      { n: 'Unit 2', t: 'Delivery bot: motors and circuits', ids: ['botdrive', 'circuit', 'magnetism'], links: [{ href: 'story/domino.html', title: 'How fast can a robot set up 100,000 dominoes?', label: 'PhysLab story', text: 'Rates, 300 at once, finding the bottleneck, and why precision matters.', kind: 'Story' }] },
      { n: 'Unit 3', t: 'Racing bot: gears and torque', ids: ['gears', 'rotation', 'torque', 'power', 'friction'] },
      { n: 'Unit 4', t: 'Soccer bot: collisions and kicks', ids: ['collisions', 'impulse', 'projectile'], links: [{ href: 'story/cannon.html', title: 'Can you sink the shot?', label: 'PhysLab story', text: 'A tennis-ball launcher at an angle: components, 45°, two angles that work, and real air.', kind: 'Story' }] },
      { n: 'Unit 5', t: 'Lifting bot: ramps and power', ids: ['power', 'incline', 'gears'] }
    ],
    further: ['sound', 'induction'] }
];

/* Faith and Physics stories (faith.html), placed in the Physics and Honors Physics units they go with. */
(function(){
  const F=(id,t,x)=>({href:'faith.html#'+id,title:t,label:'Faith and Physics',text:x,kind:'Faith and Physics'});
  const RIC=F('riccioli-g','Two Jesuits measure g','Riccioli and Grimaldi’s 1640s tower drops. Find their g.'),
    ICE=F('stopping-distance','Friction, ice and your car','Braking on ice and the force a seat belt spreads out.'),
    MOON=F('moon-names','A Jesuit map of the Moon','Riccioli’s Moon names, then repeat Newton’s Moon test.'),
    LEM=F('lemaitre-vatt','Lemaître and the Pope’s telescope','The expanding universe and the Vatican telescope in Arizona.'),
    SUN=F('fratello-sole','Brother Sun','The Vatican’s solar farm: power and energy.'),
    LIGHT=F('grimaldi-secchi','Grimaldi and Secchi','Diffraction, star colors and E = hf.'),
    NOB26=F('nobel-2026-icecube','2026 Nobel: IceCube','A telescope made of Antarctic ice.'),
    NOB25=F('nobel-2025-quantum','2025 Nobel: quantum circuits','Energy comes in packets: E = hf.');
  const ADD={phys:{0:[RIC],2:[ICE],3:[MOON,LEM],4:[SUN],7:[LIGHT,NOB26]},honors:{0:[RIC],2:[ICE],3:[MOON,LEM],4:[SUN],7:[LIGHT,NOB26],8:[NOB25]}};
  BioLab.COURSES.forEach(c=>{const a=ADD[c.id];if(!a)return;Object.keys(a).forEach(i=>{const u=c.units[+i];if(u)u.links=(u.links||[]).concat(a[i]);});});
  const phys=BioLab.COURSES.find(c=>c.id==='phys');if(phys)phys.furtherLinks=(phys.furtherLinks||[]).concat([NOB25]);
})();

BioLab.TOPIC_ORDER = {
  0: ['linearize'],
  1: ['motion1d', 'freefall', 'vectors2d', 'projectile', 'botdrive'],
  2: ['forces', 'friction', 'incline', 'elevator', 'atwood', 'twobody', 'circular', 'gravity'],
  3: ['skatepark', 'power', 'workenergy'],
  4: ['collisions', 'impulse'],
  5: ['torque', 'rotation', 'gears'],
  6: ['pendulum', 'springs', 'quaketower'],
  7: ['buoyancy', 'fluidflow'],
  8: ['waves', 'sound', 'shotspotter'],
  9: ['color', 'refraction', 'lenses', 'oximeter'],
  10: ['coulomb', 'efield', 'capacitor'],
  11: ['circuit'],
  12: ['magnetism', 'induction'],
  13: ['rocket', 'chaos', 'relativity', 'photoelectric', 'doubleslit']
};
