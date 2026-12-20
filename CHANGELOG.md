# Four Seasons at Columbia

The 16 saved scene versions start at v0. Requests, discussion and packaging did not always create a new HTML version. This archive includes the v15 source, the rebuilt app and the original v15 HTML. The earlier stages are summarized here.

| Version | What changed |
| --- | --- |
| v0 | Animated Low Steps scene with Alma Mater, Low and Butler libraries, passing students and two perspectives. |
| v1 | Softer felt textures, rounded forms, four seasons, trees, a population slider, butterflies and snowmen. |
| v2 | Removed the trees and tree shadows for unobstructed views of the architecture. |
| v3 | Integrated the supplied textured Alma Mater scan and refined library columns, roofs, bronze doors, stair lamps and close views. |
| v4 | Added a time slider, moving sunlight, twilight and lit rooms after dark. |
| v5 | Reworked Low Plaza and both library façades from photos, added Trajan Pro lettering and aerial views. |
| v6 | Brought trees back selectively, eased pedestrian gridlock, grouped time with season, settled on the title and removed the fountain close-up. |
| v7 | Added chance conversations with gestures, nodding, separation and a wait before meeting again. |
| v8 | Extended both sides of College Walk with brick halls, lawns, stairs, railings and east and west views. |
| v9 | Followed New York time and season on load and added Now to resume the live clock. |
| v10 | Realigned the grounds around Low and Butler using satellite references. Added the supplied stone bench, winter tree lights, gates, campus plan and more student activities. |
| v11 | Added daily and academic schedules, live weather with seasonal fallback, puddles, snow, footprints, animals, tours, picnics, coffee cart, eight audio channels and compact settings. |
| v12 | Rebuilt Buell Hall with gables, dormers and exterior stairs, and Earl Hall with its dome, lantern and portico. |
| v13 | Refined St. Paul’s Chapel with arched windows, a ribbed green dome, lantern, cross and inscribed entrance. |
| v14 | Refined John Jay Hall and its courtyard, Butler’s entrance and the shared ornamental wall sconces. Added three views. |
| v15 | Rebuilt Broadway Gate with Science and Letters, urns, wrought iron, crowned lamps, a booth, trees and flowering planters. Added three views for 27 total. |
| v16 | Rebuilt Lerner Hall beside Butler from supplied photos and the 2015 campus map, with a light limestone frame, inset brick wings and a glazed ramp atrium. Added two Lerner views, a Butler façade view, detailed limestone and bronze work, and a colonnade view. Estimated Lerner extents are about 55 by 50 m, inferred from the map and modeled campus scale because no measured drawings were supplied. Camera behavior remains unverified because headless Chrome in this environment did not provide WebGL 2. |
| v17 | Added animated weather, time, crowd, sound and project menus. On phones the clock sits above the scene selector. The sun and moon preset button matches Now, with a borderless time readout between them. About and Settings holds the date, routines, animals and reset. Seasonal details stay on and the debug panel starts hidden. The picker, shortcuts and next-view cycle now use only the 20 public views. Hidden saved views reopen at Low Library. |
| v18 | Moved settings to a bottom-left gear beside the scene selector and playback controls. Info, Sound, People, Time, Weather and Season fan out in sequence. Mobile panels span the viewport and return to the menu on close. Short landscape screens use two columns. The menu uses Trajan Pro, a video camera icon, bordered actions and a day or night palette synchronized with the campus clock. The left edge darkens with a soft gradient while settings are open. |
| v19 | Added 13 supplied SVGs, including gear.svg for settings and arrows-out.svg for fullscreen, and moved the remaining toolbar icons into `src/assets/icons/`. Replace a monochrome SVG under its existing filename and run `npm run build`. The CSS masks follow the theme and ship inside the generated HTML. |
| v20 | Added hover hints and keyboard shortcuts to the settings, scene picker and playback controls. Weather, audio and Info actions are scoped to their open panel. Close keeps Escape without a hover hint. |
| v21 | Added the painted miniature finish with distance-filtered grain, softer masonry, lawns and foliage, warmer midtones and diffuse fill. In development, Campus studio starts collapsed at top right. Click it or press H to compare finishes, tune materials and twilight, or inspect canvas MSAA and adjust render scale under Rendering. Verified the wide Above Low view, Butler Library, H and the finish toggle in headless Chrome with 4× MSAA. Mobile GPU performance and dusk appearance remain unverified. |
| v22 | The Info panel displays the version from `package.json` below the university disclaimer. Rsbuild inserts it when rendering the HTML template. |
| v23 | Added a sound button beside Reset camera. Each visit starts muted. Turning sound on from the toolbar enables all eight channels. The Sound submenu keeps individual selections when toggling spatial audio. Verified control states, reload and 375 px layout in headless Chrome. Audible output was not assessed. |
| v24 | Halved wind gain and disabled wind by default. The toolbar now resumes the mix saved in localStorage. Older all-on mixes adopt the new default. Custom mixes are preserved. Manual verification pending. |
| v25 | Removed Distant conversations from the mixer and Sound menu. Older saved mixes retain the other seven channel settings. Halved wind gain again. Manual verification pending. |
| v26 | Replaced random stars with 676 catalog stars through magnitude 4.25. Added lunar position and phases, cloud attenuation and reflected sky using the New York clock and date. Campus north is estimated at 29° east of true north. Lunar positions use a truncated series and the disc is enlarged 1.65× for legibility. Halved footstep gain. Tests, browser appearance and audio remain unverified. |
| v27 | Remember the sound switch alongside volume and channel preferences. Sound defaults to off. Saved audio resumes on the first click or keypress. Manual verification pending. |
| v28 | Added a local Mac menu bar app at `dist/MorningSide.app` with a click-through wallpaper on the primary display. Customize reuses the web controls. Verified playback, Above Low, Alma Mater, Broadway Gate and the return to wallpaper in WebKit. Battery use, audio output and multiple displays remain untested. |
| v29 | Added native View, Season, Weather, Time, People, Sound and Info menus for the active desktop. Each enabled Space has an independent scene on the primary display. Additional scenes and Space assignments last until quit. WebKit smoke tests confirmed desktop and Customize rendering, Above Low, Alma Mater, settings changes and independent camera selections. Actual Space switching, menu mouse interaction, multiple displays and audible output remain untested. Existing test imports block the full check and the v15 comparison HTML was unavailable. |
| v30 | Renamed Customize to Change Camera View… in the Mac menu bar. The camera controls and shortcut are unchanged. |
| v31 | Added a global Energy Saver menu with automatic battery and Low Power Mode detection. Covered and inactive scenes suspend drawing and sound. Short plugged-in M2 tests measured about 60% lower system-wide GPU power at 15 fps maximum and 75% render scale. Verified all three actions, Above Low, Alma Mater, Now, pause, cover and simulated inactive state in WebKit. Actual Space switches, battery transitions, runtime and audible output remain untested. Three new tests passed. Existing test failures and the missing v15 reference still block full checks. |
| v32 | Added a Mac app icon featuring Low Library and the morning sun at sizes from 16 to 1024 pixels. The menu bar keeps its monochrome columns. |
| v33 | Removed the sun and centered Low Library in the Mac app icon. |
| v34 | Refresh the app bundle timestamp after signing so Finder can detect in-place icon updates. Verified the packaged icon and signature after pnpm mac. |
| v35 | Added local release packaging and GitHub releases with separate site and macOS ZIPs. S3 sync now uses the staged site alone. Verified extracted files, the app signature and simulated GitHub and AWS commands. No live deployment was performed. |
| v36 | Moved Plausible initialization into the web bundle because the live Content Security Policy blocked the inline script. Chrome intercepted one pageview with either script load order. WebGL remained available with the tracker blocked. Production build passed. Existing test imports and the missing v15 reference block full checks. Live dashboard receipt remains unverified. |

The first editable Rsbuild ZIP followed v7. The second packages v15 using the same toolchain. Package version 1.15.0 refers to this second source release.
