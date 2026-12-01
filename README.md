# Sreenivasulu Dasari — portfolio

A responsive React portfolio based on the supplied résumé. Built with Vite, Motion, three source-installed React Bits components, native CSS, and original canvas/SVG artwork.

## Run

```sh
npm ci
npm run dev
```

```sh
npm run check
npm run build
```

`dist/` is the complete static site. Hosting configuration is in `.openai/hosting.json`.

## Edit

- `src/content.js`: projects, contact links, skills, and education.
- `src/main.jsx`: sections, filters, native project dialogs, and contact actions.
- `src/styles.css`: layout, typography, responsive breakpoints, and color palette.
- `src/components/NeuralSculpture.jsx`: original interactive hero artwork.
- `src/components/ProjectVisual.jsx`: original SVG project concept visuals, explicitly labeled as illustrations rather than screenshots.
- `public/Sreenivasulu-Dasari-Resume.pdf`: original résumé download.

The site has no backend. The contact action opens the visitor’s email application; copying an email address does not send a message. Native dialogs handle keyboard focus and Escape. Automatic reduced-motion preferences and the footer pause control stop continuous animation. Hero rendering pauses offscreen and in hidden tabs.

## Component credits

SpotlightCard, Magnet, and DecryptedText are official React Bits components by David Haz, copied from the upstream JavaScript/CSS source on 2026-12-01. Their source URLs and original checksums are recorded in `src/components/reactbits/sources.json`. The full MIT + Commons Clause license is included in `REACT_BITS_LICENSE.md`. Website/application use is permitted by that license.

Fonts: Space Grotesk and DM Sans, supplied locally through Fontsource. Icons: Lucide. These packages include their respective licenses.

Résumé factual content is preserved without inventing work experience, client testimonials, project metrics, or clinical performance claims. All project and social URLs come from the PDF’s embedded links.
