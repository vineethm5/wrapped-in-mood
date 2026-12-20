# Wrapped in Mood · gift shop website

A one-page gift shop built with React, Tailwind CSS and a small Node server.
Avocado palette, hand-drawn product pictures (until you add photos), and a
**shop-by-mood finder** that writes the gift-card note with AI.

---

## 1. Run it on your computer

You need **Node.js 18 or newer** (https://nodejs.org, pick "LTS").

```bash
cd wrapped-in-mood
npm install          # first time only
npm run dev          # starts the website + the AI server together
```

Open **http://localhost:5173**. Edits to the code show up instantly.

To run the finished, production version:

```bash
npm run build        # makes the optimised site in /dist
npm start            # serves the site AND the AI at http://localhost:8787
```

The site works without an AI key: the mood finder then uses the hand-written
messages in `src/data/fallbackMessages.js`.

---

## 2. Turn on the AI card messages (.env setup)

The AI key lives only on the server, never in the browser.

1. Copy the example file:
   ```bash
   cp .env.example .env
   ```
2. Open `.env` and fill in **one** provider:
   - **Anthropic (Claude)**: create a key at https://console.anthropic.com/settings/keys
     ```
     AI_PROVIDER=anthropic
     ANTHROPIC_API_KEY=sk-ant-...
     ```
   - **OpenAI**: create a key at https://platform.openai.com/api-keys
     ```
     AI_PROVIDER=openai
     OPENAI_API_KEY=sk-...
     ```
3. Restart `npm run dev`. The terminal should say `key found`.

`.env` is git-ignored, so never commit it or share it.
To save API costs while you change the design, add `VITE_ENABLE_AI=false` to `.env`
and the site will use only the backup messages.

**How it works:** `src/lib/generateMessage.js` → `POST /api/message` →
`server/index.js` calls Claude or OpenAI with the brand voice prompt. If the call
fails, is slow (9 s) or there's no key, a backup message is used. The server also
limits each visitor to 20 messages a minute.

---

## 3. Add your real photos

Every product picture is a drawing until you give it a photo.

1. Put your photos in **`public/products/`** (square, at least 1000 × 1000 px, JPG or WebP, under 300 KB each).
2. In **`src/data/products.js`**, set that product's `photo`, e.g.
   ```js
   photo: '/products/bloom.jpg',
   ```
3. Optional hero photo: put it in `public/` and set `heroPhoto: '/hero.jpg'` in `src/data/site.js`.

If a photo file is missing, the drawing is shown instead, so nothing breaks.

| Product id | Product | Suggested file |
|---|---|---|
| bloom | The Forever Bloom Hamper | `/products/bloom.jpg` |
| reserve | The Gentleman's Reserve | `/products/reserve.jpg` |
| sorry | Sorry, Softly | `/products/sorry.jpg` |
| morning | Avocado Morning Basket | `/products/morning.jpg` |
| peony | Blush Peony Bouquet | `/products/peony.jpg` |
| roses | Twelve Red Roses | `/products/roses.jpg` |
| sun | Sunlit Gerberas | `/products/sun.jpg` |
| pistachio | Pistachio Rose Cake | `/products/pistachio.jpg` |
| truffle | Dark Truffle Cake | `/products/truffle.jpg` |
| cocoa | Midnight Cocoa Box | `/products/cocoa.jpg` |
| jade | Lucky Jade Plant | `/products/jade.jpg` |
| snake | Snake Plant, Stoneware | `/products/snake.jpg` |
| candles | Name-Etched Candle Duo | `/products/candles.jpg` |

---

## 4. What to edit, and where

| To change… | Edit |
|---|---|
| Products, prices, descriptions, delivery type | `src/data/products.js` |
| Phone, email, address, social links, same-day cutoff, menus, FAQs | `src/data/site.js` |
| Moods, and which hamper each mood suggests | `src/data/moods.js` (`picks`) |
| Backup card messages | `src/data/fallbackMessages.js` |
| AI brand voice | `SYSTEM_PROMPT` in `server/index.js` |
| Colours | `src/index.css` (top) and `tailwind.config.js` |

**Everything in the catalogue and contact details is sample content. Replace it before launch.**

---

## 5. Not built yet (on purpose)

- **Payments.** Checkout shows an "online payments aren't switched on yet" notice.
  The hook is `src/lib/checkout.js`. Planned: Razorpay (server creates the order,
  browser opens Razorpay Checkout, server verifies the signature).
- **Pincode check** is a placeholder (any valid pincode is accepted). Replace with your courier's serviceability list in `Header.jsx`.
- **Reminders and newsletter** are saved in the browser / show a thank-you only. Connect to email or WhatsApp later.
- **Orders, accounts and stock** need a database. That comes with payments.

---

## 6. Project map

```
server/index.js            AI endpoint (+ serves the built site in production)
src/App.jsx                page order
src/context/StoreContext   cart, wishlist, pincode, filters, toast
src/components/
  Header.jsx               announcement bar, logo, pincode, search, cart, categories
  Hero.jsx                 hero + same-day countdown
  CategoryTiles.jsx        round category tiles
  MoodFinder.jsx           For her/him + mood → hamper + AI note
  ProductGrid.jsx          filter / sort / search grid + product cards
  Sections.jsx             gifts for everyone, delivery, reminders, trust, FAQ
  Footer.jsx, CartDrawer.jsx, ProductImage.jsx, Icons.jsx
src/lib/
  generateMessage.js       AI call with fallback
  art.js                   hand-drawn product illustrations
  checkout.js              payment hook (not connected)
```

---

## 7. Brand name ideas

| Name | Tagline |
|---|---|
| **Wrapped in Mood** (current) | Gifts that say what you feel. |
| **Feelwrap** | Every feeling, beautifully wrapped. |
| **The Mood Hamper Co.** | Curated for how you feel today. |
| **Sentiment & Co.** | Say it with something you can hold. |

Check that the name and domain are free (and trademarks in India) before you commit.

---

## Going live: Cloudflare Pages + UPI payments

### Payments (manual UPI, no gateway)
1. Open `src/data/site.js` and put your UPI id in `PAYMENT.upiId` (leave `''` to keep checkout switched off).
2. Customers pay by QR / UPI app, enter the 12-digit UPI reference (UTR), and an order message opens in WhatsApp to `BRAND.whatsapp`.
3. **Before dispatching, match the amount and UTR in your own UPI/bank app.** Nothing confirms payments automatically, and screenshots can be faked.

### Hosting on Cloudflare (free)
- The site deploys as a Cloudflare **Worker** (`wrangler.jsonc`): the built site in `dist/` is served as files, and `worker/index.js` answers `/api/message` using the code in `functions/api/message.js`. The Express server in `server/` is now only for working on your own computer.
- Build command `npm run build`, deploy command `npx wrangler deploy` (the defaults).
- In your Worker → Settings → Variables and Secrets add `ANTHROPIC_API_KEY` as a **Secret** (plus `AI_PROVIDER` / `OPENAI_API_KEY`, also as Secrets, if you use OpenAI). Without a key the site just uses its built-in messages.
- Add a rate-limit rule for `/api/message` (Security → WAF → Rate limiting rules) and a monthly spend limit at your AI provider.
- Test locally the Cloudflare way: put keys in a `.dev.vars` file (git-ignored), then `npm run cf:dev`.
