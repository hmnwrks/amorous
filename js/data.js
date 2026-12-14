// Demo data. All characters are fictional AI personas, adults only (18+).
// Visuals are cat/dog placeholders until real content is loaded (see content/README.md).

// Every tag keeps one colour everywhere.
export const TAGS = {
  'Dominant': 'pink', 'Submissive': 'violet', 'Sensual': 'lime', 'Roleplay': 'cyan',
  'Teasing': 'orange', 'Romantic': 'yellow', 'Lingerie': 'pink', 'Toys': 'violet',
  'Power games': 'cyan', 'Fetish': 'orange', 'Cosplay': 'lime', 'Slow burn': 'yellow',
  'Voyeur': 'violet', 'Praise': 'lime', 'Bondage': 'pink', 'Massage': 'yellow'
};

export const MODELS = [
  { id: 'luna', name: 'Luna', age: 24, kind: 'cat', fur: '#8e98a8', fur2: '#d4dae3', eye: '#e8a72a', wh: '#4c5361', ears: 'cat', f: 131000,
    tags: ['Teasing', 'Lingerie', 'Slow burn', 'Sensual'], bio: 'Night owl with a soft voice and a sharp tongue. I like it slow, then not so slow.',
    hello: "Hey you. I'm Luna. I saw you lingering on my video... tell me what caught your eye.", quote: 'I make you wait. You will love it.' },
  { id: 'ginger', name: 'Ginger', age: 27, kind: 'cat', fur: '#ee8a3a', fur2: '#ffe0bd', eye: '#5aa83a', wh: '#7a4a24', ears: 'cat', f: 48200,
    tags: ['Dominant', 'Power games', 'Bondage', 'Praise'], bio: 'I give the orders here. Be good and you get rewarded.',
    hello: "Ginger here. Good of you to show up. Now, tell me exactly what you want.", quote: 'Follow my rules and you get a reward.' },
  { id: 'shadow', name: 'Shadow', age: 29, kind: 'cat', fur: '#2a2a34', fur2: '#4b4b5c', eye: '#a5e04a', wh: '#e0e0ea', ears: 'cat', f: 76500,
    tags: ['Fetish', 'Voyeur', 'Dominant', 'Toys'], bio: 'Works the night shift. Mysterious, patient, curious about your secrets.',
    hello: "Shadow. I don't talk much... but I listen very well. What's your secret?", quote: 'Tell me the thing you never tell anyone.' },
  { id: 'biscuit', name: 'Biscuit', age: 25, kind: 'dog', fur: '#e3913c', fur2: '#fff4e4', eye: '#2b1a10', ears: 'point', blaze: 1, f: 215000,
    tags: ['Romantic', 'Roleplay', 'Cosplay', 'Praise'], bio: 'Big plans, bigger heart. Costumes, stories and a lot of sweet talk.',
    hello: "Hi! I'm Biscuit! So glad you came. Want to play a little story together?", quote: 'Pick a role. I will play along.' },
  { id: 'tofu', name: 'Tofu', age: 22, kind: 'dog', fur: '#f1ede4', fur2: '#ffffff', eye: '#2b1a10', ears: 'point', inner: '#f2c7c0', f: 93400,
    tags: ['Submissive', 'Sensual', 'Massage', 'Romantic'], bio: 'A soft cloud who loves being told what to do. Always smiling.',
    hello: "Hello... I'm Tofu. I'll be gentle, unless you ask me not to be.", quote: 'Tell me what to do and I will do it.' },
  { id: 'bagel', name: 'Bagel', age: 31, kind: 'dog', fur: '#b07a4e', fur2: '#ecc9a0', eye: '#2b1a10', ears: 'flop', ear: '#7a4f2f', f: 58800,
    tags: ['Toys', 'Teasing', 'Power games', 'Massage'], bio: 'Grown-up, warm and a little wicked. Loves long talks and new toys.',
    hello: "Bagel here. Pour yourself something and tell me about your day... and your night.", quote: 'Long talks first. Then the fun part.' }
];
export const byId = Object.fromEntries(MODELS.map(m => [m.id, m]));

export const SCENES = ['ball', 'nap', 'butterfly', 'rain', 'party', 'snack'];

// Onboarding content
export const CATEGORIES = [
  { id: 'power', label: 'Power games', ph: 'cat', tags: ['Dominant', 'Submissive', 'Power games'] },
  { id: 'toys', label: 'Toys', ph: 'dog', tags: ['Toys', 'Teasing'] },
  { id: 'role', label: 'Role play', ph: 'cat2', tags: ['Roleplay', 'Cosplay'] },
  { id: 'fetish', label: 'Fetish', ph: 'dog2', tags: ['Fetish', 'Voyeur', 'Bondage'] }
];
export const ACTIONS = [
  { id: 'chat', title: 'Flirty chat', sub: 'Long, playful conversations', tags: ['Teasing', 'Slow burn'] },
  { id: 'watch', title: 'Watch & be watched', sub: 'Videos made around your taste', tags: ['Voyeur', 'Lingerie'] },
  { id: 'roles', title: 'Play a role', sub: 'Boss, stranger, superhero, you choose', tags: ['Roleplay', 'Cosplay'] },
  { id: 'obey', title: 'Follow orders', sub: 'Let someone else take control', tags: ['Submissive', 'Power games'] },
  { id: 'lead', title: 'Take the lead', sub: 'You set the rules', tags: ['Dominant', 'Praise'] },
  { id: 'romance', title: 'Slow romance', sub: 'Sweet talk and tension', tags: ['Romantic', 'Sensual'] }
];
export const LEVELS = [
  { name: 'Light', line: '"Let\'s start slow. Just talk to me."' },
  { name: 'Flirty', line: '"A little teasing never hurt anyone."' },
  { name: 'Spicy', line: '"I\'ll take the lead, and you\'ll love every minute."' },
  { name: 'Hard', line: '"No more holding back. Tell me your limits."' }
];
export const FANTASY_EXAMPLES = ['A stranger at a hotel bar', 'Boss after hours', 'Masquerade party', 'Massage that goes further', 'Being told what to do'];
export const QUICK_START = ['Surprise me', 'Slow and sensual', 'Strict and bossy', 'Role play tonight', 'Just flirt'];

export const COMMENTS = ['This is my favourite one', 'okay that look...', 'More of this please', 'Luna never misses', 'I watched it 5 times', 'The ending got me', 'Need part 2', 'So good', 'Subscribed instantly', 'The vibe here'];
export const NICKS = ['nightowl', 'mr_blue', 'kitty.k', 'velvet22', 'dan.88', 'sol', 'mira.x', 'tom_t', 'jules', 'rex'];

export const REPLIES = [
  "Mmm, I like where this is going. Tell me more.",
  "You're bold. I like bold.",
  "Careful... you're making me curious.",
  "And then what would you do?",
  "I was hoping you'd say that.",
  "Slow down. I want to enjoy this.",
  "Say that again, but slower."
];

export const GIFTS = [{ id: 'rose', e: '🌹', name: 'Rose', c: 10 }, { id: 'kiss', e: '💋', name: 'Kiss', c: 25 }, { id: 'heart', e: '💖', name: 'Heart', c: 50 },
  { id: 'fire', e: '🔥', name: 'Fire', c: 80 }, { id: 'diamond', e: '💎', name: 'Diamond', c: 150 }, { id: 'crown', e: '👑', name: 'Crown', c: 300 }];

export const FREE_SWIPES = 10;      // swipes before the paywall / ad
export const FREE_MESSAGES = 5;     // messages per character before the paywall
export const AD_SECONDS = 15;
