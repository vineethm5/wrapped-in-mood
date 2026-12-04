/**
 * The catalogue. Edit names, prices and descriptions here.
 *
 *  id        unique, used in the URL-free cart and by moods.js `picks`
 *  category  one of the ids in CATEGORIES (site.js)
 *  price/was price in rupees; `was` shows a struck-through old price (optional)
 *  delivery  'today' | 'midnight' | 'tomorrow'
 *  tint      background colour behind the product picture
 *  photo     PUT YOUR REAL PHOTO HERE, e.g. '/products/bloom.jpg'
 *            (drop the file in public/products/). While it's null, or if the
 *            file is missing, the hand-drawn illustration is shown instead.
 *  art/look  which illustration to draw and its colours (see lib/art.js)
 *  forWho    which "Gifts for everyone" groups it appears in
 *
 * All products and prices below are SAMPLES. Replace them with your own.
 */
export const PRODUCTS = [
  { id: 'bloom', name: 'The Forever Bloom Hamper', desc: 'Blush roses, Belgian chocolates, a fig candle and a handwritten note.', category: 'hampers', price: 2499, was: 2899, delivery: 'today', tint: '#F3E3DC', photo: null, art: 'basket', look: { f1: '#F4B6B0', f2: '#C44D56', rib: '#C44D56' }, forWho: ['her', 'mom'] },
  { id: 'reserve', name: "The Gentleman's Reserve", desc: 'Cold brew kit, dark chocolate, beard oil and a leather card holder.', category: 'hampers', price: 3299, delivery: 'tomorrow', tint: '#E1E8CF', photo: null, art: 'basket', look: { f1: '#E9E4D3', f2: '#7A4A28', f3: '#DDE7A6', bottle: '#3A2416', box: '#2F4419', rib: '#7A4A28' }, forWho: ['him', 'dad'] },
  { id: 'sorry', name: 'Sorry, Softly', desc: 'White lilies, sea-salt caramels and a note that starts the conversation.', category: 'hampers', price: 1899, delivery: 'today', tint: '#ECEFE0', photo: null, art: 'basket', look: { f1: '#FFFFFF', f2: '#E8C9D8', f3: '#F4E3B5', rib: '#8DA65A' }, forWho: ['her', 'him', 'friend'] },
  { id: 'morning', name: 'Avocado Morning Basket', desc: 'Sourdough, avocado honey, single-origin coffee and fresh blooms.', category: 'hampers', price: 2199, delivery: 'today', tint: '#E6EDC4', photo: null, art: 'basket', look: { f1: '#F2C14E', f2: '#E7864C', f3: '#FFFFFF', bottle: '#7A4A28', rib: '#2F4419' }, forWho: ['her', 'friend', 'colleague', 'mom'] },
  { id: 'peony', name: 'Blush Peony Bouquet', desc: 'Twelve peonies hand-tied in linen paper.', category: 'flowers', price: 1399, was: 1599, delivery: 'midnight', tint: '#F5E6E3', photo: null, art: 'bouquet', look: { c1: '#F4B6B0', c2: '#F9D3CC', paper: '#E9DCC2', rib: '#7A4A28' }, forWho: ['her', 'mom'] },
  { id: 'roses', name: 'Twelve Red Roses', desc: 'Long-stem roses, deep red, wrapped in kraft.', category: 'flowers', price: 999, delivery: 'today', tint: '#F1E2DD', photo: null, art: 'bouquet', look: { roses: true, c1: '#B8323F', c2: '#7E1F2A', paper: '#C9A97A', rib: '#2F4419' }, forWho: ['her'] },
  { id: 'sun', name: 'Sunlit Gerberas', desc: 'Yellow and orange gerberas for a bright desk.', category: 'flowers', price: 849, delivery: 'today', tint: '#F5EBCF', photo: null, art: 'bouquet', look: { c1: '#F2C14E', c2: '#E7864C', paper: '#DDE7A6', rib: '#2F4419' }, forWho: ['friend', 'colleague', 'mom'] },
  { id: 'pistachio', name: 'Pistachio Rose Cake', desc: 'Half-kilo pistachio sponge with rose cream.', category: 'cakes', price: 849, delivery: 'today', tint: '#E7EDC9', photo: null, art: 'cake', look: { c1: '#C9D88A', c2: '#DDE7A6', ic: '#F7EFE6', dot: '#E79AA0' }, forWho: ['her', 'friend', 'mom'] },
  { id: 'truffle', name: 'Dark Truffle Cake', desc: 'Seventy-percent chocolate ganache, one kilo.', category: 'cakes', price: 899, delivery: 'midnight', tint: '#EADFD4', photo: null, art: 'cake', look: { c1: '#5A3220', c2: '#6E4028', ic: '#3A2416', dot: '#C9A06A' }, forWho: ['him', 'dad', 'friend'] },
  { id: 'cocoa', name: 'Midnight Cocoa Box', desc: 'Sixteen hand-rolled truffles in four flavours.', category: 'chocolates', price: 1149, delivery: 'midnight', tint: '#EFE4D6', photo: null, art: 'choco', look: { lid: '#2F4419', rib: '#C9A06A' }, forWho: ['her', 'him', 'colleague'] },
  { id: 'jade', name: 'Lucky Jade Plant', desc: 'A slow-growing jade in a glazed stoneware pot.', category: 'plants', price: 749, delivery: 'tomorrow', tint: '#E3EBD6', photo: null, art: 'plant', look: { pot: '#C98E5E', rim: '#B07A4E' }, forWho: ['him', 'colleague', 'dad'] },
  { id: 'snake', name: 'Snake Plant, Stoneware', desc: 'Easy-care and air-purifying, in a matte cream pot.', category: 'plants', price: 1099, delivery: 'tomorrow', tint: '#E8EDDA', photo: null, art: 'plant', look: { snake: true, pot: '#EDE6D3', rim: '#DCD3BC' }, forWho: ['him', 'friend', 'colleague'] },
  { id: 'candles', name: 'Name-Etched Candle Duo', desc: 'Two soy candles with your initials and a date.', category: 'personalised', price: 1299, delivery: 'tomorrow', tint: '#F1EBDD', photo: null, art: 'candle', look: { band: '#2F4419' }, forWho: ['her', 'him', 'friend'] },
];

export const getProduct = (id) => PRODUCTS.find((p) => p.id === id);
