# Weight in Everything

**How much do you weigh in capybaras? In iPhones? In baursaks? In Suns?**

Live: https://nvrrmindd.github.io/react/weigh/dist/

## Idea

You type your weight. Then you go on a trip, one step at a time: a paperclip, a banana, an iPhone, a capybara, a cow, a T. rex, a blue whale, the Tokyo Tower, the Moon, Earth and the Sun.

The design is inspired by neal.fun's *Size of Life*. Every step shows one big object standing on the ground, with **you drawn to scale next to it**. Size grows with the cube root of mass, because mass ~ volume ~ size³. You are a giant next to the paperclip. You are about capybara-sized next to the capybara. Next to the Sun you are a blue dot labelled "you are here".

Each step says how you compare: *"You weigh as much as 352 iPhones"* or *"A cow weighs as much as 10 of you"*. It also shows a pile of the items and a silly fact about each one.

At the end you get your results card. It shows you in capybaras, iPhones, bananas, baursaks and plates of beshbarmak, as a percentage of a blue whale, and as a fraction of planet Earth. It also shows what you'd weigh on the Moon, Mars, Jupiter and the Sun.

## Features

- **33 things** from 1 g to 2 × 10³⁰ kg, with Kazakh favourites (baursak, beshbarmak) mixed in.
- **Size-of-Life-style stage:** ground, soft shadows, and a "camera zoom" where your figure smoothly grows and shrinks between steps. The new object slides in from the right.
- **Sky that changes as you travel:** morning blue, then sunset, then deep space with stars for the Moon, Earth and the Sun. Done with animated CSS `@property` colours.
- **Navigation:** round ←/→ buttons, the keyboard arrows, swipe on phones, and a **mini-map ruler** where every tick is clickable and a 🧍 marker shows where you fit.
- **3D pictures with transparent backgrounds** from Microsoft Fluent Emoji 3D (MIT licence, via the `@lobehub/fluent-emoji-3d` npm package). They are trimmed to the object so everything stands on the ground. They live in `public/img/`.
- **Pick your figure** (person / man / woman). The capybara is hand-drawn in SVG, because the set has no capybara (🦫 is a beaver).
- **kg / lb toggle** (remembered in localStorage) and a slider plus a number input. Quick presets: weigh a cat, a kid, a sheep or a bear.
- **Shareable URL:** `?kg=70&at=capybara` or `?kg=70&view=results`.
- **Results screen:**
  - stat cards;
  - your weight on other planets;
  - a **PNG card download** drawn on a canvas;
  - copy link.
- **Synthesized sounds** (Web Audio API, no audio files), with a mute toggle.
- Fully responsive (phone → desktop). Respects `prefers-reduced-motion`. Your weight never leaves the browser.

## Tech

React 19 + Vite. No UI libraries and no backend. Everything is plain React state, CSS animations and SVG.

```
src/
  App.jsx                 view switching (intro / journey / results), URL sync, sky colours
  data/things.js          the 33 things (emoji, weight, fun fact) + planets
  lib/compare.js          comparison sentence + to-scale sizes (cube-root rule)
  lib/format.js           big number formatting (million … septillion, 10ⁿ)
  components/Intro.jsx    weight input, unit toggle, slider, presets
  components/Journey.jsx  the stage: you + thing, pile, fact, controls, swipe/keys
  components/Ruler.jsx    the mini-map
  components/Person.jsx   "you" (3D figure, 3 avatars)
  components/Capybara.jsx SVG capybara
  components/Summary.jsx  results + share card
  hooks/useSound.js       Web Audio sound effects
  hooks/useLocalStorage.js
```

## Run locally

```bash
cd weigh
npm install
npm run dev
```

Build: `npm run build`. The output goes to `weigh/dist/` and is served by GitHub Pages from the repo root.

## My exact prompts

The project was generated with AI (Claude Code) from these prompts, written exactly as I typed them.

**Prompt 1** (the assignment + idea):

```
Bonus Task. AI only project
Generate completely new React application with AI.
Requirements: Project idea has to be original, fun and as non-basic as possible. The application must be fully functional, interactive, visually appealing, responsive and deployed.
Submission:
1. Deployed application link
2. Github link with
   1. your project code
   2. Readme file with your project idea description and your exact prompt

короче еще эту сделать надо, посмотри у мя в гитхабе есть проект трастабл, можно ли его как то взять чисто фронтенд реакт и не ии вердикшн а в целом вердикт над люой инфой сделать сайтом и что то креативное и смешное придумать, пор дизайну тоже придумай что то  или мб если есть другая идея по типу таких сайтов то. тоже можешь предлагать, вот например - https://neal.fun/size-of-life/, очень крутой дизайн, крутая идея, весело и креативно
```

**Prompt 2** (design feedback):

```
мне уже дизайн не нравитмя, го что то похожее на сайз оф лайт сайтский дизайн …
```

(The rest of that message was about git settings, not about the app.)

**Prompt 3** (final idea):

```
ладго го лушче как сайз оф еврисинг дизайн и анимация такое же использовать и сделаем ту идею скок я вешу в каибарах в айфонах и тд
```

**Prompt 4** (polish):

```
бля вид человека  не нравится, по дркгому можно нарисовать по красивее но с простатой? и почему тоотко капибара вейт ин иверитинг пусть будет и картинки бери прям. синтернета и обрезь лищнее или просто готовые ьез фона бери если возможно, много токенов не сожри
```
