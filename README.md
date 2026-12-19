# Zotaf Investments Limited — Website

A static marketing site: plain HTML, CSS and JavaScript, no build step, no backend.
Orders are sent as a pre-written WhatsApp message — there is no online payment.

## Running it locally

Just double-click `index.html`, or open it directly in a browser. No server, no install, no build.

## How to change prices or the WhatsApp number

Everything editable lives in **`js/data.js`**. Open it in any text editor.

**To change a price:** find the product in the `products` array and edit its `price` field.
Prices are rendered everywhere (ticker, price board, product cards, cart) straight from this
file — you never need to touch the HTML.

```js
{
  id: "pms",
  name: "Premium Motor Spirit (PMS)",
  price: 1055,       // <-- edit this
  currency: "NGN",
  unit: "litre",
  ...
}
```

Also update `lastUpdated` (an ISO date, e.g. `"2026-12-20"`) whenever you refresh prices — it
drives the "Prices updated …" stamp on the price board.

**To change the WhatsApp number:** edit the `whatsappNumber` field near the top of
`js/data.js`. Use the full international number with country code, no `+`, no spaces, no
leading zero:

```js
whatsappNumber: "2348012345678",
```

**To change phone / email / address:** edit `phone`, `email`, `address` in the same file.

## Deploying to Netlify

1. Create a free account at netlify.com if you don't have one.
2. Drag-and-drop the whole project folder (the one containing `index.html`) onto the
   Netlify "Sites" dashboard — that's it, no build command and no publish directory needed
   (leave both blank, or set the publish directory to `.`).
3. Alternatively, push this folder to a GitHub repo and use "Import an existing project" in
   Netlify, pointing the publish directory at the repo root.
4. Netlify gives you a live URL immediately. You can attach a custom domain under
   Site settings → Domain management.

Deploying to Vercel works the same way: `vercel` CLI or drag-and-drop import, with no
framework preset and no build command — it's a static site.

## Confirmed so far

These are real, not placeholders:

- **Company name**: Zotaf Investments Limited (matches the CAC certificate)
- **CAC registration**: RC 1321135 — shown on the live site in the "Why Zotaf" section
- **Phone**: +234 802 319 3285 — used for the Contact section's phone link
- **WhatsApp number**: 2348023193285 — this is the number that actually receives order
  requests sent from the site (`js/data.js` → `whatsappNumber`)
- **Office address**: No. 3B Folashade Idewu Close, Magodo Phase II, Lagos (a director's
  address from the CAC filings — confirm this is what you want customers to see; it drives
  both the Contact section text and the embedded map)

## Still placeholder — intentionally hidden, not shown on the page

Rather than show fake data to visitors, these are left out of the page entirely until real
details are available. The data still lives in `js/data.js` so it's easy to switch back on:

- **NMDPRA licence number** (`js/data.js` → `compliance.nmdpraLicence`) — the CAC documents on
  file only cover company registration, not the downstream petroleum licence. The "Why Zotaf"
  section currently shows only the CAC registration row; to add this back, re-add an NMDPRA
  row to the `trust-ledger` in `index.html` (the CAC row there shows the pattern to copy) once
  you have the real licence number.
- **Depot locations** (`js/data.js` → `compliance.depots`) — same situation; add a depot row
  back to the same `trust-ledger` once real depot locations are confirmed.
- **Email address** (`js/data.js` → `email`) — still set to a guessed address
  (`info@zotafinvestment.com`), not a confirmed one. It's still displayed in the Contact
  section since every other contact method needed somewhere to live — swap it for the real one.

## Other things to replace before launch

- **LPG unit** (`js/data.js`, product `lpg`) — priced per "MT" with a code comment
  `CONFIRM UNIT WITH CLIENT, likely per kg`. Confirm the correct unit with the client before
  launch; the displayed unit and price are directly linked.
- **Map embed** (Contact section) — now a live Google Maps embed built from `CONFIG.address`,
  so it updates automatically whenever the address changes in `js/data.js`.
- **Logo mark** — the header/footer use a simple inline SVG flame-drop mark as a placeholder
  logo. Swap in the real Zotaf logo (as inline SVG or an `<img>`) if one exists.
- **Background photos** — the hero, the "Moving fuel and gas safely" image band, and the "How
  it works" section use free Unsplash photos hotlinked via `images.unsplash.com` (set in
  `css/styles.css`). This means the site needs an internet connection to show them (they won't
  load if `index.html` is opened fully offline), and they are generic industrial stock photos,
  not real photos of Zotaf's own operations. Swap the `url(...)` values in `css/styles.css` for
  real company photography when available — search for `images.unsplash.com` in that file to
  find all three.

Everything else (copy, layout, product descriptions) is production-ready as written, but it's
worth a final read-through since this is a first draft of the marketing copy.
