const CATEGORIES = ['Music', 'Gaming', 'News', 'Cooking', 'Coding', 'Travel', 'Sports', 'Comedy'];

const CHANNELS = [
  { name: 'Northline Audio', seed: 'northline' },
  { name: 'Pixel Forge', seed: 'pixelforge' },
  { name: 'Daily Signal', seed: 'dailysignal' },
  { name: 'Kitchen Theory', seed: 'kitchentheory' },
  { name: 'byte & co.', seed: 'byteco' },
  { name: 'Wander South', seed: 'wandersouth' },
  { name: 'Fulltime Athletes', seed: 'fulltime' },
  { name: 'Late Draft', seed: 'latedraft' },
  { name: 'Analog Circuit', seed: 'analogcircuit' },
  { name: 'Ordinary Places', seed: 'ordinaryplaces' },
];

const TITLES = [
  'I built a synth from scratch and it almost worked',
  'This speedrun strategy shouldn\'t be possible',
  'What actually happened this week, explained in 8 minutes',
  'One-pan pasta that beats takeout (recipe below)',
  'Refactoring a 10 year old codebase live',
  'Getting lost in the Julian Alps on purpose',
  '5am training block: week 12',
  'The bit nobody laughs at but should',
  'Building a tube amp with hand tools',
  'A town with 40 people and one very good bakery',
  'Why this bug only happens on Tuesdays',
  'Ranking every soundtrack from this year',
  'The setup that finally fixed my sleep schedule',
  'We tried to cook without any recipes',
  'Reverse engineering a 1998 arcade board',
  '12 hours in the least visited national park',
  'Marathon week: everything I wish I knew earlier',
  'A joke that took three years to land',
  'Soldering my first mechanical keyboard',
  'The neighborhood nobody puts on postcards',
];

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function formatViews(n) {
  if (n >= 1e6) return (n / 1e6).toFixed(n % 1e6 === 0 ? 0 : 1) + 'M views';
  if (n >= 1e3) return (n / 1e3).toFixed(n % 1e3 === 0 ? 0 : 1) + 'K views';
  return n + ' views';
}

function formatAge() {
  const options = ['3 hours ago', '1 day ago', '4 days ago', '2 weeks ago', '1 month ago', '3 months ago', '1 year ago'];
  return options[randomBetween(0, options.length - 1)];
}

function formatDuration() {
  const m = randomBetween(1, 24);
  const s = randomBetween(0, 59);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

const VIDEOS = TITLES.map((title, i) => {
  const channel = CHANNELS[i % CHANNELS.length];
  const category = CATEGORIES[i % CATEGORIES.length];
  return {
    id: 'v' + i,
    title,
    channel: channel.name,
    channelSeed: channel.seed,
    category,
    views: randomBetween(800, 4200000),
    age: formatAge(),
    duration: formatDuration(),
    thumbSeed: 'thumb' + i,
    description: `${title}. Filmed and edited by ${channel.name}. This is placeholder description text for a demo video used in the TubeClone sample app — no real media is attached.`,
  };
});
