# MyBike Figma Implementation

React + TypeScript + Vite implementation of the Figma frame:

https://www.figma.com/design/Ir1yQkDpXD0g9JkLI7rlpa/BIKE-New-Version--Copy-?node-id=138805-105&m=dev

## Scope

- Desktop, tablet, and mobile responsive layout.
- Hero, intro, compare bikes, details, contact form, footer.
- Interactive menu overlay with open/close behavior.
- Local optimized Figma assets in `public/figma-assets`.

## Commands

```bash
npm install
npm run dev
npm run lint
npm run build
```

## QA

Screenshots are stored in `qa/screenshots`.

Latest checks:

- `npm run build` passes.
- `npm run lint` passes.
- Desktop/mobile screenshots captured.
- Menu overlay tested with Playwright.
