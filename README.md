# FORGE AI — Intelligence, directed.

A premium, single-page directory for discovering AI tools across ten creative and technical disciplines. Built with plain HTML, CSS and JavaScript — no frameworks, no build step, no external data service.

The design keeps the FORGE identity: near-black surfaces (`#080A0B`), electric orange accents (`#F36B32`), Instrument Serif display type and Inter for UI.

## Run it

Open `index.html` directly in a modern browser:

```
C:\Users\ahmed\OneDrive\Desktop\project\index.html
```

Or serve the folder locally (recommended if you want a clean origin for `localStorage`):

```powershell
cd C:\Users\ahmed\OneDrive\Desktop\project
python -m http.server 5173
```

Then visit `http://localhost:5173`.

The Google Fonts link needs a network connection; without it the site falls back to system serif/sans-serif fonts and everything else still works. Three.js and GSAP are vendored under `js/vendor`, so the orbital interface also runs offline.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Semantic page structure, sections, modals, dock, toast, script hooks |
| `css/styles.css` | Design tokens, layout, components, animations, responsive + reduced-motion rules |
| `js/data.js` | `CATEGORIES` (10) and `TOOLS` (46) — the single content source |
| `js/app.js` | Rendering and all interactions |
| `js/orbital.js` | Pointer-driven orbital depth, Three.js particle field, core ripples and pathway events |
| `js/vendor/three.min.js` | Vendored Three.js r152 (UMD) — no CDN required |
| `js/vendor/gsap.min.js` | Vendored GSAP 3.12 — no CDN required |
| `README.md` | This guide |

## What is included

- **Navigation** — sticky header with active-section highlighting, mobile menu, smooth scrolling and a skip link.
- **Hero** — interactive orbital interface: a Three.js particle field with trails orbits the core, rings drift at independent speeds, the orb tracks the pointer with a magnetic pull, and clicking the core releases an expanding energy ripple. Floating pathway cards lift, tilt and glow on approach.
- **Orbital pathways** — the Creative AI, Developer AI and Research AI cards filter the directory to their discipline group, with a pathway banner, highlighted category cards and a one-click return to all tools. Clicking a normal category or “Clear filters” exits the pathway.
- **Smart search** — instant suggestions across names, categories, descriptions, tags, capabilities and use cases. Press `/` to focus it. Submitting jumps to the filtered directory.
- **Categories** — ten cards, each filtering the directory and scrolling you there.
- **Featured & trending** — five editorial picks and six trending tools, driven by flags in the data file.
- **Directory** — combined category + text filtering, sorting (A–Z, Z–A, category, pricing), result counts, skeleton loading, empty state and progressive “load more”.
- **Favorites** — heart any tool. Saved locally, with a dedicated section, filter chip, count and “clear saved”.
- **Comparison** — select up to three tools, then open a side-by-side table covering category, pricing, best-for, capabilities, advantages, limitations and official links. A floating dock keeps the selection visible.
- **Detail modals** — full profile per tool: description, tags, capabilities, use cases, pros/cons, honest pricing label and official link. Focus-trapped, Escape/backdrop closable.
- **Info modals** — About, curation policy, pricing-label guide and a locally stored “suggest a tool” form.
- **Newsletter** — validated email capture stored on the device (demo only).
- **Polish** — loader, toasts, reveal-on-scroll, hover states, and full `prefers-reduced-motion` support. The orbital layer pauses off-screen and when the tab is hidden, and scales its particle count to the device.

## Content rules

Pricing is limited to four honest labels: **Free**, **Freemium**, **Paid** and **Unknown**. No ratings, usage numbers or prices are invented. Where terms vary, the profile says so and links to the provider.

“Editor's pick” and “Trending” are editorial selections, not live popularity metrics. FORGE AI is independent and not affiliated with the listed products.

## Editing the directory

All content lives in `js/data.js`.

Add a tool to `TOOLS`:

```js
{
  id: "unique-kebab-id",
  name: "Tool name",
  logo: "Tn",                  // 1–2 character mark used in the logo tile
  category: "coding",          // must match a CATEGORIES id
  pricing: "Freemium",         // Free | Freemium | Paid | Unknown
  pricingNote: "Short note on plans and limits.",
  description: "One or two sentences on what the product does.",
  tagline: "Optional display line for featured cards and profiles.",
  bestFor: "The core job it is best at.",
  capabilities: ["…"],
  useCases: ["…"],
  pros: ["…"],
  cons: ["…"],
  tags: ["…"],
  url: "https://…",
  featured: false,             // optional
  trending: 0                  // optional rank, 1 is highest
}
```

Category IDs: `coding`, `image`, `video`, `motion`, `uiux`, `research`, `writing`, `audio`, `productivity`, `threed`.

Counts, filters and stats update automatically from the data.

## Local storage keys

| Key | Contents |
| --- | --- |
| `forge.favorites.v1` | Array of saved tool IDs |
| `forge.compare.v1` | Array of up to three compared tool IDs |
| `forge.newsletter.v1` | Array of demo newsletter emails |
| `forge.suggestions.v1` | Array of locally submitted tool suggestions |

Favorites and comparisons survive reloads. Nothing is sent to a server.

## Verification

Tested in Chromium at 1440×900, 390×844 and 320×700:

- hero orbit pointer tracking, core ripple, card tilt/hover, pathway filtering and banner clear, no horizontal overflow
- search + suggestions, category filters, all four sort modes, load more, empty state
- favorites add/remove/persist/clear
- comparison max-three limit, table rendering, clear, persistence
- detail modal open/close (button, backdrop, Escape), focus lock and restore
- mobile menu open/close/link navigation
- newsletter validation and suggestion form
- reduced-motion mode hides the WebGL canvas and freezes orbital transforms, no console errors

For a quick syntax check:

```powershell
node --check js/data.js
node --check js/app.js
node --check js/orbital.js
```
