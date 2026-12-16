# Four Seasons at Columbia

An animated WebGL 2 campus diorama built with Rsbuild. The scene includes eight camera views, the scanned Alma Mater, seasonal weather, time-dependent lighting and a crowd of up to 200 people.

## Open it on a Mac

Double-click **dist/LowSteps.html** after unzipping. It works offline in a WebGL 2 browser. You can copy just that HTML file elsewhere to run the scene. The controls fade when idle. Move the pointer to bring them back.

## Edit it

Use Node.js 22.13+ or Node.js 24 with npm. Open Terminal in the unzipped project folder and run these commands.

```sh
npm ci
npm run dev
```

Open the local URL printed by Rsbuild, usually [http://localhost:3000/LowSteps](http://localhost:3000/LowSteps). Save a source file and the development server updates the page. Use Command-R to rebuild the scene in the browser if you change geometry.

**First experiment** — open `src/config/people.ts`, set `defaultCount` to 40, and change `talking.maxSeconds` to 5. Save and reload. Watch the first pair near the brick landing. To lower the chance of a conversation at a clear crossing, change `talking.probability` from 1 to 0.4. People yield if they cannot safely stop together.

**Campus studio** appears only in development. Press **G** to show or hide it. Try the drift, glow, frame rate and conversation controls while the scene plays. Export settings saves the panel values as JSON. Import settings restores a panel preset. To make those changes permanent, enter the values in the matching configuration files. The panel never overwrites source files.

Development reloads use the config defaults. The standalone version remembers the season, time and population in browser storage when available. If an older preference overrides a new default, use the controls or clear the `lowsteps.felt.v1` key for that page.

## What to change

All paths below start in `src/config/`.

| File | Settings |
| --- | --- |
| `people.ts` | Population, speed range, conversation timing, gestures, hats, hoodies and outfit colors |
| `vegetation.ts` | Each tree’s location, height, canopy radius and species. Set `enabled` to false to remove one. |
| `cameras.ts` | Eight compositions, camera drift and orbit radius. Set `drift` in `cameraOptions` to 0 to hold the camera still. |
| `seasons.ts` | Starting season, daylight ranges, grass and foliage colors. Times use minutes after midnight. |
| `lighting.ts` | Starting time, twilight length, lamp timing and intensity |
| `weather.ts` | Birds, butterflies, airborne particles, fallen leaves and petals |
| `campus.ts` | Seed for campus details, library columns and Low’s dome. Window bays and trim have independent dimensions. |
| `colors.ts` | Shared architectural colors and fallen-leaf colors |
| `rendering.ts` | Frame cap, pixel budget, pixel ratio, shadow resolution and toolbar timeout |

The origin is on the landing at Alma Mater. Positive Y goes up. Positive Z points toward Butler, negative Z toward Low. Positive X is to the right when facing Low. A unit is roughly a metre. The layout is an artistic approximation. Tree Y is the ground level at its base.

## Controls

| Input | Action |
| --- | --- |
| Drag, scroll or pinch | Rotate or zoom |
| Double-click or R | Reset the current camera |
| V | Cycle through all eight views |
| A, D, B, T | Alma Mater orbit, Above Low, Above Butler, Terrace |
| 1, 2, 3, 4 | Spring, summer, autumn, winter |
| L | Cycle through sunrise, afternoon, sunset and night |
| + and − | Add or remove ten people |
| Space, F | Pause or resume, toggle full screen |

## Build a new offline copy

```sh
npm run typecheck
npm test
npm run build
```

The build replaces `dist/LowSteps.html`. It checks that the page contains both Trajan Pro weights, four mesh sections and all texture sheets, with no external script or stylesheet. Keep edits in `src/`. Use `npm run preview` to serve the build locally. Run `npm run format` for Biome formatting.

## Source map

- `index.ts` starts the application and conditionally loads the development panel. `app.js` connects the scene, UI and animation loop. The editable configuration and studio use TypeScript. The rendering and simulation modules use JavaScript ES modules. Both have TypeScript checks.
- `campus/Campus.js` assembles buildings, landmarks, paths, lamps and planting. Low Library, Butler, the statue and fountain each have their own builders. The two side domes share a builder. Brick patterns are in `shaders/scene.frag.glsl`.
- `people/Roster.js` assigns paths and seats. `Person.js` constructs a figure. `Simulation.js` advances time, `Collision.js` reserves crossings, and `behaviors/` handles walking and chats. `Skeleton.js` sends gait and gesture data to the vertex shader. The slider uses a prefix of a prebuilt crowd. Changing the 200-person ceiling requires revisiting the roster and motion texture.
- `environment/` contains lighting, trees, winter details, light halos and particles. `engine/` contains geometry, cameras, shaders, textures and rendering. The animated joints, weather, surface shading and sky live in `shaders/`.
- `ui/` contains settings, keyboard controls, toolbar handlers, styles and the development panel. Toolbar markup is in `index.html`.
- `tests/` exercises navigation, crossing safety, conversation release, population changes and seasonal window lighting.

For a lighter load on a Retina display, try `pixelRatio: 1.5`, `staticShadow: 2048` and `crowdShadow: 1024`. If the page reports that WebGL 2 is unavailable, check browser hardware acceleration.

## Optional asset tools

The project includes ready-to-build assets. Python is only needed to regenerate the meshes, statue textures or lettering after editing the asset scripts.

```sh
python3 -m venv .venv
source .venv/bin/activate
python3 -m pip install -r scripts/requirements.txt
npm run assets
npm run build
```

The converter is tailored to the included USDZ scan and checks its hash. To edit inscriptions alone, run `python3 scripts/generate-inscriptions.py` and rebuild. The atlas is used by the fragment shader independently from the toolbar fonts.

## Private assets

The original scan and supplied photographs are in `references/`. These are working references and stay out of the web build. The OTF files are in `src/assets/fonts/`. The built HTML includes the licensed fonts, the processed scan and its textures. Keep the ZIP and HTML private unless your permissions cover sharing those materials. The included .gitignore omits fonts and original references, so keep a private backup of those files.
