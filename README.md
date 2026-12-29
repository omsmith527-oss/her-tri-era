# Her Tri Era

The brand look and Instagram posts, as React components.

```bash
npm install
npm run dev      # gallery; ?artboard=<id> shows one at full size
npm run export   # PNGs at exact size in exports/ (needs Chrome, or set CHROMIUM_PATH)
npm run build
```

- `src/tokens.ts`: brand colors
- `src/styles.css`: fonts and type styles
- `src/components/`: stars, doodles, sticker text, photo shading, tip slide layout
- `src/artboards/`: the brand sheet, profile picture and posts; `index.ts` lists them all

To add a post, write a component in `src/artboards/` and list it in `index.ts`.
