/**
 * Everything you get compared with, from lightest to heaviest.
 * kg = typical weight. space: true -> the scene switches to outer space.
 */
export const THINGS = [
  { id: 'paperclip', emoji: '📎', name: 'Paperclip', plural: 'paperclips', kg: 0.001, fact: 'A normal paperclip weighs about one gram. You are basically a very heavy stack of office supplies.' },
  { id: 'battery', emoji: '🔋', name: 'AA battery', plural: 'AA batteries', kg: 0.023, fact: 'And still none of them are ever charged when you need the TV remote.' },
  { id: 'baursak', emoji: '🍩', name: 'Baursak', plural: 'baursaks', kg: 0.025, fact: 'Kazakh fried dough. Scientists confirm: nobody has ever eaten just one.' },
  { id: 'egg', emoji: '🥚', name: 'Egg', plural: 'eggs', kg: 0.06, fact: 'An ostrich egg weighs as much as about 24 chicken eggs. Just saying.' },
  { id: 'banana', emoji: '🍌', name: 'Banana', plural: 'bananas', kg: 0.12, fact: 'Bananas are slightly radioactive. Don’t worry, you’d need ~10 million at once.' },
  { id: 'iphone', emoji: '📱', name: 'iPhone', plural: 'iPhones', kg: 0.199, fact: 'You pick it up ~100 times a day. That’s about 20 kg of lifting. Gym membership: cancelled.' },
  { id: 'soda', emoji: '🥫', name: 'Can of soda', plural: 'cans of soda', kg: 0.37, fact: 'A can of regular soda sinks in water. Diet soda floats. Sugar is heavy.' },
  { id: 'beshbarmak', emoji: '🍲', name: 'Plate of beshbarmak', plural: 'plates of beshbarmak', kg: 0.7, fact: '“Five fingers” — because forks are for people who aren’t hungry enough.' },
  { id: 'macbook', emoji: '💻', name: 'MacBook Air', plural: 'MacBook Airs', kg: 1.24, fact: 'Called “Air”, still heavier than your motivation on a Monday morning.' },
  { id: 'pineapple', emoji: '🍍', name: 'Pineapple', plural: 'pineapples', kg: 1.5, fact: 'A pineapple takes about two years to grow. Respect it.' },
  { id: 'chicken', emoji: '🐔', name: 'Chicken', plural: 'chickens', kg: 2.5, fact: 'Chickens are the closest living relatives of the T. rex. Look further on — it’s coming.' },
  { id: 'cat', emoji: '🐈', name: 'Cat', plural: 'cats', kg: 4.5, fact: 'A cat can sit on your laptop with the gravitational pull of a black hole.' },
  { id: 'watermelon', emoji: '🍉', name: 'Watermelon', plural: 'watermelons', kg: 8, fact: 'A watermelon is 92% water. You are about 60%. Close enough to be cousins.' },
  { id: 'corgi', emoji: '🐕', name: 'Corgi', plural: 'corgis', kg: 12, fact: 'Corgis were bred to herd cattle. With those legs. Absolute confidence.' },
  { id: 'capybara', emoji: '🦫', name: 'Capybara', plural: 'capybaras', kg: 50, fact: 'The largest rodent on Earth and the chillest animal alive. Every animal is its friend.' },
  { id: 'sheep', emoji: '🐑', name: 'Sheep', plural: 'sheep', kg: 60, fact: 'Sheep can recognise up to 50 faces. Yours is probably one of them.' },
  { id: 'panda', emoji: '🐼', name: 'Giant panda', plural: 'giant pandas', kg: 100, fact: 'Pandas eat bamboo for ~14 hours a day. Finally, a role model.' },
  { id: 'gorilla', emoji: '🦍', name: 'Gorilla', plural: 'gorillas', kg: 160, fact: 'Gorillas share about 98% of our DNA and 100% of our love for naps.' },
  { id: 'bear', emoji: '🐻', name: 'Brown bear', plural: 'brown bears', kg: 300, fact: 'A brown bear can run at 55 km/h. Do not try to outrun it. Outrun your friend.' },
  { id: 'piano', emoji: '🎹', name: 'Grand piano', plural: 'grand pianos', kg: 450, fact: 'Has 88 keys and 230 strings, pulling with about 20 tonnes of tension.' },
  { id: 'horse', emoji: '🐎', name: 'Horse', plural: 'horses', kg: 500, fact: 'Horses can sleep standing up. Students in 8 am lectures can too.' },
  { id: 'cow', emoji: '🐄', name: 'Cow', plural: 'cows', kg: 700, fact: 'Cows have best friends and get stressed when separated from them.' },
  { id: 'car', emoji: '🚗', name: 'Car', plural: 'cars', kg: 1400, fact: 'An average car. About 28 capybaras. Fuel efficiency of a capybara: much better.' },
  { id: 'hippo', emoji: '🦛', name: 'Hippo', plural: 'hippos', kg: 1500, fact: 'Hippos can’t swim. They just walk on the river floor like it’s a hallway.' },
  { id: 'elephant', emoji: '🐘', name: 'African elephant', plural: 'African elephants', kg: 6000, fact: 'Its heart alone weighs ~20 kg. Its tongue ~12 kg. Big everything.' },
  { id: 'trex', emoji: '🦖', name: 'T. rex', plural: 'T. rexes', kg: 8000, fact: 'Told you it was coming. Also: tiny arms, but each one could curl ~200 kg.' },
  { id: 'bus', emoji: '🚌', name: 'School bus', plural: 'school buses', kg: 11000, fact: 'Fits ~70 kids. Weighs like ~150 adults. Math teachers love this one.' },
  { id: 'whale', emoji: '🐋', name: 'Blue whale', plural: 'blue whales', kg: 150000, fact: 'The heaviest animal that has ever lived. Heavier than any dinosaur. Eats mostly shrimp.' },
  { id: 'boeing', emoji: '✈️', name: 'Boeing 747', plural: 'Boeing 747s', kg: 180000, fact: 'Empty. Add passengers, bags and fuel and it takes off at ~400 tonnes.' },
  { id: 'eiffel', emoji: '🗼', name: 'Tokyo Tower', plural: 'Tokyo Towers', kg: 4000000, fact: 'Inspired by the Eiffel Tower, but taller and less than half as heavy. Painted orange for the planes.' },
  { id: 'moon', emoji: '🌕', name: 'The Moon', plural: 'Moons', kg: 7.35e22, fact: 'You’d weigh only 16.5% of your Earth weight there. Instant diet.', space: true },
  { id: 'earth', emoji: '🌍', name: 'Earth', plural: 'Earths', kg: 5.97e24, fact: 'Every person who has ever lived, combined, wouldn’t even register on this scale.', space: true },
  { id: 'sun', emoji: '☀️', name: 'The Sun', plural: 'Suns', kg: 1.99e30, fact: '99.86% of all the mass in the Solar System. Everything else is a rounding error. Including you.', space: true },
]

/** Things that get a special line on the results screen. */
export const HIGHLIGHTS = ['capybara', 'iphone', 'banana', 'baursak', 'beshbarmak', 'cat', 'corgi']

/** Surface gravity relative to Earth. */
export const PLANETS = [
  { emoji: '🌕', name: 'the Moon', g: 0.165 },
  { emoji: '🔴', name: 'Mars', g: 0.38 },
  { emoji: '🪐', name: 'Jupiter', g: 2.53 },
  { emoji: '☀️', name: 'the Sun', g: 27.9 },
]

export const LB_PER_KG = 2.20462

export const byId = (id) => THINGS.find((t) => t.id === id)
