# Anniversary Scrapbook Website

A romantic, handmade vintage scrapbook anniversary website built with **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Local Development Commands

```bash
npm install
npm run dev
```

Additional scripts:

```bash
npm run typecheck      # Strict TypeScript check
npm run lint           # ESLint check
npm test               # Run unit & interaction tests
npm run test:coverage  # Run tests with V8 coverage report
npm run build          # Production build to dist/
npm run preview        # Preview the production bundle locally
```

## Personalizing Photos, Messages & Music

All copy, dates, photos, timeline milestones, reasons, and the final surprise voucher live in **`src/data/scrapbookData.ts`**.

1. **Names & Cover Note**: Update `coupleNames`, `anniversaryLabel`, and `openingNote` in `src/data/scrapbookData.ts`.
2. **Love Letter**: Edit `letter.envelopeTo`, `letter.salutation`, `letter.paragraphs`, `letter.closing`, `letter.signature`, and `letter.postscript`.
3. **Couple Photos**:
   - Place your real photos (`.jpg`, `.png`, or `.webp`) inside `src/assets/photos/`.
   - Import them at the top of `src/data/scrapbookData.ts` and assign them to `openingNote.leftPhoto.src`, `openingNote.rightPhoto.src`, `photos[i].src`, and `timeline[i].photoSrc`.
4. **Timeline & Reasons**: Update the `timeline` and `reasons` arrays in `src/data/scrapbookData.ts`.
5. **Anniversary Surprise Voucher**: Customize `surprise.revealedTitle`, `surprise.revealedMessage`, and the `voucher*` fields.
6. **Background Music (`Ek Ladki Ko Dekha To Aisa Laga`)**:
   - The player is pre-configured for **Ek Ladki Ko Dekha To Aisa Laga**.
   - To play the original song recording, save your `.mp3` file as `public/music/ek-ladki-ko-dekha.mp3` (it will load automatically).
   - If no MP3 file is present at that path, the player gracefully falls back to a built-in Web Audio API felt-piano romantic instrumental when the visitor clicks **Play our song**.

## Free Deployment Options

Because this is a static single-page application (`dist/`), you can host it for free on:

- **Vercel**: Push to GitHub, import the repo on [vercel.com](https://vercel.com), keep framework preset **Vite** (`npm run build`, output `dist`), and deploy.
- **Netlify**: Drag-and-drop the generated `dist/` folder at [app.netlify.com/drop](https://app.netlify.com/drop), or connect your GitHub repo (`npm run build`, publish directory `dist`).
- **Cloudflare Pages**: Connect your GitHub repo on Cloudflare Pages with build command `npm run build` and output directory `dist`.
- **GitHub Pages**: Set `base: '/<repo-name>/'` in `vite.config.ts`, run `npm run build`, and publish `dist/` via GitHub Actions or `gh-pages`.
