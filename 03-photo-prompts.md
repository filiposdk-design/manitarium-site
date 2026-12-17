# MANITARIUM — Gemini photo prompts

Prompts for the empty photo slots on the site. Each one is written to match the e-shop's hero photo (dark, moody, earthy) and to avoid the usual "AI look".

---

## 0. Before you start

**Do NOT generate these. They must be real photos:**
- **The owner portrait** (story section). The text presents real people. A generated face would be presented to customers as the owners, which is misleading.
- **The shop interior or counter.** Customers will visit Βυζαντίου 28 and should see the real place.
- **Anything with a Manitarium label or packaging.** The e-shop already has real packshots.

**Use the e-shop's hero photo as a style reference.** Save it from
`https://www.manitariumshop.com/cdn/shop/files/image.png?width=1600`
and attach it to every prompt, with this line at the start:
> Match the lighting, colour grade and mood of the attached reference photo, but create a new scene.

This is the single biggest factor in making all the photos look like one shoot.

**Generate 4 versions per prompt and pick one.** If none is right, edit by conversation ("keep everything, but…") instead of starting over.

---

## 1. Style block (paste at the end of EVERY prompt)

```
Photographed on a full-frame camera with a 50mm lens at f/2.8, natural light from one side, low-key and moody. Deep espresso-brown and forest-green shadows, warm cream highlights, muted earthy colours like an editorial food magazine. Real, slightly worn textures: matte ceramics, old wood, linen, dark slate. Imperfect real-world details: crumbs, soil, uneven arrangement, nothing perfectly symmetrical or centred. Subtle film grain, gentle natural vignette. No text, no logos, no labels, no watermarks, no people's faces.
```

**Words to never use** (they trigger the glossy AI look): *hyperrealistic, ultra-detailed, 8K, masterpiece, perfect, stunning, cinematic, award-winning, HDR, vibrant.*

---

## 2. The prompts

### Homepage: "Πώς φτάνουν σε εσάς" (4 steps), ratio **4:5 portrait**

**01: Συλλογή** · file: `step-1-syllogi.webp`
```
A candid close-up of one hand cutting a wild porcini mushroom (Boletus edulis) at the base of its thick stem with a small wooden-handled folding knife, on a mossy forest floor in a Greek mountain pine forest in autumn. Brown cap slightly dirty and uneven, damp soil, pine needles and a few fallen leaves around it. The rim of a woven chestnut basket enters the top of the frame. Only one hand and the cuff of a worn wool jacket are visible. Soft overcast light filtering through the trees, shot from slightly above, subject off-centre.
```
+ style block. ⚠ Check the hand: five fingers, a natural grip on the knife.

**02: Καλλιέργεια** · file: `step-2-kalliergeia.webp`
```
Clusters of fresh grey oyster mushrooms (Pleurotus ostreatus) growing out of the sides of round plastic substrate bags hanging in a simple, slightly messy indoor grow room. The nearest cluster is sharp, more bags soft and blurred behind. Humid air, condensation droplets on the plastic, a few small misshapen mushrooms among the clusters, a concrete floor visible at the bottom. Mixed light: cool overhead light plus warm light from an open doorway on one side.
```
+ style block.

**03: Διαλογή & αποξήρανση** · file: `step-3-apoxiransi.webp`
```
Thin slices of dried porcini mushroom spread unevenly on an old wooden drying tray with a fine mesh screen. Slices cream to tan in the middle with darker brown edges, wrinkled and curled, different sizes, some broken pieces and crumbs. Seen from directly above; part of the tray runs out of the frame onto a dark wooden table.
```
+ style block.

**04: Παράδοση** · file: `step-4-paradosi.webp`
```
A plain brown kraft paper bag, folded over at the top and slightly creased, sitting on a rustic wooden kitchen counter. A few fresh shiitake and king oyster mushrooms spill out of the open side of the bag. Beside it a set of house keys and a small bunch of fresh thyme. Morning light from a window, the kitchen behind softly out of focus.
```
+ style block. (Generic on purpose: it reads as "arrived at your home", not as a fake photo of the shop.)

---

### Homepage: "Σκόνες" tile, ratio **4:3 landscape** · file: `skones.webp`
```
A small handmade matte ceramic bowl filled with fine light-brown mushroom powder, a wooden spoon resting in it, a little powder spilled on a dark slate surface. Two or three whole dried shiitake caps and a small pine sprig beside the bowl. Shot from a 45-degree angle, shallow depth of field, background falling into darkness.
```
+ style block.

---

### Homepage: "Στην κουζίνα" (3 recipe cards), ratio **3:2 landscape**

**Shiitake στο τηγάνι** · file: `cook-shiitake.webp`
```
Overhead photo of a thick slice of toasted sourdough topped with pan-seared shiitake mushrooms, glossy with butter, thin garlic slivers and flaky salt, on a dark matte ceramic plate. The shiitake have brown caps with fine pale cracks, browned uneven edges, and pale gills visible on a few flipped pieces. Crumbs on the wooden table, a butter knife partly in frame, half a coffee cup cut off by the edge of the frame.
```
+ style block.

**Ριζότο με porcini** · file: `cook-risotto.webp`
```
A wide shallow bowl of creamy porcini risotto seen from a 45-degree angle, grated cheese melting on top, pieces of rehydrated porcini visible, a spoon already dug in as if someone started eating. Next to it a small glass bowl of dark brown mushroom soaking liquid and a few dried porcini slices on a crumpled linen napkin.
```
+ style block.

**King Oyster «σαν χτένια»** · file: `cook-king-oyster.webp`
```
Thick rounds cut from king oyster mushroom stems, scored in a crosshatch pattern and seared deep golden brown, served like scallops on a pale stoneware plate with a little brown butter and soy glaze and a few snipped chives. Low 30-degree angle, close-up; one piece cut in half shows the dense white interior.
```
+ style block.

---

### Homepage: wholesale band (dark section), ratio **4:5 portrait** · file: `b2b-chef.webp`
```
Candid documentary photo in a working restaurant kitchen: a chef's hands plating seared mixed mushrooms (king oyster, shiitake, golden oyster) onto a dark stoneware plate with tweezers at the pass. Stainless-steel counter with a few drips and herb leaves, order tickets on a rail softly blurred behind, warm heat-lamp light from above. Only hands, forearms and a dark apron are visible, no face. Slight motion blur in the background.
```
+ style block. ⚠ Check both hands and the tweezers.

---

### Homepage: final CTA, ratio **4:5 portrait** · file: `final-kalathi.webp`
```
A woven chestnut basket full of mixed fresh mushrooms (shiitake, golden oyster, king oyster and a few chanterelles) on an old wooden table against a very dark background. Pine sprigs and a little loose soil around the base of the basket. One soft light from the side, deep shadows, the same mood as the reference photo.
```
+ style block.

---

## 3. How to spot (and fix) the AI look

Reject or edit an image if you see:

| Problem | Fix by asking Gemini |
|---|---|
| Mushrooms with wrong anatomy (gills on top, fused or melted stems, all identical) | "Make the mushrooms botanically accurate, each one a slightly different size and shape." |
| Extra or bent fingers, plastic-looking skin | "Fix the hand: five natural fingers, real skin texture with small wrinkles." Or crop the hand out. |
| Everything too clean, glossy or symmetrical | "Make it less polished: add crumbs, a stain on the linen, an off-centre composition." |
| Glowing, over-saturated colours | "Lower the saturation, make the light softer and darker, like an overcast day." |
| Smeared text on objects | "Remove all text and markings from every object." |
| Background melting into mush | "Make the background a real, softly out-of-focus kitchen/forest." |

## 4. Finishing (2 minutes per photo, any phone editor or Lightroom)

1. **Crop** to the slot's ratio, slightly off-centre.
2. **Grain:** add a little (10–15). Generated images are too smooth.
3. **Saturation** −5 to −10, **highlights** slightly down. This matches the hero.
4. **Export** WebP, 1600 px on the long side, ≤ 250 KB, using the file names above.
5. Put them in `site/assets/img/` and tell Claude, who will wire them in (the alt texts are already written).

## 5. Honesty notes

- Gemini adds an invisible SynthID watermark to its images, and some plans also add a visible one. Check your plan before publishing.
- These are illustrative mood and food photos, which is normal for a food site. Don't show species the shop doesn't sell, and swap in real photos of the shop's own produce whenever she has them.
