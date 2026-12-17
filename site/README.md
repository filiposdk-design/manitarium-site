# Manitarium — website

A static brand site with two pages. Checkout stays on the existing Shopify store (manitariumshop.com).

```
site/
├── index.html            Αρχική (homepage)
├── epaggelmaties.html    Για επαγγελματίες (wholesale)
└── assets/
    ├── css/styles.css    Design system + components
    └── js/main.js        Menu, reveals, accordion, delivery rings, wholesale form
```

No build step. Open `index.html` locally or upload the `site/` folder to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages).
External dependencies: Google Fonts (Noto Serif + Inter, the same families as the e-shop, both with Greek) and Lucide icons (pinned 0.469.0).

**Visual identity matches the Shopify e-shop:** the same cream/espresso/forest/earth palette, fonts, rounded buttons and round logo. The logo, hero photo and product packshots load from the store's own Shopify CDN. Before launch, download them into `assets/img/` and update the `src` paths, so the site doesn't break if an image is replaced in Shopify.

---

## 1. Replacing the photo blocks

Every image slot is a temporary block that shows its photo brief. To swap one in:

```html
<!-- before -->
<figure class="media ratio-4x5">
  <div class="ph" role="img" aria-label="…">…</div>
</figure>

<!-- after -->
<figure class="media ratio-4x5">
  <img src="assets/img/story-portrait.webp" alt="Same text as the old aria-label" loading="lazy" width="1200" height="1500">
</figure>
```

- Keep the `figure` and its ratio class; the image crops to fit.
- Use `loading="lazy"` on everything **except** the hero image.
- Export WebP or AVIF, about 1600 px on the long side, ≤ 250 KB.

## 2. Wholesale form

In `assets/js/main.js`, at the top:

```js
const CONFIG = { web3formsKey: "", ... }
```

- **Empty (current):** submitting opens the visitor's email app with the request pre-filled to manitarium.shop@gmail.com.
- **With a key:** create a free access key at web3forms.com using manitarium.shop@gmail.com and paste it in. Requests then arrive by email directly, without leaving the page.

## 3. Newsletter

The footer form posts to Shopify's own customer signup (`/contact`, tag `newsletter`), so subscribers land in Shopify → Customers, the same list as the current store footer.

## 4. Seasonal tile

The "Τωρα στην εποχη τους" tile on the homepage links to fresh mushrooms. Update its photo, text and link each season.

---

## Launch checklist (client confirmations)

Content intentionally **left out** until confirmed. Nothing is invented on the site.

- [ ] Real photos (hero, owner portrait, shop, foraging, process, dishes)
- [ ] Logo file (SVG). The current header uses a typographic wordmark.
- [ ] Opening hours, to add to the footer and the delivery section
- [ ] Viber/WhatsApp on 694 228 6959? If yes, the mobile call button can become Viber.
- [ ] Customer reviews (Google/Facebook): add the reviews section (Phase 3 copy §8)
- [ ] Wholesale client names/quotes, for the proof section
- [ ] Certification issuer, to name it in the credentials
- [ ] Freshness guarantee: if accepted, add it (Phase 3 copy §11)
- [ ] Payment methods listed explicitly in the FAQ
- [ ] Wholesale terms: minimum order, delivery area, response time, samples
- [ ] Truffles still sold? If yes, add a tile and a calendar row.
- [ ] Seasonal calendar months checked by the client
- [ ] "Πάνω από 20 είδη" confirmed
- [ ] Name for the story quote (currently "Η ομάδα του Manitarium")
- [ ] Restyle the Shopify theme (fonts, colours, wordmark) to match
