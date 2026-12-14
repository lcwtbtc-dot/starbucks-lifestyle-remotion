# Starbucks Lifestyle — Remotion Motion Graphics Recreation

A Remotion recreation of the vertical 9:16 brand motion graphics piece **"More than just coffee"** (`720x1280`, `30fps`, `361` frames / ~12.0s).

## Scene Breakdown

1. **This is how Starbucks built a lifestyle** (`0–65f`): Studio sage-gray cyclorama backdrop with circular Siren watermark, sweeping emerald green S-curve ribbon, studio-lit white takeaway cup, editorial serif/sans italic typography, and peripheral floating cups.
2. **More than just coffee** (`58–115f`): Frappuccino trio (Chocolate Mocha, Caramel, Matcha) fanning out inside a rotating dashed circular orbit, framed by out-of-focus foreground palm leaf shadows.
3. **They focused on experience** (`104–179f`): Vertical reel scroll-in of an illustrated miniature two-story coffee-cup café glowing warmly at night with word-by-word caption reveal.
4. **Morning routines** (`168–208f`): Moody cyan-teal concourse with long-exposure motion-blurred commuters rushing past a single sharp lone silhouette.
5. **cozy cafés** (`207–244f`): Warm golden light-leak flare transition into a sunlit terracotta café interior with swaying woven rattan pendant lamps.
6. **work sessions** (`243–278f`): POV warm wooden café table with animated typing hands, laptop screen, iced latte, flaky croissant, and charging phone.
7. **It wasn't about coffee** (`276–312f`): Return to the clean studio cup and watermark with staggered editorial typography.
8. **It was about the feeling** (`309–361f`): Dramatic punch-in zoom sliding the cup to the left edge while stacked italic typography reveals `It was / about / the / feeling`.

## Quick Start

```bash
npm install
```

### Preview in Remotion Studio

```bash
npm run dev
```

### Render MP4 Video

```bash
npm run render
```

> **Note (macOS / external drives):** If Chrome Headless Shell has permission issues on an external volume, pass your local Chrome binary explicitly:
> ```bash
> npx remotion render src/index.ts StarbucksLifestyle out/starbucks-lifestyle.mp4 --codec=h264 --pixel-format=yuv420p --gl=angle --browser-executable="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
> ```

### Typecheck

```bash
npm run typecheck
```

## Tech Stack

- [Remotion](https://www.remotion.dev/) `4.0.438`
- React `19` + TypeScript `5.8`
- `@remotion/google-fonts` (`Playfair Display` + `Plus Jakarta Sans`)
- 100% self-contained procedural SVG & React components (no external image dependencies)
