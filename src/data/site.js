/**
 * Site-wide settings: brand, contact details, delivery rules and menus.
 * Contact details below are SAMPLES. Replace them with your own.
 */
export const BRAND = {
  name: 'Wrapped in Mood',
  tagline: 'Gifts that say what you feel.',
  email: 'hellowrappedinmood@gmail.com',
  phone: '+91 9740735798',
  phone1: '+91 9590732500',
  whatsapp: 'https://wa.me/919740735798',
  // address: 'Studio 4, Jubilee Hills, Hyderabad',
  instagram: 'https://www.instagram.com/wrapped_in_mood',
  // pinterest: 'https://pinterest.com/',
  supportHours: '9 AM–10 PM',
  // Optional real photo for the hero, e.g. '/hero.jpg' in public/. null = drawn scene.
  heroPhoto: null,
};

/**
 * Where customers pay. Put YOUR UPI ID in `upiId` (the one in your UPI app,
 * e.g. 'yourname@okhdfcbank'). Leave it '' and checkout shows
 * "payments aren't switched on yet" instead of a QR code.
 * Orders arrive as a WhatsApp message on BRAND.whatsapp.
 */
export const PAYMENT = {
  upiId: 'vineeth.apple5-2@okaxis',
  payeeName: 'Wrapped in Mood', // shown to the customer inside their UPI app
};

/** Orders placed before this hour (24h clock, customer's local time) go out same day. */
export const SAME_DAY_CUTOFF_HOUR = 16;

export const CATEGORIES = [
  { id: 'all', label: 'All gifts' },
  { id: 'today', label: 'Same day' },
  { id: 'hampers', label: 'Hampers' },
  { id: 'flowers', label: 'Flowers' },
  { id: 'cakes', label: 'Cakes' },
  { id: 'chocolates', label: 'Chocolates' },
  { id: 'plants', label: 'Plants' },
  { id: 'personalised', label: 'Personalised' },
];

/** Which product's picture represents each category tile. */
export const CATEGORY_TILES = [
  { id: 'hampers', label: 'Hampers', product: 'bloom' },
  { id: 'flowers', label: 'Flowers', product: 'peony' },
  { id: 'cakes', label: 'Cakes', product: 'pistachio' },
  { id: 'chocolates', label: 'Chocolates', product: 'cocoa' },
  { id: 'plants', label: 'Plants', product: 'jade' },
  { id: 'personalised', label: 'Personalised', product: 'candles' },
];

export const WHO = [
  { id: 'her', label: 'For her' },
  { id: 'him', label: 'For him' },
  { id: 'mom', label: 'For mom' },
  { id: 'dad', label: 'For dad' },
  { id: 'friend', label: 'For a friend' },
  { id: 'colleague', label: 'For a colleague' },
];

export const DELIVERY_LABEL = {
  today: 'Arrives today',
  midnight: 'Midnight delivery',
  tomorrow: 'From tomorrow',
};

export const DELIVERY_SLOTS = [
  { id: 'today', label: 'Today', note: 'by 9 PM' },
  { id: 'midnight', label: 'Midnight', note: '11–11:59 PM' },
  { id: 'tomorrow', label: 'Tomorrow', note: 'pick a slot' },
];

export const FAQS = [
  ['Can I add my own message?', 'Yes. Every order has a card, and we write your message by hand. You can also use the mood finder to draft one and edit it at checkout.'],
  ['How does same-day delivery work?', 'Orders placed before 4 PM are delivered by 9 PM the same day in serviceable pincodes. Check yours from "Deliver to" at the top.'],
  ['Can I keep the gift a surprise?', "Always. The recipient's box never shows a price, and we only call them if the address can't be found."],
  ["What if they're not home?", 'Our partner calls the number you give us and tries again within the slot. Fresh flowers and cakes are left with a neighbour or security only with your OK.'],
  ['Do you do corporate gifting?', 'Yes, from 10 hampers up, with your logo on the ribbon and card. Write to us for a quote.'],
];
