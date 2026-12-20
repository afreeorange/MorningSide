# Four Seasons at Columbia's MorningSide Campus

Built to test ChatGPT 6.3 Astra (count me _very_ impressed: this would've taken me 3-4 months with 'Medium Effort') and explore WebGL. Inspired by [Heramb Chaudhari's project](https://github.com/Herambchaudhari/startup-city-snow/) which I randomly saw at [a course](https://personal-health-agent.github.io/) at Columbia.

[See it in action here](https://demo.nikhil.io/morningside/).

## Mac Wallpaper

With Node 24, project dependencies and Apple's Command Line Tools installed, run

```bash
pnpm mac
open dist/MorningSide.app
```

Menubar will have a Roman Columns icon (will change later.) App bundles the WebGL scene in a Swift WebKit window. The build is signed locally for your Mac so you can run it without pesky (but important/necessary) security warnings.

### Energy Saver

NOTE: Text below is authored by ChatGPT.

The menu bar’s **Energy Saver** setting applies to all Spaces and survives relaunches.

- **Automatic** enables it on battery or in macOS Low Power Mode.
- **Always** enables it even when plugged in.
- **Never** keeps full quality. All modes suspend rendering and sound when macOS reports the window fully covered or on an inactive Space. Returning preserves manual pause and time settings.

Energy Saver caps animation at 15 fps and draws at 75% of the usual width and height. The wallpaper still fills the display.

In a short test on a plugged-in M2 Mac, the system-wide GPU power estimate fell about 60% with both changes enabled. The scene used Low Library at 12:30 PM on April 21, clear weather, 100 people and sound off. The table uses 10-second IOReport GPU energy samples from a temporary WebKit test copy. The existing wallpaper app remained open. Other GPU activity contributes to these readings.

| Setting                  | Canvas      | Observed fps | Estimated GPU power |
| ------------------------ | ----------- | -----------: | ------------------: |
| Full quality             | 2560 × 1440 |           30 |         4.71–4.83 W |
| Frame cap alone          | 2560 × 1440 |           13 |              2.59 W |
| Reduced resolution alone | 1920 × 1080 |           30 |              3.59 W |
| Energy Saver             | 1920 × 1080 |           13 |         1.86–1.94 W |

These readings cannot predict battery runtime. To repeat the comparison on an Apple Silicon Mac, keep brightness, camera, weather and background apps fixed. Alternate **Never** and **Always**, allow the scene to settle, and run the following command in Terminal for each setting. Compare average GPU power over several runs.

```bash
sudo powermetrics --samplers cpu_power,gpu_power -i 1000 -n 60
```

## Development

JavaScript, RsBuild, WebGL.

```bash
pnpm i
pnpm dev
```

## Deployment

Run `pnpm run package:release` on macOS to build and test both ZIPs locally in `dist/`. The site ZIP opens at `index.html`. The Mac ZIP contains `MorningSide.app` for the build machine’s architecture. The app uses an ad hoc signature and has no Apple notarization.

For a release, commit and push the changes you want to ship. Authenticate the GitHub CLI (`gh`) and configure the AWS CLI profile `nikhil.io`. Run `pnpm run deploy` with the explicit `run` because pnpm reserves `deploy` for workspace deployment.

The script builds both ZIPs, publishes them together under `v<package version>-<12-character commit>`, then syncs only the staged website to S3. Retrying the same commit finishes an interrupted draft or reuses its published release. Uncommitted edits can make the local build differ from the tagged source.

## Resources

- [Weather by Open-Meteo](https://open-meteo.com/) for live NYC weather.
- [Celestial Data](https://github.com/ofrohn/d3-celestial/tree/master/data) for accurate stars, constellations, and Moon phases.

### Models

- [Alma Mater](https://sketchfab.com/3d-models/alma-mater-cdf8f9aef6354ee49c7cf801176d8a44)
- [Sconce](https://sketchfab.com/3d-models/wall-sconce-8d1d7f2905ec4132b1ef944b9387f095)
- [Bench](https://sketchfab.com/3d-models/stone-bench-1337587058ba41ff8d70bdfc9dd04ec7)

## License

MIT

---

# TODOs and Miscellaneous Notes

Idea was to make it as richly detailed and 'living' as possible: weather, stars, moon, textures, architecture, etc.

## 1. Campus life

- [ ] **A dog walker**, occasionally stopping while the dog investigates something.
- [ ] Students sitting on picnic blankets on South Lawn.
- [ ] Friends waving at each other from a distance.
- [ ] Someone feeding pigeons, with the pigeons scattering when people approach.
- [ ] Students taking graduation photographs in front of Alma Mater.
- [ ] A campus tour guide leading a small group.
- [ ] Someone running late for class, backpack bouncing.
- [ ] Couples holding hands.
- [ ] Students carrying umbrellas when it rains.
- [ ] A little coffee cart with a queue.

## 2. Weather and atmosphere

- [ ] **Live NYC weather** with an optional manual override.
- [ ] Rain creating puddles that reflect buildings and lamps.
- [ ] Snow accumulating gradually on steps, benches, and rooftops.
- [ ] Footprints in fresh snow.
- [ ] Falling cherry blossoms in spring.
- [ ] Autumn leaves occasionally blowing across the plaza in little spirals.
- [ ] Moving cloud shadows across the lawns.
- [ ] Fireflies on summer evenings.
- [ ] Visible breath on cold winter mornings.

## 3. Columbia-specific traditions

| Occasion       | Scene changes                                   |
| -------------- | ----------------------------------------------- |
| December       | Holiday lights and students taking photographs  |
| Finals week    | More students studying, Butler illuminated late |
| Commencement   | Columbia-blue gowns, graduation caps, families  |
| Orientation    | Suitcases, welcome banners, campus tours        |
| Halloween      | A handful of students in costumes               |
| First snowfall | Snowball fights and snowman building            |
| Spring         | Students congregating on South Lawn             |

And, of course, **the hidden owl in Alma Mater's robes** as an Easter egg -- TODO: allow people to explore.

## 4. Small interactive delights

- [ ] Click a student to follow them around campus.
- [ ] Click a building to learn a little about its history.
- [ ] Click a bench to sit down and watch the world go by.
- [ ] Double-click the grass to make pigeons scatter.
- [ ] Give randomly generated students persistent personalities and routines.
- [ ] Occasionally encounter the same student throughout the day.

## 5. Soundscape

An optional, subtle, spatial audio layer.

- [ ] Footsteps on stone and brick.
- [ ] Distant conversations.
- [ ] Birds chirping.
- [ ] Fountain water.
- [ ] Wind through the trees.
- [ ] Rain against umbrellas.
- [ ] Distant Manhattan traffic.
- [ ] Chapel bells.

## 6. A living academic calendar

Have the campus population and activities change automatically throughout the day.

| Time     | Campus activity                             |
| -------- | ------------------------------------------- |
| 6 AM     | Joggers, dog walkers, maintenance staff     |
| 8 AM     | Coffee cups and students heading to class   |
| Noon     | Busy steps, lunches, conversations          |
| 3 PM     | Lawn games, reading, campus tours           |
| 6 PM     | Friends meeting after class                 |
| 9 PM     | Students heading toward Butler              |
| Midnight | A handful of night owls and glowing windows |
| 3 AM     | An almost empty, peaceful campus            |

Weekends, holidays, and semester breaks would have their own rhythms.
