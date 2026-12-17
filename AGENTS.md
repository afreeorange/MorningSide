# Four Seasons at Columbia

Read README.md and CHANGELOG.md. The baseline is v15, Broadway Gate. Treat this folder as the handoff. No prior conversation is required.

- Edit source under `src/`. Keep `references/LowSteps-v15.html` untouched. `dist/index.html` is generated.
- Preserve the WebGL 2 build, New York clock and Now behavior, fallback weather, optional audio, existing camera IDs and compact interface unless the task changes them. The build emits `dist/index.html` and one JS bundle in `dist/static/js/`; deploy both. CSS, fonts, textures and models stay inline. Keep it offline except the Plausible snippet in `src/index.html`.
- Inspect `src/app.js` for setup order. Geometry builders use shared drawing state. Restore transforms and seeded randomness after local changes. Check both wide and close views.
- Use Node 24, `npm ci` for a clean install and `npm run dev` for preview. H toggles the development panel. G opens Broadway Gate.
- Run `npm run check` after editing and exercise affected controls in a browser. For a refactor with no visual changes, also run `npm run compare` against the original v15. Intentional visual edits can change that comparison.
- Record milestones in CHANGELOG.md. Be explicit about estimated dimensions, unavailable references and untested behavior. Keep supplied assets private.
