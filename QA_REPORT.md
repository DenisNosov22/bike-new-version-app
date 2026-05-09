# QA Report

## Source

- Figma file: `BIKE New Version`
- Frame: `138805:105`
- Implemented app: React + TypeScript + Vite

## Screenshots

- `qa/screenshots/desktop-first.png`
- `qa/screenshots/desktop-full.png`
- `qa/screenshots/mobile-first.png`
- `qa/screenshots/mobile-full.png`
- `qa/screenshots/mobile-menu-wait.png`

## Checks

- Build: passed with `npm run build`
- Lint: passed with `npm run lint`
- Menu interaction: passed with Playwright click test
- Assets: exported from Figma and optimized to WebP/SVG

## Notes

- Contact form is UI-only and prevents default submit because no backend endpoint was provided.
- Typography uses Poppins loaded from Google Fonts to match the visible Figma design.
- Image assets were converted from large Figma PNG/JPEG exports to WebP for production weight.
