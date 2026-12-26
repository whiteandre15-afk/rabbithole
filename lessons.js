// Every lesson in the app. To add one, copy a block and change it.
// id: unique, never reuse. t: topic key. s: slides (first one is the hook).
// A slide is a string, or {c: equation or code, x: text}.
// q: [question, [right answer, wrong, wrong], why]. The app shuffles the answers.
const TOPICS = {
  physics:     { name: 'Physics',     color: '#7EA0FF' },
  quantum:     { name: 'Quantum',     color: '#C39BFF' },
  optics:      { name: 'Optics',      color: '#5FE3E8' },
  electronics: { name: 'Electronics', color: '#7CE38B' },
  chips:       { name: 'Chips',       color: '#FFC857' },
  robotics:    { name: 'Robotics',    color: '#FF9466' },
  machining:   { name: 'Machining',   color: '#B8C4D6' },
  propulsion:  { name: 'Propulsion',  color: '#FF7B7B' },
};

const LESSONS = [
  // ---------- Physics
  { id: 'ph1', t: 'physics', s: [
    'Physics can be rewritten without forces.',
    { c: 'S = ∫ (T − V) dt', x: 'Take kinetic energy minus potential energy and add it up along a path. That total is the action.' },
    'Of all the paths between two points, nature takes one where the action is stationary: nudge the path slightly and S doesn’t change to first order.',
    'Out of that comes F = ma. The same recipe, with a different T − V, gives electromagnetism, general relativity and quantum field theory.',
  ], q: ['What is stationary along the true path?', ['The action', 'The total energy', 'The speed'], 'It’s often a minimum, but the real condition is stationary.'] },
  { id: 'ph2', t: 'physics', s: [
    'Energy is conserved because the laws don’t change over time.',
    'In 1918 Emmy Noether proved that every continuous symmetry of the action comes with a conserved quantity.',
    { c: 'time shift      →  energy\nspace shift     →  momentum\nrotation        →  angular momentum', x: 'Run the experiment later, over there, or turned around. If the physics is the same, something is conserved.' },
    'It works backwards as a warning. An expanding universe isn’t the same at every time, so light traveling across it loses energy and nothing has to receive it.',
  ], q: ['Which symmetry gives conservation of momentum?', ['Shifting in space', 'Shifting in time', 'Rotating'], 'Same laws here and there means momentum is conserved.'] },
  { id: 'ph3', t: 'physics', s: [
    'Entropy is counting.',
    { c: 'S = k ln W', x: 'W is the number of microscopic arrangements that look the same from the outside.' },
    'Flip 100 coins. All heads can happen 1 way. Fifty-fifty can happen about 10²⁹ ways. Shake the box and you know where it ends up.',
    'A gas has around 10²³ particles, not 100. The second law is this same bet at odds so extreme that you never see it lose.',
  ], q: ['Why does entropy tend to rise?', ['Far more arrangements look disordered', 'A force pushes toward disorder', 'Energy is used up'], 'No force needed, only overwhelming odds.'] },
  { id: 'ph4', t: 'physics', s: [
    'The speed of light was hiding in a circuit lab.',
    'Maxwell’s equations contain two measured constants. ε₀ sets the strength of electric fields, μ₀ of magnetic ones.',
    { c: 'c = 1 / √(μ₀ ε₀)\n  = 1 / √(1.257e−6 × 8.854e−12)\n  ≈ 2.998e8 m/s', x: 'Combine the equations and you get a wave. This is its speed.' },
    'Maxwell saw the number match light and concluded light is an electromagnetic wave. The equations never say relative to what, and Einstein took that seriously.',
  ], q: ['What did Maxwell’s wave speed depend on?', ['Two constants, μ₀ and ε₀', 'The speed of the source', 'The color of the light'], 'No reference frame appears, which is the seed of special relativity.'] },

  // ---------- Quantum
  { id: 'qu1', t: 'quantum', s: [
    'Uncertainty isn’t about clumsy measurement.',
    { c: 'Δx · Δp ≥ ħ / 2', x: 'Spread in position times spread in momentum has a floor.' },
    'Momentum is set by wavelength. A wave with one exact wavelength goes on forever, so it has no location. To squeeze it into one spot you must mix many wavelengths.',
    'That’s a fact about waves. A short click has no single pitch for the same reason. A perfect instrument wouldn’t get around it.',
  ], q: ['Where does the uncertainty principle come from?', ['The math of waves', 'Imperfect instruments', 'Photons bumping electrons'], 'Position and momentum are Fourier transforms of each other.'] },
  { id: 'qu2', t: 'quantum', s: [
    'You can image atoms with a current that shouldn’t exist.',
    { c: 'T ≈ e^(−2κd)', x: 'An electron’s wave doesn’t stop at a barrier. It decays through it, so there’s some chance of appearing on the far side.' },
    'A scanning tunneling microscope holds a sharp tip under a nanometer from a surface. Electrons tunnel across the gap.',
    'Because the falloff is exponential, moving one ångström changes the current about tenfold. That sensitivity is what resolves single atoms.',
  ], q: ['Why is an STM so sensitive to height?', ['Tunneling falls off exponentially', 'The tip touches the atoms', 'It uses very short wavelength light'], 'A tiny change in gap is a huge change in current.'] },
  { id: 'qu3', t: 'quantum', s: [
    'One number rules out hidden instructions.',
    'Maybe entangled particles agree because they left with a shared plan. John Bell found a way to test that.',
    { c: 'shared plan:   |S| ≤ 2\nquantum:       |S| ≤ 2√2 ≈ 2.83', x: 'S combines how often two distant detectors agree at different angle settings.' },
    'Experiments land above 2. So no local plan explains it. You still can’t send a message with it, because each side alone sees pure noise. The work won the 2022 Nobel Prize.',
  ], q: ['What does measuring S above 2 rule out?', ['Local hidden instructions', 'Quantum mechanics', 'The speed of light limit'], 'No signal travels, but the correlations are too strong for a pre-agreed plan.'] },
  { id: 'qu4', t: 'quantum', s: [
    'Why quantum computers live at 15 millikelvin.',
    'A transmon qubit is a tiny superconducting circuit: a capacitor and a Josephson junction. Its two lowest energy levels are 0 and 1.',
    { c: 'E = hf,  f ≈ 5 GHz\nE / k ≈ 0.24 K', x: 'That’s the gap between 0 and 1, written as a temperature.' },
    'If the surroundings are anywhere near 0.24 K, heat flips the qubit at random. So it sits in a dilution refrigerator at about 0.015 K, colder than deep space.',
  ], q: ['Why must a 5 GHz qubit be so cold?', ['Heat would flip it at random', 'To make it compute faster', 'To shrink the wires'], 'kT has to be far below hf.'] },

  // ---------- Optics
  { id: 'op1', t: 'optics', s: [
    'Add a layer of glass and less light bounces off.',
    'Bare glass reflects about 4% per surface. A camera lens with a dozen surfaces would be a foggy mess.',
    { c: 't = λ / 4n\n  = 550 nm / (4 × 1.38)\n  ≈ 100 nm', x: 'Coat it with magnesium fluoride this thick. Light reflected from the bottom travels half a wavelength further than light from the top.' },
    'The two reflections arrive out of step and cancel. The energy isn’t lost: it goes through. It’s tuned for green, so what’s left over looks purple.',
  ], q: ['Why a quarter wavelength thick?', ['The round trip adds half a wave', 'It absorbs a quarter of the light', 'Thicker coatings crack'], 'Down and back is two quarters, which flips the wave.'] },
  { id: 'op2', t: 'optics', s: [
    'No amount of zoom beats this limit.',
    { c: 'd = 0.61 λ / NA', x: 'The smallest gap a perfect lens can resolve. NA measures how wide a cone of light it collects.' },
    'Green light with the best oil lens, NA 1.4, gives about 240 nm. Past that you get a bigger blur and no new detail.',
    'You have two honest moves: shorter wavelength or a wider cone. Chipmakers do both. Super-resolution microscopes cheat by switching single molecules on one at a time.',
  ], q: ['How do you resolve finer detail?', ['Shorter wavelength or higher NA', 'More magnification', 'A brighter lamp'], 'Diffraction sets the limit, not lens quality.'] },
  { id: 'op3', t: 'optics', s: [
    'A laser needs more atoms up than down.',
    'A photon passing an excited atom can trigger it to release a twin: same frequency, phase and direction.',
    'But the same photon can also be absorbed by an unexcited atom. At any normal temperature the unexcited ones outnumber the rest, so light dies out.',
    'Pump energy in until excited atoms are the majority. That’s population inversion. It takes at least three levels, because pumping two evens out at 50/50. Mirrors then send the light back through.',
  ], q: ['Why can’t you make a simple two-level laser by pumping harder?', ['It tops out at half excited', 'The atoms ionize', 'Mirrors don’t work on it'], 'Pumping also triggers emission, so it stalls at 50/50.'] },
  { id: 'op4', t: 'optics', s: [
    'LIGO measures a thousandth of a proton.',
    'Split a laser down two 4 km arms, bounce it back and recombine it. If the arms match, the waves cancel at the detector.',
    { c: 'ΔL ≈ 10⁻¹⁸ m\nproton ≈ 1.7 × 10⁻¹⁵ m', x: 'A passing gravitational wave stretches one arm and squeezes the other by about this much.' },
    'It works because each beam averages over a huge number of photons and surface atoms, and because the light bounces about 300 times, making each arm act over 1,000 km long.',
  ], q: ['What does a gravitational wave do to LIGO’s arms?', ['Stretches one and squeezes the other', 'Heats the mirrors', 'Slows the laser in both'], 'The mismatch lets a little light reach the detector.'] },

  // ---------- Electronics
  { id: 'el1', t: 'electronics', s: [
    'Your MOSFET is hot because of the in-between.',
    'Fully on, it’s a tiny resistor. Fully off, no current flows. Neither wastes much. Switching passes through both high voltage and high current at once.',
    { c: 'P ≈ ½ · V · I · (t_rise + t_fall) · f\n48 V, 10 A, 40 ns, 100 kHz → 0.96 W\n                    1 MHz → 9.6 W', x: 'Ten times the frequency, ten times the loss.' },
    'So drive the gate hard. It behaves like a capacitor, and a weak driver charges it slowly. But too fast and you get ringing and radio noise. Gate resistors set the trade.',
  ], q: ['How do you cut switching loss at a fixed frequency?', ['Switch the gate faster', 'Use a bigger gate resistor', 'Lower the load’s resistance'], 'Less time in between means less energy burned per cycle.'] },
  { id: 'el2', t: 'electronics', s: [
    'That little capacitor is there because wires are slow.',
    { c: 'V = L · di/dt\n  = 1 nH × 1 A / 1 ns\n  = 1 V', x: 'A chip suddenly wants 1 amp. One millimeter or so of wiring has about 1 nH, and that alone drops a volt.' },
    'A 100 nF capacitor right at the pin supplies the burst locally while the regulator catches up.',
    'Distance matters more than value. A bigger capacitor farther away has more inductance in its path, and at high frequency inductance is all that counts.',
  ], q: ['Why put decoupling capacitors right at the pin?', ['To keep inductance low', 'To save board space', 'To keep them cool'], 'Every millimeter of loop adds inductance.'] },
  { id: 'el3', t: 'electronics', s: [
    'Past a certain speed, a trace stops being a wire.',
    'Signals on a circuit board move about 15 cm per nanosecond. With a 1 ns edge, a trace longer than about 2.5 cm sees the edge as a wave traveling along it.',
    { c: 'Z₀ = √(L / C)\nreflection = (Z_L − Z₀) / (Z_L + Z₀)', x: 'The wave sees an impedance, often designed to be 50 Ω. If the end doesn’t match, part of it bounces back.' },
    'What counts is edge speed, not clock speed. A 1 MHz signal with 1 ns edges still rings. A series resistor at the source is the usual fix.',
  ], q: ['What decides if a trace needs impedance control?', ['Edge time versus trace length', 'Clock frequency alone', 'Trace current'], 'Fast edges contain high frequencies, whatever the clock is.'] },
  { id: 'el4', t: 'electronics', s: [
    'Drop 12 volts to 3.3 without burning the difference.',
    'A linear regulator turns the extra 8.7 V into heat. A buck converter chops the input on and off and lets an inductor smooth it.',
    { c: 'V_out = D · V_in\nD = 3.3 / 12 = 27.5%\nΔI = (V_in − V_out) · D / (L · f)', x: 'D is the fraction of time the switch is on. ΔI is how much the inductor current ripples.' },
    'With 4.7 µH at 500 kHz the ripple is about 1 A. Double the frequency and you can halve the inductor, but switching loss doubles. That’s the whole design fight.',
  ], q: ['What happens if you raise the switching frequency?', ['Smaller inductor, more switching loss', 'Bigger inductor, less loss', 'Output voltage rises'], 'Size against heat.'] },

  // ---------- Chips
  { id: 'ch1', t: 'chips', s: [
    'The light that prints chips comes from exploding tin.',
    'An EUV source fires at 50,000 molten tin droplets a second. One laser pulse flattens each droplet, a second turns it to plasma, and the plasma glows at 13.5 nm.',
    'Air absorbs that light. So does glass. The whole path is in vacuum and uses mirrors with dozens of alternating molybdenum and silicon layers.',
    { c: '0.7¹⁰ ≈ 0.028', x: 'Each mirror reflects about 70%. After ten bounces, under 3% is left. That’s why the source has to be so violent.' },
  ], q: ['Why does EUV lithography use mirrors?', ['Lenses absorb 13.5 nm light', 'Mirrors are cheaper', 'Mirrors magnify more'], 'Nearly everything absorbs EUV, including air.'] },
  { id: 'ch2', t: 'chips', s: [
    'Clock speeds stalled around 2005. Here’s why.',
    'For decades, shrinking a transistor let you lower its voltage too. Power per area stayed flat while everything got faster.',
    { c: '(kT / q) · ln 10 ≈ 60 mV per decade', x: 'At room temperature, cutting a transistor’s off-current tenfold takes at least 60 mV of gate voltage. No design of an ordinary transistor beats it.' },
    'So the threshold voltage couldn’t keep falling without huge leakage. Voltage stuck near 1 V, heat took over, and the industry went to more cores instead of faster ones.',
  ], q: ['Why couldn’t voltage keep shrinking?', ['Transistors would leak when off', 'Wires would melt', 'Lithography couldn’t print it'], 'The 60 mV per decade limit comes from temperature.'] },
  { id: 'ch3', t: 'chips', s: [
    'Big chips fail for a simple reason: area.',
    { c: 'yield ≈ e^(−A · D)', x: 'A is chip area, D is defects per area. One bad speck kills a die.' },
    { c: 'D = 0.1 per cm²\n1 cm² die  →  90% good\n8 cm² die  →  45% good', x: 'Same factory, same defects.' },
    'So split the big chip into small ones, test each, and join only the good ones on a shared base. Those are chiplets, and that’s much of why AMD and others moved to them.',
  ], q: ['Why do chiplets improve yield?', ['Small dies dodge more defects', 'They run cooler', 'They need no testing'], 'A defect costs you a small piece instead of the whole chip.'] },
  { id: 'ch4', t: 'chips', s: [
    'Transistors stood up, then got wrapped.',
    'A gate controls a channel by its electric field. Make the channel short enough and the drain starts controlling it too, so it won’t turn off.',
    'The FinFET stood the channel up as a fin so the gate could cover three sides. Intel shipped it in 2011.',
    'The newest designs stack thin silicon sheets with gate on all four sides. More grip means a shorter channel that still shuts off. “3 nm” is a brand name: nothing on the chip is 3 nm long.',
  ], q: ['Why wrap the gate around the channel?', ['Better control when it’s off', 'It’s easier to print', 'It removes heat'], 'More gate coverage beats the drain’s influence.'] },

  // ---------- Robotics
  { id: 'ro1', t: 'robotics', s: [
    'Your gearbox makes the motor 100 times heavier.',
    { c: 'J_felt = N² · J_motor', x: 'Through a gear ratio of N, the output feels the rotor’s inertia multiplied by N squared.' },
    'A 10:1 gearbox gives 10 times the torque and 100 times the inertia. At 100:1 it’s 10,000 times. Push on that arm and it feels like a wall.',
    'So modern robot dogs use big flat motors with low ratios, around 6:1 to 10:1. The leg gives when it hits the ground, and motor current tells you the force.',
  ], q: ['Double the gear ratio. What happens to reflected inertia?', ['4 times as much', 'Twice as much', 'Half as much'], 'It goes with the square of the ratio.'] },
  { id: 'ro2', t: 'robotics', s: [
    'Smooth motors come from a change of viewpoint.',
    'A brushless motor makes the most torque per amp when the stator’s field sits 90° ahead of the rotor’s. But the rotor is spinning, so the target never holds still.',
    { c: 'three phase currents\n  → Clarke → two axes, fixed\n  → Park   → two axes, spinning with rotor', x: 'In the rotor’s own frame, those sine waves become two steady numbers.' },
    'i_q makes torque, i_d only makes field. Hold i_d at zero, control i_q with a plain PI loop, transform back. That’s field-oriented control.',
  ], q: ['Why transform into the rotor’s frame?', ['AC currents become steady values', 'It needs fewer wires', 'It removes the magnets'], 'Constant targets are easy for a simple controller.'] },
  { id: 'ro3', t: 'robotics', s: [
    'Three terms: now, the past, the near future.',
    { c: 'u = Kp·e + Ki·∫e dt + Kd·de/dt', x: 'e is the error between where you are and where you want to be.' },
    'P pushes in proportion to error. Alone against gravity, it droops, since zero error means zero push. I adds up what’s left until the droop is gone. D sees the error closing and brakes.',
    'Two classic traps. If the motor is maxed out, I keeps growing and overshoots, so clamp it. And D amplifies sensor noise, so filter it.',
  ], q: ['An arm settles slightly below its target. Which term fixes it?', ['Integral', 'Derivative', 'More proportional'], 'More P shrinks the droop. Only I removes it.'] },
  { id: 'ro4', t: 'robotics', s: [
    'Two bad sensors can beat one good one.',
    'A gyro is smooth but drifts. An accelerometer doesn’t drift but shakes with every bump. A Kalman filter weighs them by how much it trusts each.',
    { c: 'K = P / (P + R)\nx = x + K · (measured − x)\nP = (1 − K) · P', x: 'P is how unsure the prediction is, R is how noisy the sensor is.' },
    'Noisy sensor: K goes to 0 and it leans on the prediction. Shaky prediction: K goes to 1 and it trusts the sensor. Apollo flew to the Moon on this.',
  ], q: ['The sensor gets much noisier. What happens to K?', ['It drops', 'It rises', 'It stays the same'], 'Larger R means less weight on the measurement.'] },

  // ---------- Machining
  { id: 'ma1', t: 'machining', s: [
    'Going slower can kill your end mill.',
    { c: 'feed = rpm × flutes × chip load\n     = 10,000 × 3 × 0.05 mm\n     = 1,500 mm/min', x: 'Chip load is how much each tooth bites off per pass.' },
    'An edge isn’t perfectly sharp. It has a radius of several microns. If the bite is thinner than that, it rubs instead of cutting.',
    'Rubbing makes heat, and in stainless it hardens the surface for the next tooth. A healthy chip carries heat away with it. If you slow the feed, slow the spindle too.',
  ], q: ['Why is too small a chip load bad?', ['The tool rubs and heats up', 'Chips clog the spindle', 'The part cools too fast'], 'The edge needs enough bite to actually shear metal.'] },
  { id: 'ma2', t: 'machining', s: [
    'Six contact points. Perfect position, every time.',
    'A rigid object can move in six ways: three slides and three rotations. Block each exactly once and it has one place to sit.',
    'Three balls resting in three V-grooves gives six contacts. Lift it off, put it back, and it returns to within a micron.',
    'Add a seventh contact and the parts fight: something bends, and where it lands depends on how you tightened it. That’s why four-legged tables wobble and three-legged ones don’t.',
  ], q: ['How many contacts exactly constrain a rigid body?', ['6', '4', '8'], 'One per degree of freedom.'] },
  { id: 'ma3', t: 'machining', s: [
    'Your micrometer is also a thermometer.',
    { c: 'ΔL = α · L · ΔT\nsteel:     100 mm, 5 °C → 5.9 µm\naluminum:  100 mm, 5 °C → 11.6 µm', x: 'A part warm from cutting is bigger than the part you’ll ship.' },
    'Length is defined at 20 °C by international standard. A drawing’s dimensions mean “at 20 °C.”',
    'So precision shops control the air, soak parts for hours before measuring, and warm up the spindle before the first cut. Holding a gauge block in your hand is enough to ruin a reading.',
  ], q: ['At what temperature are dimensions defined?', ['20 °C', '0 °C', '25 °C'], 'It’s ISO 1, the first ISO standard.'] },
  { id: 'ma4', t: 'machining', s: [
    'Tolerances add up. How they add is the question.',
    'Stack five parts, each ±0.1 mm. In the worst case, every one is off the same way.',
    { c: 'worst case:  5 × 0.1 = ±0.50 mm\nstatistical: √5 × 0.1 = ±0.22 mm', x: 'If errors are independent and centered, they partly cancel, and you add them as squares.' },
    'Use worst case when failure is dangerous or you make ten. Use statistical when you make thousands. Better still, dimension from one datum so the stack is shorter.',
  ], q: ['When is worst-case stacking the right call?', ['Safety-critical or tiny batches', 'High-volume parts', 'Never'], 'Statistics need many independent parts to work.'] },

  // ---------- Propulsion
  { id: 'pr1', t: 'propulsion', s: [
    'Why rockets are almost all fuel.',
    { c: 'Δv = Isp · g₀ · ln(m_full / m_empty)', x: 'Change in speed depends on exhaust speed and the log of the mass ratio.' },
    { c: 'Isp 350 s, 10:1 ratio → 7,900 m/s\nreaching orbit needs ≈ 9,400 m/s', x: 'At 90% propellant, one stage still falls short. You’d need over 15:1.' },
    'The log is brutal: fuel to carry fuel. Staging beats it by dropping dead weight and starting a fresh ratio partway up.',
  ], q: ['Why does staging help?', ['It sheds empty mass mid-flight', 'It raises exhaust speed', 'It cuts gravity'], 'Each stage gets its own mass ratio.'] },
  { id: 'pr2', t: 'propulsion', s: [
    'Squeeze gas to speed it up. Until you don’t.',
    'Below the speed of sound, a narrowing pipe accelerates gas. Above it, the rule flips and the pipe has to widen.',
    { c: 'dA/A = (M² − 1) · dv/v', x: 'M is Mach number. At M = 1 the sign changes, so the throat is where flow goes sonic.' },
    'That’s why rocket nozzles pinch and then flare. The bell should end when the gas matches outside pressure. Air thins as you climb, so vacuum engines get enormous bells.',
  ], q: ['How do you speed up supersonic gas?', ['Widen the channel', 'Narrow the channel', 'Cool it'], 'Its density drops faster than its speed rises, so it needs more area.'] },
  { id: 'pr3', t: 'propulsion', s: [
    'The flame is hotter than the engine’s melting point.',
    { c: 'chamber gas   ≈ 3,500 K\ncopper melts at 1,358 K', x: 'Many big engines line the chamber with copper alloy anyway.' },
    'Copper conducts heat so well that it passes through before the wall can melt. On the other side, cold fuel rushes through channels thinner than a pencil.',
    'The fuel arrives at the injector warmed up, so the heat isn’t wasted. This is regenerative cooling. Many engines also spray extra fuel along the wall as a cooler film.',
  ], q: ['What cools a regeneratively cooled chamber?', ['The engine’s own propellant', 'Outside air', 'A separate water tank'], 'The heat goes back into the engine with the fuel.'] },
  { id: 'pr4', t: 'propulsion', s: [
    'The same burn is worth more when you’re moving fast.',
    { c: 'ΔE = v·Δv + ½Δv²', x: 'Energy gained per kilogram from a burn of Δv, starting at speed v.' },
    { c: 'Δv = 1 km/s\nat  3 km/s →  3.5 MJ/kg\nat 10 km/s → 10.5 MJ/kg', x: 'Same fuel, three times the energy.' },
    'It isn’t free energy: fast propellant already carries kinetic energy, and you leave it behind slower. So spacecraft burn at the lowest point of an orbit, where they’re fastest. That’s the Oberth effect.',
  ], q: ['Where should you burn to escape a planet?', ['At the lowest point of the orbit', 'At the highest point', 'It makes no difference'], 'That’s where you’re moving fastest.'] },
];

// Starting points for the Wikipedia posts. After these, the feed follows what you like.
const SEEDS = {
  physics: ['Double pendulum','Superconductivity','Bose–Einstein condensate','Cherenkov radiation','Turbulence','Superfluid helium-4','Tokamak','Neutron star','Magnetohydrodynamics','Cosmic microwave background','Soliton','Triple point','Super-Kamiokande','Kerr metric','Quark–gluon plasma'],
  quantum: ['Scanning tunneling microscope','Quantum dot','Josephson effect','SQUID','Ion trap','Quantum Hall effect','Stern–Gerlach experiment','Hong–Ou–Mandel effect','Nitrogen-vacancy center','Dilution refrigerator','Casimir effect','Atomic clock','Superconducting quantum computing','Double-slit experiment'],
  optics: ['Holography','Adaptive optics','Optical tweezers','Diffraction grating','Fabry–Pérot interferometer','Photonic crystal','Fresnel lens','Laser cooling','Schlieren photography','Electron microscope','Chirped pulse amplification','Metamaterial','Optical fiber','Extremely Large Telescope'],
  electronics: ['Vacuum tube','Tesla coil','Phased array','Oscilloscope','Printed circuit board','Klystron','Magnetron','Operational amplifier','Cavity magnetron','Marx generator','Software-defined radio','Supercapacitor','Ball grid array','Crystal oscillator','Nixie tube'],
  chips: ['Extreme ultraviolet lithography','Photolithography','Wafer (electronics)','FinFET','Czochralski method','Integrated circuit','Intel 4004','Field-programmable gate array','Chemical vapor deposition','Focused ion beam','Wire bonding','Microelectromechanical systems','Cleanroom','Point-contact transistor'],
  robotics: ['Strain wave gearing','Stewart platform','Boston Dynamics','Brushless DC electric motor','Delta robot','Industrial robot','Reaction wheel','Rotary encoder','Ball screw','Shape-memory alloy','Perseverance (rover)','Canadarm2','Exoskeleton (human)','Lidar'],
  machining: ['Electrical discharge machining','Gauge block','Coordinate-measuring machine','Lathe','Selective laser melting','Surface grinder','Single crystal','Turbine blade','Jig borer','Numerical control','Friction stir welding','Electron-beam welding','Damascus steel','Metallic glass'],
  propulsion: ['Rocketdyne F-1','RS-25','Aerospike engine','Ion thruster','NERVA','Scramjet','SpaceX Raptor','Pratt & Whitney J58','Hall-effect thruster','Turbopump','RD-170','Saturn V','Rotating detonation engine','Afterburner','Solar sail'],
};

// Photo behind each lesson, from Wikipedia.
const PHOTOS = {
  ph1: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Reflection_in_a_soap_bubble_edit.jpg/960px-Reflection_in_a_soap_bubble_edit.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  ph2: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Messier_77_spiral_galaxy_by_HST.jpg/960px-Messier_77_spiral_galaxy_by_HST.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  ph3: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Steam_phase_eruption_of_Castle_Geyser.jpg/960px-Steam_phase_eruption_of_Castle_Geyser.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  ph4: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/Port_and_lighthouse_overnight_storm_with_lightning_in_Port-la-Nouvelle.jpg/960px-Port_and_lighthouse_overnight_storm_with_lightning_in_Port-la-Nouvelle.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  qu1: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Porto_Covo_Outubro_2014-3.jpg/960px-Porto_Covo_Outubro_2014-3.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  qu2: 'https://upload.wikimedia.org/wikipedia/commons/e/ec/Atomic_resolution_Au100.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled',
  qu3: 'https://upload.wikimedia.org/wikipedia/commons/7/7e/Laser.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled',
  qu4: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Boomerang_nebula.jpg/960px-Boomerang_nebula.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  op1: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Photographic_lenses_front_view.jpg/960px-Photographic_lenses_front_view.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  op2: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Scientists_are_working_in_the_lab.9.jpg/960px-Scientists_are_working_in_the_lab.9.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  op3: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/88/Guiding_the_Milky_Way_%28potw2222a%29.jpg/960px-Guiding_the_Milky_Way_%28potw2222a%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  op4: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/VirgoDetectorAerialView.jpg/960px-VirgoDetectorAerialView.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  el1: 'https://upload.wikimedia.org/wikipedia/commons/f/f8/Lichtbogen_3000_Volt.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled',
  el2: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Smt_closeup.jpg/960px-Smt_closeup.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  el3: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/SEG_DVD_430_-_Printed_circuit_board-4276.jpg/960px-SEG_DVD_430_-_Printed_circuit_board-4276.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  el4: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Philips_N4422_without_background.png/960px-Philips_N4422_without_background.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  ch1: 'https://upload.wikimedia.org/wikipedia/commons/3/36/Extreme_ultraviolet_lithography_tool.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled',
  ch2: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/AMD_heatsink_and_fan.jpg/960px-AMD_heatsink_and_fan.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  ch3: 'https://upload.wikimedia.org/wikipedia/commons/f/ff/ICC_2008_Poland_Silicon_Wafer_1_edit.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled',
  ch4: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/EPROM_Microchip_SuperMacro.jpg/960px-EPROM_Microchip_SuperMacro.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  ro1: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/BAUMA_2004_ZF_Differentialgetriebe.jpg/960px-BAUMA_2004_ZF_Differentialgetriebe.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  ro2: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/2-coil_10-blade_DC_brushless_motor.jpg/960px-2-coil_10-blade_DC_brushless_motor.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  ro3: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Automation_of_foundry_with_robot.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled',
  ro4: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Apollo_14_Lunar_Module_%28LM%29_on_the_moon.jpg/960px-Apollo_14_Lunar_Module_%28LM%29_on_the_moon.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  ma1: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Sharp_3_Axis_Vertical_Mill_Full_View.jpg/960px-Sharp_3_Axis_Vertical_Mill_Full_View.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  ma2: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Dreher_an_einer_Drehbank.jpg/960px-Dreher_an_einer_Drehbank.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  ma3: 'https://upload.wikimedia.org/wikipedia/commons/5/54/SteelMill_interior.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled',
  ma4: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/CNC_machine.jpg/960px-CNC_machine.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  pr1: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Apollo_11_Launch_-_GPN-2000-000630.jpg/960px-Apollo_11_Launch_-_GPN-2000-000630.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  pr2: 'https://upload.wikimedia.org/wikipedia/commons/4/44/SpaceX_Testing_Merlin_1D_Engine_In_Texas.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled',
  pr3: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b1/Shuttle_Main_Engine_Test_Firing.jpg/960px-Shuttle_Main_Engine_Test_Firing.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  pr4: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Juno_spacecraft_model_1.png/960px-Juno_spacecraft_model_1.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
};
