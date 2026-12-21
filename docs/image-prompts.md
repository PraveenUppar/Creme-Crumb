# Crème & Crumb: Image & Video Prompt Pack

For Gemini **Nano Banana** (images) and **Veo** (videos, if your quota allows).
Save each result with the **exact filename** given, in the matching folder inside `assets-original/images/` (wherever this guide says `public/images/`), then run `npm run images`. That makes the small web versions the site uses.

---

## 0. How to use this pack

1. Start **one** Gemini chat per category (cakes, pastries…). Generate the first image, and if you like it, say *"Keep exactly this lighting, backdrop, camera angle and colour grade for the next images"*. Nano Banana keeps style much better inside one conversation.
2. Paste the **Master Style Block** first, then the **Subject** line.
3. Always state the **aspect ratio** at the end. If the ratio comes out wrong, say *"Recompose to 4:5 portrait, same image"*.
4. Generate 2–4 variations and keep the best. Reject anything with: plastic-looking icing, melted or odd shapes, extra forks or hands, text or letters on cakes, or oversaturated colours.
5. Delivery format: **PNG or JPG at the highest resolution**. I'll convert to WebP/AVIF and resize.
6. Watermark: if the Gemini app adds a visible sparkle, try **Google AI Studio** (aistudio.google.com), which is usually cleaner.
7. Cut-outs (transparent PNGs, marked ✂️ below): generate on the plain cream backdrop, then remove the background with Photoroom (free tier), remove.bg, or ask me to run `rembg` locally.

---

## 1. Master Style Block (paste before EVERY image)

```
Premium artisanal patisserie product photography for a luxury bakery brand called "Crème & Crumb".
Lighting: soft diffused natural window light from the upper left, gentle wraparound fill, soft realistic shadows, no harsh highlights.
Camera: full-frame, 85mm lens, f/2.8, shallow depth of field, tack-sharp focus on the hero subject, creamy bokeh background.
Backdrop & surface: seamless warm cream backdrop (#FBF6F0) with a very subtle linen texture; pale travertine or cream marble surface.
Colour grade: warm, airy, soft and slightly desaturated, editorial film look. Accent colours only from this palette: raspberry red (#B8475A), dusty rose pink (#E8C4BE), pistachio green (#B7C9A0), soft antique gold (#C9A26B), cocoa brown (#3B2A24).
Styling: minimal and elegant, generous negative space, a few natural props only (fresh berries, rose petals, crushed pistachios, a vintage gold fork, a cream linen napkin). Realistic textures: visible crumb, glossy glaze, piped buttercream detail, flaky laminated layers.
Strictly: no text, no letters, no logos, no writing on the cake, no people, no hands, no clutter, no plastic look, no oversaturated colours, no cartoon or illustration style.
Mood: luxurious, calm, handcrafted, Instagram-editorial, like a high-end Parisian patisserie catalogue.
```

---

## 2. Hero (`public/images/hero/`)

| File | Ratio | Subject |
|---|---|---|
| `hero-mobile.jpg` | **9:16** | A tall two-tier vanilla cake covered in smooth pale rose buttercream, topped with fresh raspberries, dried rose petals and delicate gold leaf, on a cream ceramic cake stand. Slightly low camera angle so the cake feels grand. Large empty cream space in the **top third** for a headline. |
| `hero-desktop.jpg` | **16:9** | The same cake, placed on the **right third** of the frame, with scattered raspberries and a gold fork on the marble. The **left half** is calm, empty cream backdrop for text. |
| `hero-cake-cutout.png` ✂️ | **1:1** | The same two-tier rose cake, centred, straight-on eye-level view, full cake visible with space around it. Plain cream backdrop (for background removal, used as a floating 3D-tilt element). |

**Extra prompt line for hero shots:** `Cinematic, aspirational, magazine cover quality, extra negative space for typography.`

---

## 3. Categories (`public/images/categories/`): all **1:1**, overhead 90° flat-lay

Add this line: `Top-down flat lay, centred composition, even spacing, the same cream linen backdrop for all.`

| File | Subject |
|---|---|
| `cat-cakes.jpg` | A whole round raspberry cake seen from above, one slice cut out and resting beside it on a small plate. |
| `cat-pastries.jpg` | Three golden butter croissants and two pain au chocolat on a cream linen napkin, a few flakes scattered. |
| `cat-macarons-cupcakes.jpg` | Six pastel macarons (rose, pistachio, vanilla, raspberry) arranged in a gentle arc beside two cupcakes with swirled rose buttercream. |
| `cat-cookies.jpg` | Five thick brown-butter chocolate chunk cookies with sea salt flakes, one broken in half showing a gooey centre. |
| `cat-custom.jpg` | A celebration styling scene: a white fondant mini cake with piped pearl details, surrounded by fresh roses, ribbon and a gold cake topper (blank, no letters). |

---

## 4. Products (`public/images/products/`): all **4:5 portrait**, 3/4 angle (~35° above)

Add this line: `Single product hero shot, 3/4 angle from about 35 degrees above, product centred, filling about 60% of the frame, consistent with previous images.`

### Cakes
| File | Subject |
|---|---|
| `raspberry-rose-velvet.jpg` | A round red velvet cake with smooth dusty-rose buttercream, a crown of fresh raspberries, dried rose petals and tiny gold leaf flakes. One slice cut, showing layers of red sponge, cream and raspberry compote. |
| `belgian-chocolate-truffle.jpg` | A glossy dark chocolate ganache cake with a mirror-shine drip, topped with chocolate shards, cocoa-dusted truffles and a few gold-leaf accents. |
| `pistachio-rose.jpg` | A semi-naked cake with pale pistachio-green buttercream, sides coated in crushed pistachios, topped with pink rose petals and whole pistachios. |
| `strawberry-shortcake.jpg` | A tall Japanese-style strawberry shortcake with white whipped cream, halved strawberries visible in the layers and whole strawberries on top. |
| `lotus-biscoff-cheesecake.jpg` | A creamy baked cheesecake with a caramel Biscoff spread top, crushed caramelised biscuits on the edge and a biscuit crumb base. One slice pulled out. |
| `mango-passionfruit-entremet.jpg` | A modern glossy yellow-orange mirror-glazed entremet dome on a thin biscuit base, topped with a passionfruit half, a mint leaf and a gold dot. |

### Pastries
| File | Subject |
|---|---|
| `butter-croissant.jpg` | One perfectly laminated golden butter croissant with visible flaky layers, a few flakes on the marble. |
| `almond-croissant.jpg` | A twice-baked almond croissant with toasted flaked almonds and a dusting of powdered sugar, cut in half showing frangipane. |
| `pain-au-chocolat.jpg` | Two pain au chocolat, one torn open showing dark chocolate batons and honeycomb layers. |
| `seasonal-fruit-tart.jpg` | A round fruit tart with glossy vanilla custard, topped with strawberries, blueberries, kiwi and raspberries in a neat spiral, light apricot glaze. |
| `cinnamon-roll.jpg` | A large soft cinnamon roll with a cream-cheese glaze dripping down the sides, swirl clearly visible. |

### Small bakes
| File | Subject |
|---|---|
| `macarons-box.jpg` | An open cream gift box (no branding) holding six French macarons in rose, pistachio, vanilla, raspberry, chocolate and salted caramel, with a satin ribbon beside it. |
| `cupcakes-box.jpg` | Six cupcakes in gold paper liners with tall rose and vanilla buttercream swirls, topped with sprinkles and tiny raspberries, in an open cream box. |
| `brown-butter-cookies.jpg` | A stack of four thick brown-butter chocolate chunk cookies with sea salt, the top one broken showing a gooey middle. |

### Custom / celebration
| File | Subject |
|---|---|
| `custom-wedding-tier.jpg` | An elegant three-tier white wedding cake with delicate piped lace, cascading fresh blush roses and greenery, on a gold stand. |
| `custom-birthday.jpg` | A tall pastel pink birthday cake with buttercream ruffles, gold drip, macarons and fresh flowers on top, plus a blank gold topper (no letters). |

---

## 5. About / Story (`public/images/about/`)

These are lifestyle shots. Hands are allowed here: **remove "no hands, no people" from the master block** and add `faces not visible, cropped at shoulders or hands only`.

| File | Ratio | Subject |
|---|---|---|
| `baker-hands.jpg` | **4:5** | Close-up of a baker's hands in a cream apron piping rose buttercream onto a cake on a turntable, flour-dusted marble, warm morning light. |
| `kitchen-scene.jpg` | **16:9** | A bright artisan bakery kitchen counter: trays of fresh croissants, a stand mixer, bowls of berries, soft out-of-focus background, cream and wood tones. |
| `ingredients.jpg` | **1:1** | Flat lay of premium ingredients: butter block, vanilla pods, eggs in a ceramic bowl, flour, fresh raspberries, pistachios and rose petals on cream linen. |

---

## 6. Gallery / Instagram grid (`public/images/gallery/`): **1:1**, varied angles, same grade

| File | Subject |
|---|---|
| `gallery-01.jpg` | A slice of raspberry rose cake on a vintage plate with a gold fork, a bite taken. |
| `gallery-02.jpg` | A row of macarons in a soft gradient from rose to pistachio. |
| `gallery-03.jpg` | Cappuccino with latte art next to an almond croissant on a cream marble café table. |
| `gallery-04.jpg` | Close-up macro of a buttercream rose being piped (texture focus). |
| `gallery-05.jpg` | A cake box tied with raspberry satin ribbon (no logo) beside fresh peonies. |
| `gallery-06.jpg` | A tiered dessert table at a pastel celebration, soft bokeh fairy lights. |

---

## 7. Checkout & UI extras (`public/images/`)

| File | Ratio | Subject |
|---|---|---|
| `empty-cart.png` ✂️ | 1:1 | A single empty cream cake box with its lid tilted open and a few crumbs, centred, plain backdrop. |
| `order-success.png` ✂️ | 1:1 | A tied cake box with a raspberry satin bow, a tiny gold heart charm on the ribbon, centred, plain backdrop. |
| `og-share.jpg` | 1.91:1 (1200×630) | The hero rose cake on the right, empty cream space on the left (I'll overlay the logo; used when the link is shared on WhatsApp). |

> **Logo:** don't generate it with AI (letters come out wrong). I'll set it in Fraunces + Pinyon Script in code.

---

## 8. Videos (Veo, save in `assets-original/videos/`, then `npm run videos`): optional, keep each **5–8 s, muted, loopable**

Paste the master block's lighting/colour lines, then:

| File | Ratio | Prompt |
|---|---|---|
| `hero-loop.mp4` | 9:16 (+16:9 version `hero-loop-wide.mp4`) | `Slow cinematic dolly-in toward a two-tier rose buttercream cake with raspberries and gold leaf on a cream stand. Soft window light, gentle floating dust particles in the light, a single rose petal drifts down. Smooth, slow, seamless loop, no cuts, no people.` |
| `pour-ganache.mp4` | 4:5 | `Close-up slow motion of glossy dark chocolate ganache being poured over the top of a cake and dripping down the sides. Cream backdrop, soft light, macro detail, no hands visible.` |
| `croissant-pull.mp4` | 4:5 | `Slow motion of a golden croissant being gently pulled apart, flaky layers stretching, buttery steam, crumbs falling. Cream linen background.` |
| `piping-rose.mp4` | 1:1 | `Top-down slow motion of rose-pink buttercream being piped into a perfect rose swirl on a cupcake. Macro, soft light.` |

**If Veo isn't available on free:** skip videos. I'll animate the stills with slow zoom/pan, parallax and React Bits effects instead, which still looks premium.

---

## 9. Priority order (if time is short)

1. `hero-mobile.jpg`, `hero-desktop.jpg`, `hero-cake-cutout.png`
2. The 5 category images
3. The 6 cake products
4. Pastries + small bakes
5. About, gallery, extras, videos
