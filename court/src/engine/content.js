// All the comedy lives here. {s} = the thing on trial, {judge}, {w} = witness name.

export const COURTS = [
  {
    level: 0,
    name: 'Small Claims Court of Mild Inconvenience',
    short: 'Small Claims',
    theme: 'paper',
    judges: [
      { emoji: '👵', name: 'Judge Grandma Valentina', bio: 'Has seen worse in 1974. Brought pirozhki for everyone.', catchphrase: 'In my day we didn’t even HAVE this problem.' },
      { emoji: '🐦', name: 'The Honorable Pigeon', bio: 'Accepts bread as bail. Has never once looked at the evidence.', catchphrase: 'Coo. (The court has spoken.)' },
      { emoji: '🍞', name: 'Judge Toaster-3000', bio: 'Firmware v2.1. Only two settings: lenient and burnt.', catchphrase: 'BEEP. VERDICT IS WARM AND READY.' },
    ],
  },
  {
    level: 1,
    name: 'Court of Appeals for Petty Matters',
    short: 'Court of Appeals',
    theme: 'wood',
    judges: [
      { emoji: '🦫', name: 'Justice Capybara', bio: 'Completely unbothered. Has a tangerine on her head for authority.', catchphrase: 'I am calm. You should also be calm.' },
      { emoji: '🦉', name: 'Judge Owl, PhD', bio: 'Nocturnal. Will deliver the verdict at 3:47 AM regardless.', catchphrase: 'Who? Who did this? You. You did this.' },
    ],
  },
  {
    level: 2,
    name: 'Supreme Court of the Internet',
    short: 'Supreme Court of the Internet',
    theme: 'neon',
    judges: [
      { emoji: '🐈', name: 'Chief Justice Cat', bio: 'Knocked the previous verdict off the table. On purpose.', catchphrase: 'I have decided. Now feed me.' },
      { emoji: '🤖', name: 'Justice Algorithm', bio: 'Recommends verdicts based on things you watched at 2 AM.', catchphrase: 'Based on your history, you may also be guilty of…' },
    ],
  },
  {
    level: 3,
    name: 'Intergalactic Tribunal',
    short: 'Intergalactic Tribunal',
    theme: 'space',
    judges: [
      { emoji: '👽', name: 'The Council of Three Aliens', bio: 'Traveled 40 light years. Very disappointed this is the case.', catchphrase: 'On our planet, this would be legal. Also a dance.' },
      { emoji: '🛸', name: 'Admiral Zorp of Sector 9', bio: 'Has abducted 3 cows to study this exact matter.', catchphrase: 'Earthlings. Always with the drama.' },
    ],
  },
  {
    level: 4,
    name: 'The Court of the Universe Itself',
    short: 'The Universe',
    theme: 'cosmos',
    judges: [
      { emoji: '🌌', name: 'The Universe', bio: '13.8 billion years old. Had other plans today.', catchphrase: 'I made black holes. I will make this verdict.' },
    ],
  },
]

export const CATEGORIES = {
  food: {
    label: 'Culinary Crimes Division',
    keywords: ['pizza', 'pineapple', 'food', 'eat', 'ate', 'cereal', 'soup', 'sandwich', 'hot dog', 'hotdog', 'coffee', 'tea', 'cake', 'cookie', 'burger', 'sushi', 'ketchup', 'mayo', 'milk', 'pasta', 'fries', 'snack', 'fridge', 'yogurt', 'еда', 'ел ', 'съел', 'пицц', 'кофе', 'чай', 'суп', 'торт', 'шаурм', 'бешбармак', 'плов', 'майонез', 'кетчуп', 'хлопь', 'холодильник'],
    charges: ['First-degree culinary chaos', 'Reckless endangerment of taste buds', 'Unlicensed fusion cuisine', 'Possession of an unpopular opinion with intent to serve', 'Aggravated snacking'],
    prosecution: [
      'Your Honor, {s} is an assault on every grandmother who ever cooked anything.',
      'We have reports that Italian chefs felt a cold breeze the moment {s} happened.',
      'The prosecution submits that {s} has been rejected by 4 out of 5 refrigerators.',
    ],
    defense: [
      'My client would like to remind the court that sushi was also weird once.',
      '{s} is not a crime. It is a flavor journey, and some journeys are bumpy.',
      'Your Honor, have YOU tried it? No? Then the defense rests its spoon.',
    ],
    guilty: ['eat plain boiled rice for 3 days and think about what you did', 'write a formal apology letter to Italy', 'cook dinner for the whole jury (they are 12 animals, good luck)'],
    innocent: ['a free extra portion, on the house', 'your own cooking show (local cable, 2 AM slot)'],
    bias: 8,
  },
  love: {
    label: 'Department of Romantic Affairs',
    keywords: ['love', 'crush', 'date', ' ex', 'boyfriend', 'girlfriend', 'replied', 'reply', 'ghost', 'texted', 'text', 'seen', 'heart', 'emoji', 'kiss', 'marry', 'single', 'люб', 'бывш', 'свидан', 'парн', 'девушк', 'ответил', 'ответила', 'прочитал', 'игнор', 'краш', 'смайл'],
    charges: ['Emotional damage in the first degree', 'Illegal use of the “ok” message', 'Leaving someone on read with malice aforethought', 'Unauthorized feelings', 'Crimes against the group chat (who had to hear about it)'],
    prosecution: [
      'Your Honor, {s} caused at least 3 hours of overthinking and 1 dramatic shower.',
      'Screenshots of {s} were sent to 4 different friends for analysis. All 4 gasped.',
      'The victim typed and deleted a reply 11 times because of {s}.',
    ],
    defense: [
      'My client was simply “busy”. With what? Irrelevant, Your Honor.',
      'Love is complicated. So is {s}. Therefore {s} is love. The defense rests.',
      'Your Honor, has anyone in this room NEVER done {s}? I see no hands. Except the pigeon.',
    ],
    guilty: ['reply to every message within 4 minutes for a month', 'listen to one sad playlist from start to finish, no skipping', 'write a 3-paragraph text and get “ok” back'],
    innocent: ['a 10/10 rizz certificate', 'one free “haha sorry just saw this” card'],
    bias: 4,
  },
  work: {
    label: 'Bureau of Deadlines and Despair',
    keywords: ['work', 'boss', 'deadline', 'exam', 'homework', 'school', 'university', 'uni ', 'teacher', 'professor', 'meeting', 'email', 'office', 'job', 'study', 'project', 'grade', 'работ', 'начальник', 'дедлайн', 'экзамен', 'учеб', 'препод', 'домашк', 'пара ', 'пары', 'универ', 'сессия', 'проект', 'оценк'],
    charges: ['Procrastination with intent to panic', 'Felony “per my last email”', 'Attending a meeting that could have been an email', 'Unlawful 3 AM productivity', 'Grand theft of a deadline extension'],
    prosecution: [
      'Your Honor, {s} was detected at 11:58 PM, two minutes before the deadline.',
      'Exhibit: 47 open browser tabs, none of them related to {s}.',
      'The prosecution notes that {s} has been “almost done” since Tuesday.',
    ],
    defense: [
      'My client works best under pressure. Extreme, life-threatening pressure.',
      '{s} is not laziness, Your Honor. It is energy conservation.',
      'The defense would like to point out that the deadline was, frankly, rude.',
    ],
    guilty: ['finish one task BEFORE the deadline, as an experiment', 'attend a 2-hour meeting about meetings', 'reply-all to an email by accident (the court already did it for you)'],
    innocent: ['a fake “Employee of the Month” mug', 'one extension, valid until heat death of the universe'],
    bias: 2,
  },
  sleep: {
    label: 'Night Shift Court of Snoozing',
    keywords: ['sleep', 'nap', 'alarm', 'snooze', 'bed', 'morning', 'late', 'tired', 'awake', 'night', 'сон', 'спать', 'спал', 'будильник', 'проспал', 'утро', 'ночь', 'устал', 'опоздал'],
    charges: ['Snoozing the alarm 7 times in a row', 'Revenge bedtime procrastination', 'Unauthorized 4-hour “quick nap”', 'Lying about being “on my way”'],
    prosecution: [
      'Your Honor, {s} happened while the alarm was screaming for help.',
      'Witnesses report that the bed was “still warm” at 2 PM.',
      'The phone recorded 3 hours of scrolling instead of sleeping. Because of {s}.',
    ],
    defense: [
      'Sleep is a human right. {s} is simply sleep with extra steps.',
      'My client was not late. Everyone else was early.',
      'Your Honor, you yourself are yawning. Hypocrisy.',
    ],
    guilty: ['go to bed at 22:00 like a responsible potato', 'wake up to an alarm sound of a goose', 'no phone in bed for 1 week'],
    innocent: ['an official 20-minute nap license', 'a weighted blanket of justice'],
    bias: -4,
  },
  pets: {
    label: 'Animal Affairs Tribunal',
    keywords: ['cat', 'dog', 'pet', 'hamster', 'parrot', 'kitten', 'puppy', 'goose', 'pigeon', 'кот', 'кош', 'собак', 'пёс', 'пес', 'хомяк', 'попуга', 'щен', 'гусь', 'голуб'],
    charges: ['Deliberate gravity testing on household objects', 'Being too cute to be prosecuted (suspicious)', 'Unauthorized 4 AM zoomies', 'Psychological manipulation via big eyes'],
    prosecution: [
      'Your Honor, {s} was premeditated. The suspect made eye contact first.',
      'Security footage shows the suspect walking away from {s} with zero remorse.',
      'The prosecution counted 342 hairs on the victim’s black hoodie after {s}.',
    ],
    defense: [
      'Look at this face, Your Honor. LOOK AT IT.',
      'My client cannot read the law. My client cannot read anything. My client is a pet.',
      '{s} was an act of love. A confusing, destructive act of love.',
    ],
    guilty: ['no treats for 1 hour (the court is not a monster)', 'wear a tiny cone of shame for 10 minutes'],
    innocent: ['unlimited belly rubs', 'a promotion to Head of Household'],
    bias: -10,
  },
  tech: {
    label: 'Cyber Crimes Unit',
    keywords: ['phone', 'iphone', 'android', 'wifi', 'wi-fi', 'chatgpt', ' ai', 'computer', 'laptop', 'battery', 'charger', 'app', 'update', 'password', 'tiktok', 'instagram', 'game', 'телефон', 'айфон', 'вайфай', 'ноут', 'комп', 'зарядк', 'батаре', 'обновлен', 'пароль', 'тикток', 'инст', 'игр', 'нейросет'],
    charges: ['Leaving the phone at 1% on purpose', 'Clicking “Remind me tomorrow” for 412 days', 'Using “password123” in the year 2026', 'Asking AI to do something you could do in 5 seconds'],
    prosecution: [
      'Your Honor, {s} has been flagged by 3 antivirus programs and one disappointed IT guy.',
      'The prosecution notes that {s} drained 40% of the battery in 6 minutes.',
      'Screen Time reports {s} took 6 hours and 12 minutes. Daily.',
    ],
    defense: [
      'Have you tried turning the trial off and on again?',
      'My client accepted the Terms and Conditions without reading them. Like everyone in this room.',
      '{s} is a feature, not a bug.',
    ],
    guilty: ['read the full Terms and Conditions out loud', 'use Internet Explorer for one day', 'have your phone at 1% for the rest of the week'],
    innocent: ['unlimited Wi-Fi in all courtrooms', 'a charger that actually reaches the bed'],
    bias: 5,
  },
  money: {
    label: 'Financial Misconduct Desk',
    keywords: ['money', 'buy', 'bought', 'spent', 'price', 'sale', 'salary', 'rent', 'expensive', 'cheap', 'shopping', 'order', 'деньг', 'купил', 'купила', 'потратил', 'зарплат', 'скидк', 'дорог', 'дешев', 'заказ', 'шопинг', 'kaspi', 'каспи'],
    charges: ['Impulse purchase at 2 AM', 'Buying it “because it was on sale”', 'Subscription hoarding', 'Saying “I’ll start saving next month” (12th offense)'],
    prosecution: [
      'Your Honor, {s} was purchased in 3 installments and 0 thoughts.',
      'The bank called. They are “not angry, just disappointed” about {s}.',
      'The wallet has filed a restraining order against {s}.',
    ],
    defense: [
      'It was 70% off, Your Honor. Not buying it would have been a financial mistake.',
      'Money comes and goes. {s} is forever.',
      'My client is supporting the economy. My client is basically a patriot.',
    ],
    guilty: ['eat instant noodles until payday', 'unsubscribe from 5 subscriptions you forgot about', 'explain {s} to your parents, in person'],
    innocent: ['a coupon for 10% off your next bad decision', 'financial advisor status (unpaid)'],
    bias: 6,
  },
  social: {
    label: 'Court of Family & Roommate Relations',
    keywords: ['friend', 'group chat', 'party', 'mom', 'mum', 'dad', 'roommate', 'neighbor', 'neighbour', 'sister', 'brother', 'family', 'guest', 'друг', 'подруг', 'мама', 'папа', 'сосед', 'брат', 'сестр', 'вечеринк', 'гост', 'родител', 'бабушк'],
    charges: ['Eating the roommate’s labeled food', 'Saying “we should hang out sometime” with no intention whatsoever', 'Starting drama in the family group chat', 'Leaving one (1) dish in the sink “to soak”'],
    prosecution: [
      'Your Honor, {s} was discussed at 3 family dinners and one funeral.',
      'The neighbor heard everything about {s}. Through the wall. Twice.',
      'The group chat has been silent since {s}. Silent, Your Honor.',
    ],
    defense: [
      'Family is complicated. {s} is just family with the volume turned up.',
      'My client was raised this way. I call my client’s mother to the stand. Actually, no. Please, no.',
      'Everyone does {s}. The defense has screenshots of the prosecutor doing it.',
    ],
    guilty: ['wash every dish in the house, including the ones that are “soaking”', 'call your grandma and listen for 47 minutes', 'host the next family gathering'],
    innocent: ['Favorite Child status (temporary)', 'a peaceful, silent group chat'],
    bias: 3,
  },
  general: {
    label: 'Department of Everything Else',
    keywords: [],
    charges: ['Existing in a suspicious manner', 'Disturbing the vibe', 'Unlicensed hot take', 'Conspiracy to be slightly annoying', 'Possession of an opinion nobody asked for'],
    prosecution: [
      'Your Honor, {s} has bothered at least 3 people and one very sensitive pigeon.',
      'The prosecution has a 64-slide presentation about {s}. We will now show all 64.',
      'Experts agree that {s} is “a bit much”.',
    ],
    defense: [
      'My client has no idea what {s} even means. Neither do I. That’s our defense.',
      'Your Honor, {s} is simply misunderstood. Like jazz. Or brussels sprouts.',
      'If {s} is a crime, then arrest all of us. Arrest the pigeon. Arrest the toaster.',
    ],
    guilty: ['touch grass for 3 consecutive hours', 'explain {s} to a goose until it understands', 'do 20 push-ups for every time you mentioned {s}'],
    innocent: ['a gold star sticker', 'one free hot take, redeemable anywhere'],
    bias: 0,
  },
}

export const WITNESSES = [
  { emoji: '🪿', name: 'A Goose', role: 'hostile witness', lines: ['HONK. HONK HONK.', 'Translation: the goose saw {s} and is still upset.'] },
  { emoji: '👩', name: 'Your Mom', role: 'unsolicited witness', lines: ['I always knew {s} would happen. I said it in 2015.', 'Also, you never call. Also, eat something.'] },
  { emoji: '📱', name: 'Your Screen Time Report', role: 'expert witness', lines: ['Weekly average: 9h 41m. Of which {s}: most of it.', 'I am not judging. I am just a number. A very large number.'] },
  { emoji: '💬', name: 'The Group Chat', role: '47 witnesses at once', lines: ['💀💀💀', 'Someone screenshotted {s}. It is now in 3 other group chats.'] },
  { emoji: '🌙', name: 'Your 3 AM Thoughts', role: 'unreliable witness', lines: ['What if {s} is actually the meaning of life?', 'Also do fish get thirsty? Also remember that thing from 2016?'] },
  { emoji: '🪴', name: 'Gordon the Office Plant', role: 'silent witness', lines: ['…', 'Gordon has been watered once since {s}. Gordon remembers.'] },
  { emoji: '📚', name: 'Wikipedia', role: 'citation needed', lines: ['{s} is a phenomenon first recorded in [citation needed].', 'This testimony has been edited 4,213 times.'] },
  { emoji: '🕺', name: 'A Random Uncle at a Wedding', role: 'character witness', lines: ['Back in my day {s} was called “character building”.', 'Anyway, have you seen my dance? Watch this.'] },
  { emoji: '🧓', name: 'You, from the Year 2031', role: 'time-traveling witness', lines: ['I came back to warn you about {s}.', 'Also buy… [the witness disappeared in a flash of light]'] },
  { emoji: '🐿️', name: 'A Squirrel With a Nut', role: 'eyewitness', lines: ['I saw {s} from the tree. I see everything from the tree.', 'Can I go now. I have 3,000 nuts to forget the location of.'] },
]

export const EXHIBITS = [
  { emoji: '📸', title: 'A screenshot', note: 'slightly cropped, very incriminating' },
  { emoji: '🧾', title: 'A receipt from 2019', note: 'nobody knows why it is relevant' },
  { emoji: '🎙️', title: 'A voice message', note: '4 min 37 sec, mostly breathing' },
  { emoji: '🍪', title: 'One crumb', note: 'DNA analysis pending' },
  { emoji: '🧦', title: 'A single sock', note: 'the other one is still at large' },
  { emoji: '📼', title: 'VHS tape labeled “DO NOT WATCH”', note: 'the jury watched it' },
  { emoji: '🗒️', title: 'A sticky note', note: 'it just says “why”' },
  { emoji: '🦆', title: 'A rubber duck', note: 'it was there. it knows.' },
]

export const JURORS = [
  { emoji: '🐸', name: 'Gerald' }, { emoji: '🦆', name: 'Duckworth' }, { emoji: '🐻', name: 'Boris' },
  { emoji: '🦊', name: 'Foxy Roxy' }, { emoji: '🐼', name: 'Bao' }, { emoji: '🐨', name: 'Kevin' },
  { emoji: '🐷', name: 'Lady Oink' }, { emoji: '🐙', name: 'Octavia' }, { emoji: '🦔', name: 'Spike' },
  { emoji: '🐢', name: 'Sir Slowsworth' }, { emoji: '🦩', name: 'Flamenco' }, { emoji: '🐝', name: 'Bzz' },
]

export const PROSECUTOR = { emoji: '💼', name: 'Attorney Karen Lawsworth', bio: 'Has never lost a case. Has never smiled.' }
export const DEFENDER = { emoji: '🫠', name: 'Public Defender Kevin', bio: 'Passed the bar on his 7th try. Proud of it.' }

export const OBJECTION_REPLIES = {
  sustained: ['Sustained! Fair point, actually.', 'Sustained. The court liked your energy.', 'Sustained! Karen, sit down.'],
  overruled: ['Overruled! Nice try though.', 'Overruled. The court was not listening.', 'Overruled! Objecting louder does not help.'],
  tooMany: 'ONE MORE OBJECTION AND I AM CALLING YOUR MOTHER.',
}

export const EXAMPLES = [
  'A hot dog is a sandwich',
  'I replied “ok” to a 3-paragraph text',
  'My cat pushed my phone off the table on purpose',
  'Pineapple on pizza',
  'Snoozing the alarm 7 times',
  'Starting homework 10 minutes before the deadline',
  'Кто-то съел мой йогурт из общего холодильника',
  'Buying something only because it was on sale',
]
