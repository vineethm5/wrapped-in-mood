/**
 * The moods / occasions shown on Step 3.
 * `tone` is passed to the AI so each message lands in the right register.
 * Plain JS (no JSX) so the server can import it too.
 */
// `swatch` colours the dot on each mood button.
// `picks` says which product (id from products.js) the mood finder suggests, per recipient.
export const MOODS = [
  { id: 'anniversary', label: 'Anniversary', sub: 'Another year of us', tone: 'deeply romantic, nostalgic, devoted', swatch: '#E79AA0', picks: { her: 'bloom', him: 'reserve' } },
  { id: 'sorry', label: "I'm Sorry", sub: 'Angry, upset, or making it right', tone: 'sincere, humble, tender apology; no excuses; gently hopeful', swatch: '#B9C98B', picks: { her: 'sorry', him: 'sorry' } },
  { id: 'birthday', label: 'Birthday', sub: 'Their day, their way', tone: 'affectionate, celebratory, a little playful', swatch: '#F2C14E', picks: { her: 'pistachio', him: 'truffle' } },
  { id: 'missingYou', label: 'Missing You', sub: 'Miles apart, close at heart', tone: 'longing, cosy, intimate, hopeful about reunion', swatch: '#A9C3D9', picks: { her: 'peony', him: 'cocoa' } },
  { id: 'justBecause', label: 'Just Because', sub: 'No reason needed', tone: 'spontaneous, sweet, understated', swatch: '#DDE7A6', picks: { her: 'roses', him: 'jade' } },
  { id: 'congrats', label: 'Congratulations', sub: 'A win worth toasting', tone: 'proud, admiring, celebratory', swatch: '#E7864C', picks: { her: 'morning', him: 'reserve' } },
  { id: 'happy', label: 'Celebrating', sub: 'Happy, just because life is good', tone: 'joyful, bubbly, celebratory, warm', swatch: '#F4B6B0', picks: { her: 'morning', him: 'truffle' } },
  { id: 'dateNight', label: 'Date Night', sub: 'An evening for two', tone: 'flirtatious, intimate, inviting, candlelit', swatch: '#C44D56', picks: { her: 'roses', him: 'cocoa' } },
  { id: 'feelBetter', label: 'Feel Better', sub: 'Care, comfort and rest', tone: 'gentle, nurturing, comforting', swatch: '#C9A06A', picks: { her: 'sun', him: 'snake' } },
  { id: 'proposal', label: 'The Big Question', sub: 'A proposal, a promise', tone: 'reverent, hopeful, life-changing romance', swatch: '#7A4A28', picks: { her: 'bloom', him: 'candles' } },
];

export const RECIPIENTS = {
  her: { id: 'her', label: 'For Her', pronoun: 'her', blurb: 'Florals, softness and little luxuries' },
  him: { id: 'him', label: 'For Him', pronoun: 'him', blurb: 'Rich textures, warm notes, quiet indulgence' },
};

export const getMood = (id) => MOODS.find((m) => m.id === id);
