# 🐱 Focus Cat

A cozy, gamified productivity web app. Set a focus timer, finish the session, and adopt a
procedurally-generated cat. The longer you focus, the better your odds of rarer traits — so
productivity directly fuels a growing, collectible cat family.

![palette](https://img.shields.io/badge/palette-green%20%26%20beige-7BA07F)

## How it works

1. **Focus** — Choose what you're working on and how long (presets or a custom 1–180 min).
   The page shows your live trait-rarity odds for the chosen duration.
2. **Adopt** — When the timer hits zero, a unique cat is generated and revealed. Give it a name
   and welcome it home.
3. **Home** — Browse every cat you've adopted, each with its name, the task you focused on, an
   overall rarity rating, and a full breakdown of its seven traits.
4. **Collection** — Track every cosmetic part across all categories. Discovered parts are shown
   in full; undiscovered ones appear as greyed-out `???` silhouettes. The rarest parts only
   surface on long sessions.

## The cat system

Every cat is composed of seven independently-rolled trait categories, each with its own rarity:

| Category      | Examples                                                        |
| ------------- | --------------------------------------------------------------- |
| Fur Colour    | Cream, Ginger, Mint, Lavender, **Galaxy**, **Golden**           |
| Head & Ears   | Pointy, Folded, Tufted Lynx, Curled Elf, **Majestic Mane**      |
| Eyes          | Round, Sleepy, Wink, **Heart**, **Starry**                      |
| Body Details  | Solid, Tabby, Spotted, Tuxedo, Calico, **Cosmic Speckle**       |
| Paws          | Plain, Toe Beans, Socks, Mittens, Boots, **Golden Paws**        |
| Tails         | Curled, Fluffy, Ringed, Bobtail, Fox, **Comet**                 |
| Accessories   | Bow, Bell Collar, Glasses, Flower Crown, Hats, **Crown**, **Halo** |

Rarity tiers: **Common → Uncommon → Rare → Epic → Legendary**. Each trait is a hand-drawn,
recolourable SVG; cats are assembled live by [`CatPortrait`](src/components/CatPortrait.tsx).

### Rarity & focus duration

Trait rarity is rolled per-category with weights that shift toward rarer tiers as the session
length grows (see [`src/game/rarity.ts`](src/game/rarity.ts)). A 5-minute session is almost
always common; a 2-hour session pushes meaningful odds of epic and legendary parts. A cat's
overall rating is its single rarest trait.

## Tech

- **Vite + React 18 + TypeScript**
- **Zustand** with `persist` middleware — cats and discoveries are saved to `localStorage`
- **No backend** — everything runs in the browser
- Procedural cats are pure SVG, composed from layered part renderers

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # typecheck + production build into dist/
npm run preview  # preview the production build
```

## Project layout

```
src/
  game/
    rarity.ts          # tiers, duration-weighted rolling, odds
    generateCat.ts     # procedural cat generation
    traits.ts          # resolve trait ids → display entries
    parts/             # the SVG part catalog (one file per category)
  components/
    CatPortrait.tsx    # the layered SVG composer (+ silhouette mode)
    AdoptionModal.tsx  # the reveal-and-name celebration
    NavBar.tsx, RarityBadge.tsx
  pages/
    TimerPage.tsx      # focus timer + adoption trigger
    HomePage.tsx       # adopted cats + detail view
    CollectionPage.tsx # parts catalog with discovery
  store/useGameStore.ts
```

> Dev note: while running the dev server, `window.__fcFinish()` instantly completes an active
> focus session (handy for testing the adoption flow). It is stripped from production builds.
