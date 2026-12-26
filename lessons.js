// Every lesson in the app. To add one, copy a block and change it.
// id: unique, never reuse. t: topic key. s: slides (first one is the hook).
// A slide is a string, or {c: code, x: text}, or {blind: true} for the blind spot test.
// q: [question, [right answer, wrong, wrong], why]. The app shuffles the answers.
const TOPICS = {
  brain:   { name: 'Brain', color: '#FF8FAB' },
  mind:    { name: 'Psychology', color: '#5EE0B5' },
  food:    { name: 'Nutrition', color: '#C8EC5A' },
  code:    { name: 'Swift', color: '#FF7A4D' },
  physics: { name: 'Physics', color: '#7EA0FF' },
  spanish: { name: 'Spanish', color: '#FFD04D' },
  money:   { name: 'Money', color: '#8FD0FF' },
  history: { name: 'History', color: '#FF8A80' },
  nature:  { name: 'Nature', color: '#86DE8A' },
  space:   { name: 'Space', color: '#B79CFF' },
};

const LESSONS = [
  // ---------- Brain
  { id: 'b1', t: 'brain', s: [
    'A memory is a connection that got stronger.',
    'In 1973, Bliss and Lømo sent a quick burst of signals into a rabbit’s hippocampus. The connection it hit stayed stronger for hours.',
    'The gate is the NMDA receptor. It opens only when the sending cell fires and the receiving cell is already active. Both, together.',
    'When it opens, calcium rushes in and the cell adds more receptors. The next identical signal lands harder. This is called long-term potentiation.',
  ], q: ['When does an NMDA receptor open?', ['When both cells are active together', 'Whenever the sending cell fires', 'Only during sleep'], 'It needs both at once, which is how the brain links two things that happen together.'] },
  { id: 'b2', t: 'brain', s: [
    'You can flinch before you know what you saw.',
    'Joseph LeDoux traced fear in rats and found two routes from the senses to the amygdala.',
    'The short route skips the cortex. It’s fast and crude: something long and thin is on the ground.',
    'The long route goes through the cortex. It’s slower and detailed: that’s a hose. By then your body has already jumped.',
  ], q: ['What does the short route to the amygdala skip?', ['The cortex', 'The thalamus', 'The eyes'], 'Skipping the cortex saves time and costs detail.'] },
  { id: 'b3', t: 'brain', s: [
    'Sleeping rats run the maze again.',
    'Certain hippocampus cells fire only when a rat is in one particular spot. Run a maze and they fire in sequence.',
    'In 1994, Wilson and McNaughton recorded those cells during sleep. Cells that had fired together in the maze fired together again.',
    'Later work showed whole routes replayed, many times faster than real life. It’s one of the best explanations for why sleep locks in what you learned.',
  ], q: ['What did the sleeping rats’ hippocampus cells do?', ['Repeated patterns from the maze', 'Went completely silent', 'Fired at random'], 'Replay during sleep is thought to help move new memories into long-term storage.'] },
  { id: 'b4', t: 'brain', s: [
    'There’s a hole in your vision. Find it.',
    { blind: true },
    'The optic nerve has to leave the eye somewhere. That exit has no light-sensing cells, so it sees nothing.',
    'You never notice because the other eye covers it, and your brain fills the gap with whatever surrounds it.',
  ], q: ['What causes the blind spot?', ['The exit point of the optic nerve', 'A scratch on the lens', 'The pupil being too small'], 'No light-sensing cells fit where the nerve passes through.'] },
  { id: 'b5', t: 'brain', s: [
    'He got better at a task he couldn’t remember doing.',
    'In 1953, surgeons removed most of Henry Molaison’s hippocampus to stop his seizures. After that he couldn’t form new memories of events.',
    'Brenda Milner had him trace a star while looking in a mirror. Each day he said he’d never seen it before. Each day he traced it better.',
    'So facts and skills are stored differently. The hippocampus handles what happened. Skills lean on other areas, like the basal ganglia and cerebellum.',
  ], q: ['What could Henry Molaison still learn?', ['New physical skills', 'New names', 'What he did yesterday'], 'Skill learning doesn’t depend on the hippocampus.'] },

  // ---------- Psychology
  { id: 'm1', t: 'mind', s: [
    'Rereading feels like learning. It mostly isn’t.',
    'Roediger and Karpicke had students study a passage. One group reread it. Another kept trying to recall it from memory.',
    'Five minutes later, rereading won. A week later, the recall group remembered 61% and the rereading group 40%.',
    'Pulling something out of memory strengthens it. That’s why this app quizzes you on lessons days later.',
  ], q: ['Which is best for remembering something next week?', ['Trying to recall it', 'Rereading it', 'Highlighting it'], 'The effort of recall is what does the work.'] },
  { id: 'm2', t: 'mind', s: [
    'The gambler and the pigeon have the same problem.',
    'B. F. Skinner gave pigeons food for pecking. When the reward came after an unpredictable number of pecks, they pecked fast and kept going.',
    'It also lasted longest after the food stopped. A dry spell looks the same as bad luck.',
    'Slot machines run on this schedule. So does a feed: most posts are nothing, and the next one might be great.',
  ], q: ['Which reward schedule is hardest to quit?', ['An unpredictable number of tries', 'Every single try', 'Every tenth try exactly'], 'With unpredictable rewards, you can’t tell when they’ve stopped.'] },
  { id: 'm3', t: 'mind', s: [
    'Half of people miss the gorilla.',
    'Simons and Chabris asked people to count basketball passes in a video. Midway, someone in a gorilla suit walked through the players.',
    'About half never saw it. Many insisted it wasn’t there until they watched again.',
    'You see what you’re attending to. The rest can cross your eyes without reaching you, and you won’t know you missed it.',
  ], q: ['Why did people miss the gorilla?', ['Their attention was on counting', 'The video was too blurry', 'It was only there for one frame'], 'This is called inattentional blindness.'] },
  { id: 'm4', t: 'mind', s: [
    'He’s rude. You’re just having a bad day.',
    'When others mess up, we blame who they are. When we do, we blame the situation.',
    'In 1967, Jones and Harris showed people essays praising Castro and said the writers were assigned that side. Readers still assumed the writers partly believed it.',
    'Next time someone cuts you off, ask what situation would make you drive like that.',
  ], q: ['What is the fundamental attribution error?', ['Blaming character over situation', 'Blaming yourself for everything', 'Forgetting who said something'], 'We underrate how much circumstances drive other people’s behavior.'] },
  { id: 'm5', t: 'mind', s: [
    'You’re bad at guessing how long pain will last.',
    'Dan Gilbert’s team asked professors how they’d feel years after being denied tenure. They predicted lasting misery.',
    'Professors who really had been denied were about as happy as the ones who got it.',
    'We picture the loss and forget everything else that will be going on. We also forget how good we are at adjusting.',
  ], q: ['When people predict how they’ll feel after a setback, they usually…', ['Overestimate how long it will hurt', 'Get it about right', 'Underestimate how bad it will be'], 'Gilbert and colleagues call it the durability bias.'] },

  // ---------- Nutrition
  { id: 'f1', t: 'food', s: [
    'Caffeine doesn’t give you energy.',
    'While you’re awake, a molecule called adenosine builds up in your brain and makes you sleepy.',
    'Caffeine fits the same receptor and blocks it. The adenosine is still there, waiting. When the caffeine clears, you feel it.',
    'Half of it is still in you after roughly five hours. 200 mg at 4 pm is about 100 mg at 9 pm.',
  ], q: ['How does caffeine keep you awake?', ['It blocks adenosine receptors', 'It destroys adenosine', 'It adds calories'], 'It hides the tired signal without removing it.'] },
  { id: 'f2', t: 'food', s: [
    'The first five pounds are mostly water.',
    'Your body stores carbs as glycogen, roughly 500 grams of it in muscle and liver.',
    'Each gram is stored with about 3 grams of water. Cut carbs or calories hard and both leave together.',
    'That’s why the scale drops fast in week one, then slows. It’s also why one big pasta night can add pounds that aren’t fat.',
  ], q: ['Why does weight drop so fast in week one of a diet?', ['Glycogen and its water leave', 'Fat burns fastest at first', 'Muscle turns into fat'], 'Judge a diet by the trend after the first couple of weeks.'] },
  { id: 'f3', t: 'food', s: [
    'Squeeze a lemon on your lentils.',
    'Iron from plants is harder to absorb than iron from meat.',
    'Vitamin C keeps it in a form your gut can take in. Eating the two together can raise absorption several times over.',
    'Coffee and tea do the reverse. If your iron is low, keep them an hour or so away from the meal.',
  ], q: ['What helps you absorb iron from plants?', ['Vitamin C', 'Coffee', 'Calcium'], 'Peppers, citrus and tomatoes all work.'] },
  { id: 'f4', t: 'food', s: [
    'Creatine buys you one or two more reps.',
    'Muscles run on ATP, and a hard set burns through it in seconds.',
    'Creatine is stored as phosphocreatine, which rebuilds ATP almost instantly. It covers roughly the first ten seconds of all-out effort.',
    '3 to 5 grams a day fills your muscles in about four weeks. Loading only gets you there sooner.',
  ], q: ['What does phosphocreatine do?', ['Rebuilds ATP quickly', 'Builds muscle protein directly', 'Burns fat'], 'Faster ATP means a bit more work per set, and that adds up.'] },
  { id: 'f5', t: 'food', s: [
    'Same nutrients offered. 500 more calories eaten.',
    'In 2019, Kevin Hall’s team had 20 adults live in a lab: two weeks of ultra-processed food, two weeks of minimally processed.',
    'The meals were matched for calories, sugar, fat, fiber and protein. People could eat as much as they wanted.',
    'On ultra-processed food they ate about 500 more calories a day and gained around two pounds. They also ate faster.',
  ], q: ['On the ultra-processed diet, people…', ['Ate about 500 more calories a day', 'Ate the same amount', 'Ate less but gained weight'], 'Eating speed is one likely reason: fullness signals arrive late.'] },

  // ---------- Swift
  { id: 'c1', t: 'code', s: [
    'An optional is a box that might be empty.',
    { c: 'let ages = ["Sam": 31]\nlet a = ages["Sam"]\n// a is Int?, not Int', x: 'Sam might not be in the dictionary, so Swift hands you a box: Int?' },
    { c: 'if let age = ages["Sam"] {\n  print(age + 1)\n}', x: 'if let opens the box. The code inside runs only when there’s a value.' },
    { c: 'let age = ages["Kim"] ?? 0', x: '?? gives a fallback. Using ! says “trust me, it’s full” and crashes when you’re wrong.' },
  ], q: ['What does ages["Kim"] ?? 0 give if Kim isn’t there?', ['0', 'nil', 'A crash'], '?? supplies the value on its right when the left is nil.'] },
  { id: 'c2', t: 'code', s: [
    'Structs copy. Classes share.',
    { c: 'struct Run { var miles = 3 }\nvar a = Run()\nvar b = a\nb.miles = 10\n// a.miles is still 3', x: 'With a struct, b is its own copy. Changing it leaves a alone.' },
    { c: 'class Plan { var miles = 3 }\nlet a = Plan()\nlet b = a\nb.miles = 10\n// a.miles is now 10', x: 'With a class, a and b point to the same object.' },
    'Interviewers ask this constantly. Short version: structs are value types, classes are reference types. Start with a struct.',
  ], q: ['var b = a, then you change b. When does a change too?', ['When it’s a class', 'When it’s a struct', 'Always'], 'Two class variables can refer to one object.'] },
  { id: 'c3', t: 'code', s: [
    'Let the bad case leave first.',
    { c: 'func greet(_ name: String?) {\n  guard let name else { return }\n  print("Hi \\(name)")\n}', x: 'guard checks a condition. If it fails, you must exit right there.' },
    'After the guard, name is a normal String for the rest of the function. No nesting.',
    'Use if let when you need the value for a few lines. Use guard let when the whole function is pointless without it.',
  ], q: ['What must the else block of a guard do?', ['Leave the current scope', 'Print an error', 'Set a default value'], 'return, throw, break or continue all count.'] },
  { id: 'c4', t: 'code', s: [
    'Array or Set? One question decides.',
    { c: 'let list = [4, 8, 15]\nlist.contains(15)', x: 'An array checks each item in turn. A million items can mean a million checks.' },
    { c: 'let seen: Set = [4, 8, 15]\nseen.contains(15)', x: 'A set jumps almost straight to the answer, at any size.' },
    'Need order or duplicates? Array. Mostly asking “is this in here?” Set. In interviews: O(n) versus O(1) on average.',
  ], q: ['Which is faster for contains() on a million items?', ['Set', 'Array', 'They’re the same'], 'A set uses a hash to find the right spot.'] },
  { id: 'c5', t: 'code', s: [
    'map is a for loop with the boring part removed.',
    { c: 'var out: [Int] = []\nfor n in [1, 2, 3] {\n  out.append(n * 2)\n}', x: 'The long way: make an empty array, loop, append.' },
    { c: 'let out = [1, 2, 3].map { $0 * 2 }\n// [2, 4, 6]', x: '$0 is the current item. map gives back a new array of the same length.' },
    { c: '[1, 2, 3].filter { $0 > 1 }\n// [2, 3]', x: 'filter keeps the items where the test is true.' },
  ], q: ['What is [1, 2, 3].map { $0 + 1 }?', ['[2, 3, 4]', '[1, 2, 3, 1]', '6'], 'map runs the closure on each item and collects the results.'] },

  // ---------- Physics
  { id: 'p1', t: 'physics', s: [
    'Going 60 instead of 30 is four times worse.',
    'Kinetic energy is ½mv². The speed is squared, so double the speed means four times the energy.',
    'Brakes have to turn all of it into heat. At the same braking force, that takes four times the distance.',
    'At 30 mph, a car needs roughly 45 feet to brake. At 60, about 180. That’s before your reaction time.',
  ], q: ['Triple your speed. What happens to kinetic energy?', ['9 times as much', '3 times as much', '6 times as much'], '3 squared is 9.'] },
  { id: 'p2', t: 'physics', s: [
    'Astronauts aren’t weightless because gravity is gone.',
    'At the space station, about 400 km up, gravity is still around 90% as strong as where you’re sitting.',
    'The station is falling the whole time. It’s also moving sideways at 7.7 km per second, so the ground curves away as fast as it falls.',
    'Everything inside falls together, so nothing presses on anything. An orbit is a fall that keeps missing.',
  ], q: ['Why do astronauts float?', ['They and the station fall together', 'There’s no gravity up there', 'The air holds them up'], 'You’d float in a falling elevator too, briefly.'] },
  { id: 'p3', t: 'physics', s: [
    'The metal isn’t colder than the wood.',
    'Leave both in a room overnight and they reach the same temperature. The metal still feels colder.',
    'Your skin doesn’t sense an object’s temperature. It senses its own, which depends on how fast heat is leaving.',
    'Metal carries heat away from your hand quickly. Wood barely does. In a hot sauna, the same fact makes metal burn and wood feel fine.',
  ], q: ['Metal and wood are both at room temperature. Why does metal feel colder?', ['It pulls heat from you faster', 'It’s actually colder', 'It reflects heat'], 'High thermal conductivity means fast heat flow.'] },
  { id: 'p4', t: 'physics', s: [
    'The sky is blue because red goes straight through.',
    'Air molecules scatter short wavelengths far more than long ones. The strength goes as one over wavelength to the fourth power.',
    'Blue light scatters roughly six times more than deep red, so blue reaches you from every direction.',
    'At sunset, light crosses much more air. The blue is scattered out along the way, and the reds are what’s left.',
  ], q: ['Why are sunsets red?', ['Blue is scattered out on a longer path', 'The sun cools down', 'Oceans reflect red light'], 'Same effect as the blue sky, with more air in the way.'] },
  { id: 'p5', t: 'physics', s: [
    'Your map app has to correct for Einstein.',
    'GPS works by timing signals from satellites, so their clocks have to be nearly perfect.',
    'Moving fast slows those clocks by about 7 microseconds a day. Weaker gravity speeds them up by about 45. Net: 38 microseconds fast.',
    'Light covers 11 km in that time. Without the correction, distance errors would grow by kilometers a day.',
  ], q: ['Compared with ours, GPS satellite clocks run…', ['Slightly fast', 'Slightly slow', 'Exactly the same'], 'The gravity effect beats the speed effect.'] },

  // ---------- Spanish
  { id: 's1', t: 'spanish', s: [
    'Spanish has two words for “is.”',
    'Ser is for what something is. Soy Ana. Soy de Chicago. La casa es grande.',
    'Estar is for how or where it is. Estoy cansado. Estoy en casa. La puerta está abierta.',
    'The choice changes meaning. Es aburrido: he’s boring. Está aburrido: he’s bored.',
  ], q: ['How do you say “I’m tired”?', ['Estoy cansado', 'Soy cansado', 'Tengo cansado'], 'Tired is a state, so it takes estar.'] },
  { id: 's2', t: 'spanish', s: [
    'Learn five endings, get thousands of verbs.',
    'Most -ar verbs work the same way. Take hablar, to speak, and drop the -ar.',
    'Yo hablo. Tú hablas. Ella habla. Nosotros hablamos. Ellos hablan.',
    'Now you have trabajar too: trabajo, trabajas, trabaja, trabajamos, trabajan. The ending says who, so you can skip “yo.”',
  ], q: ['“We work” is…', ['Trabajamos', 'Trabajan', 'Trabajo'], '-amos means we.'] },
  { id: 's3', t: 'spanish', s: [
    'In Spanish you don’t like coffee. Coffee pleases you.',
    'Me gusta el café. Word for word: to me, the coffee is pleasing.',
    'The verb matches the thing you like. One thing: me gusta. More than one: me gustan los tacos.',
    'Swap the first word to change who: te gusta, le gusta, nos gusta. For doing something: me gusta correr.',
  ], q: ['“I like the tacos” is…', ['Me gustan los tacos', 'Me gusta los tacos', 'Yo gusto los tacos'], 'Tacos are plural, so the verb is too.'] },
  { id: 's4', t: 'spanish', s: [
    'Don’t say you’re embarazado.',
    'Embarazada means pregnant. For embarrassed, say tengo vergüenza or me da pena.',
    'Éxito is success, not exit. The exit is la salida.',
    'Ropa is clothes, not rope. Sopa is soup, not soap. Soap is jabón.',
  ], q: ['What does éxito mean?', ['Success', 'Exit', 'Excited'], 'The sign over the door says salida.'] },
  { id: 's5', t: 'spanish', s: [
    'You can talk about the future today.',
    'You need one verb: ir, to go. Voy, vas, va, vamos, van.',
    'Add a, then any verb unchanged. Voy a comer: I’m going to eat. Vamos a salir: we’re going to go out.',
    'It’s how people talk about plans every day, and there’s no new tense to learn.',
  ], q: ['“I’m going to work” (tomorrow, a shift) is…', ['Voy a trabajar', 'Voy trabajo', 'Vamos a trabajar'], 'voy + a + the plain verb.'] },

  // ---------- Money
  { id: 'd1', t: 'money', s: [
    'Divide 72 by the interest rate.',
    'You get the years it takes to double. At 8%, 72 / 8 is 9 years.',
    'It works against you too. A credit card at 24% doubles what you owe in about 3 years if you pay nothing.',
    'And on prices: at 3% inflation, cash loses half its buying power in about 24 years.',
  ], q: ['Money growing at 6% doubles in about…', ['12 years', '6 years', '20 years'], '72 / 6 = 12.'] },
  { id: 'd2', t: 'money', s: [
    'A 1% fee can cost a quarter of the pot.',
    'Put $10,000 away for 30 years at 7%. You end up with about $76,000.',
    'Pay a 1% yearly fee, so you earn 6%. You end up with about $57,000.',
    'The fee also takes everything that money would have earned. That’s the case for cheap index funds.',
  ], q: ['Why does a small yearly fee cost so much?', ['You lose its future growth too', 'It goes up every year', 'It’s taxed twice'], 'Compounding works on fees just like returns.'] },
  { id: 'd3', t: 'money', s: [
    'Lose 50% and you need 100% to get back.',
    '$1,000 falls by half to $500. To reach $1,000 again, $500 has to double.',
    'It gets steep fast. Down 20% needs 25%. Down 80% needs 400%.',
    'That’s why traders size positions small. Avoiding the deep hole matters more than any one big win.',
  ], q: ['You’re down 20%. What gain gets you even?', ['25%', '20%', '40%'], '80 to 100 is a gain of 20 on 80, which is 25%.'] },
  { id: 'd4', t: 'money', s: [
    'A raise can’t shrink your paycheck through tax brackets.',
    'Each rate applies only to the dollars inside its bracket.',
    'Say it’s 12% up to $50,000 and 22% above. Go from $50,000 to $51,000 and only that last $1,000 is taxed at 22%.',
    'You keep $780 of it. The real exception is benefits with an income cutoff, which can drop when you earn more.',
  ], q: ['You move into a higher tax bracket. What gets the higher rate?', ['Only income above the line', 'All of your income', 'Nothing until next year'], 'That’s what “marginal” means.'] },
  { id: 'd5', t: 'money', s: [
    'The money’s gone either way.',
    'You paid $80 for a ticket. On the night, you’re sick and don’t want to go.',
    'Go or stay, the $80 is spent. The only real question is which evening you’d prefer from here.',
    'That’s a sunk cost. Ask: if I got this for free today, would I still choose it?',
  ], q: ['What should a sunk cost change about your decision?', ['Nothing', 'Make you more likely to continue', 'Make you quit'], 'Only costs and benefits still ahead of you count.'] },

  // ---------- History
  { id: 'h1', t: 'history', s: [
    'Cleopatra lived closer to the Moon landing than to the Great Pyramid.',
    'The Great Pyramid was finished around 2560 BC. Cleopatra was born in 69 BC, nearly 2,500 years later.',
    'From her birth to Apollo 11 is about 2,040 years.',
    'To her, the pyramids were already ancient. Greek and Roman tourists visited them and carved graffiti in Egypt’s monuments.',
  ], q: ['About how old was the Great Pyramid when Cleopatra was born?', ['2,500 years', '500 years', '100 years'], 'Ancient Egypt lasted longer than the time since it ended.'] },
  { id: 'h2', t: 'history', s: [
    'He proved handwashing saved lives. They ignored him.',
    'Vienna, 1847. Mothers on the doctors’ ward were dying far more often than on the midwives’ ward.',
    'Ignaz Semmelweis noticed that doctors came straight from autopsies. He made them wash in chlorinated lime. Deaths fell from about 18% in April to about 2% by June.',
    'He couldn’t explain why it worked, since germ theory came later, and many doctors were insulted. He died in an asylum in 1865.',
  ], q: ['Why did many doctors reject Semmelweis?', ['He couldn’t explain why it worked', 'His numbers got worse', 'Chlorine was illegal'], 'Good evidence without a mechanism is easy to dismiss.'] },
  { id: 'h3', t: 'history', s: [
    'The plague gave workers a raise.',
    'From 1347 to 1351, the Black Death killed somewhere between a third and half of Europe.',
    'The land was still there and the workers weren’t. Survivors could ask for more or walk to the next lord.',
    'England passed a law in 1351 to force wages back down. It mostly failed, and helped lead to the Peasants’ Revolt of 1381.',
  ], q: ['Why did wages rise after the Black Death?', ['Workers became scarce', 'Kings ordered it', 'New machines arrived'], 'Same demand, far fewer hands.'] },
  { id: 'h4', t: 'history', s: [
    'One man decided it was a glitch.',
    'On September 26, 1983, a Soviet warning system reported five American missiles on the way.',
    'Stanislav Petrov was on duty. He reasoned that a real first strike wouldn’t be five missiles, and ground radar showed nothing.',
    'He reported a false alarm. He was right: satellites had mistaken sunlight on clouds for launches.',
  ], q: ['What made Petrov doubt the alarm?', ['Five missiles was too few for a real attack', 'The Americans phoned him', 'The system had been switched off'], 'He asked whether the data made sense before trusting it.'] },
  { id: 'h5', t: 'history', s: [
    'Before Gutenberg, a book took months.',
    'Scribes copied each one by hand. A library with a few hundred volumes was a big one.',
    'Around 1450, Gutenberg combined movable metal type, oil-based ink and a press. By 1500, Europe had printed millions of books.',
    'Printers soon ran off Luther’s pamphlets faster than anyone could suppress them. Cheap copies changed who got to argue.',
  ], q: ['What did Gutenberg combine around 1450?', ['Metal type, oil-based ink and a press', 'Paper, steam and glue', 'Woodblocks and photography'], 'Movable type already existed in East Asia. His system made it fast in Europe.'] },
];

// Starting points for the Wikipedia posts. After these, the feed follows what you like.
const SEEDS = {
  brain: ['Phineas Gage','Synesthesia','Phantom limb','Sleep paralysis','Circadian rhythm','Vagus nerve','Cerebellum','Prosopagnosia','Santiago Ramón y Cajal','Glymphatic system','Myelin'],
  mind: ['Stanford prison experiment','Cognitive dissonance','Placebo','Milgram experiment','Attachment theory','Dunning–Kruger effect','Flow (psychology)','Pareidolia','Stroop effect','Hedonic treadmill'],
  food: ['Fermentation','Umami','Maillard reaction','Scurvy','Sourdough','Capsaicin','Gut microbiota','Saffron','Vitamin D','Olive oil','Honey','Cocoa bean','Miracle fruit','Kimchi','Chocolate'],
  code: ['Ada Lovelace','Grace Hopper','Apollo Guidance Computer','Alan Turing','Difference engine','ENIAC','Margaret Hamilton (software engineer)','Conway\'s Game of Life','Software bug','Turing machine','Jacquard machine','Enigma machine','Xerox Alto','Dennis Ritchie'],
  physics: ['Double-slit experiment','Superconductivity','Cherenkov radiation','Foucault pendulum','Aurora','Large Hadron Collider','Richard Feynman','Ball lightning','Absolute zero','Triboluminescence','Aerogel','Leidenfrost effect','Marie Curie'],
  spanish: ['Día de Muertos','Frida Kahlo','Gabriel García Márquez','Alhambra','Chichen Itza','Tenochtitlan','Flamenco','Miguel de Cervantes','Mole (sauce)','Lucha libre','Sagrada Família','Oaxaca City','Machu Picchu'],
  money: ['Tulip mania','Dutch East India Company','Hyperinflation in the Weimar Republic','Rai stones','South Sea Company','Gold standard','Warren Buffett','Black Monday (1987)','Cowrie','Charles Ponzi','Medici Bank'],
  history: ['Antikythera mechanism','Library of Alexandria','Göbekli Tepe','Terracotta Army','Rosetta Stone','Pompeii','Silk Road','Mansa Musa','Ernest Shackleton','Viking ship','Roman concrete','Hagia Sophia','Genghis Khan','Dancing plague of 1518','Harriet Tubman','Angkor Wat'],
  nature: ['Octopus','Tardigrade','Mycorrhiza','Mantis shrimp','Axolotl','Blue whale','Bioluminescence','Giant sequoia','Slime mold','Platypus','Bowerbird','Pando (tree)','Immortal jellyfish','Honey badger','Peregrine falcon','Coral reef','Venus flytrap','Greenland shark'],
  space: ['Europa (moon)','Voyager 1','Neutron star','Olympus Mons','Pillars of Creation','James Webb Space Telescope','Saturn','Black hole','Titan (moon)','Apollo 13','Enceladus','Betelgeuse','Andromeda Galaxy','Halley\'s Comet','Great Red Spot','Magnetar'],
};

// Photo behind each lesson, from Wikipedia.
const PHOTOS = {
  b1: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Oryctolagus_cuniculus_Rcdo.jpg/960px-Oryctolagus_cuniculus_Rcdo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  b2: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Crotalus_cerastes_mesquite_springs_CA-2.jpg/960px-Crotalus_cerastes_mesquite_springs_CA-2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  b3: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Brown_Rat_%28Rattus_norvegicus%29.jpg/960px-Brown_Rat_%28Rattus_norvegicus%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  b4: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Human_eye_with_blood_vessels.jpg/960px-Human_eye_with_blood_vessels.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  b5: 'https://upload.wikimedia.org/wikipedia/commons/5/52/Mirror.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled',
  m1: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/SanDiegoCityCollegeLearningResource_-_bookshelf.jpg/960px-SanDiegoCityCollegeLearningResource_-_bookshelf.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  m2: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Las_Vegas_slot_machines.jpg/960px-Las_Vegas_slot_machines.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  m3: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Male_gorilla_in_SF_zoo.jpg/960px-Male_gorilla_in_SF_zoo.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  m4: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/World_Class_Traffic_Jam_2_%287454479488%29.jpg/960px-World_Class_Traffic_Jam_2_%287454479488%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  m5: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Hard_rain_on_a_roof.jpg/960px-Hard_rain_on_a_roof.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  f1: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Latte_and_dark_coffee.jpg/960px-Latte_and_dark_coffee.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  f2: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/%28Pasta%29_by_David_Adam_Kess_%28pic.2%29.jpg/960px-%28Pasta%29_by_David_Adam_Kess_%28pic.2%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  f3: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/P1030323.JPG/960px-P1030323.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  f4: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Man_lifting_a_heavy_barbell.jpg/960px-Man_lifting_a_heavy_barbell.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  f5: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/RedDot_Burger.jpg/960px-RedDot_Burger.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  c1: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Box.agr.jpg/960px-Box.agr.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  c2: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Fuji_Xerox_Document_Centre_505_and_Taiwan_Xerox_Walk-In_120D_at_ROC_National_Central_Library_20101211.jpg/960px-Fuji_Xerox_Document_Centre_505_and_Taiwan_Xerox_Walk-In_120D_at_ROC_National_Central_Library_20101211.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  c3: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Modern_Bouncers.jpg/960px-Modern_Bouncers.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  c4: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Yale_card_catalog.jpg/960px-Yale_card_catalog.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  c5: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/A321_final_assembly_%289351765668%29.jpg/960px-A321_final_assembly_%289351765668%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  p1: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Disc_brake.jpg/960px-Disc_brake.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  p2: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/The_station_pictured_from_the_SpaceX_Crew_Dragon_5.jpg/960px-The_station_pictured_from_the_SpaceX_Crew_Dragon_5.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  p3: 'https://upload.wikimedia.org/wikipedia/commons/5/50/Sauna_2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled',
  p4: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f6/Full_cycle_of_a_Sunset_on_the_high_plains_of_the_Mojave_Desert.jpg/960px-Full_cycle_of_a_Sunset_on_the_high_plains_of_the_Mojave_Desert.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  p5: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/43/ESO-VLT-Laser-phot-33a-07.jpg/960px-ESO-VLT-Laser-phot-33a-07.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  s1: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Sobrevuelos_CDMX_HJ2A4913_%2825514321687%29_%28cropped%29.jpg/960px-Sobrevuelos_CDMX_HJ2A4913_%2825514321687%29_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  s2: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Vista_a%C3%A9rea_de_Guanajuato.jpg/960px-Vista_a%C3%A9rea_de_Guanajuato.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  s3: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/001_Tacos_de_carnitas%2C_carne_asada_y_al_pastor.jpg/960px-001_Tacos_de_carnitas%2C_carne_asada_y_al_pastor.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  s4: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Evening_light_over_Barcelona.jpg/960px-Evening_light_over_Barcelona.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  s5: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Race_point_%28308191326%29.jpg/960px-Race_point_%28308191326%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  d1: 'https://thumb.wikimedia.org/wikipedia/en/thumb/9/93/Burj_Khalifa.jpg/960px-Burj_Khalifa.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  d2: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Kiloware.JPG/960px-Kiloware.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  d3: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Canyon_River_Tree_%28165872763%29.jpeg/960px-Canyon_River_Tree_%28165872763%29.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  d4: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9a/Obverse_of_the_series_2021_%241_Federal_Reserve_Note.jpg/960px-Obverse_of_the_series_2021_%241_Federal_Reserve_Note.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  d5: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Bernhardt_Hamlet2.jpg/960px-Bernhardt_Hamlet2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  h1: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Great_Pyramid_of_Giza_-_Pyramid_of_Khufu.jpg/960px-Great_Pyramid_of_Giza_-_Pyramid_of_Khufu.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  h2: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c1/Borsos_%26_Doctor_Semmelweis_Ign%C3%A1c_cropped.jpg/960px-Borsos_%26_Doctor_Semmelweis_Ign%C3%A1c_cropped.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  h3: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Triumph_of_Death_Brueghel.jpg/960px-Triumph_of_Death_Brueghel.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  h4: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Atlas_missile_test_launch.jpg/960px-Atlas_missile_test_launch.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
  h5: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Metal_movable_type.jpg/960px-Metal_movable_type.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
};
