# Four Seasons at Columbia

A small simulation of the heart of Columbia University's Morningside Campus. [See it in action here](https://demo.nikhil.io/morningside/). See [the Releases page](https://github.com/afreeorange/MorningSide/releases) for web and macOS wallpaper apps.

Built with ChatGPT 6.3 Astra to explore WebGL (count me _very_ impressed: this would've taken me 3-4 months with 'Medium Effort'.) Inspired by [Heramb Chaudhari's project](https://github.com/Herambchaudhari/startup-city-snow/).

## Mac Wallpaper

Requires an Apple Silicon Mac (M1 or later) running macOS 27.2 or later.

### Install

The app is ad hoc signed and not notarized by Apple, so macOS will block it the first time. These steps tell macOS you trust it. You only do this once.

1. Download `MorningSide-<version>-macOS-arm64.zip` from [the Releases page](https://github.com/afreeorange/MorningSide/releases).
2. Double-click the ZIP to unzip it. Drag `MorningSide.app` into your Applications folder.
3. Double-click `MorningSide.app`. macOS says it can't verify the app. Click **Done** (not Move to Trash).
4. Open **System Settings → Privacy & Security** and scroll down to the Security section. Next to "MorningSide was blocked to protect your Mac", click **Open Anyway**.
5. Enter your password or use Touch ID, then click **Open Anyway** once more.

Right-click → Open no longer skips this check on macOS 15 and later. If you're comfortable with Terminal, this does the same thing as steps 3–5:

```bash
xattr -dr com.apple.quarantine /Applications/MorningSide.app
```

If you'd rather not trust a downloaded build, build it yourself (see [Development](#development)). Builds made on your own Mac don't trigger the warning.

### Usage

There's no Dock icon. Look for the Roman columns icon in the menu bar. From there you can change the view, season, weather, time, crowd and sound, or quit.

To uninstall, quit from the menu bar and delete `MorningSide.app`. To also clear saved settings, run `defaults delete io.nikhil.MorningSide`.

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

JavaScript, RsBuild, WebGL, Swift. The macOS app bundles the WebGL scene in a Swift WebKit window.

```bash
# Install deps
pnpm i

# Start development server
pnpm dev

# Build for web
pnpm build

# Build for macOS
pnpm mac
```

Now see `dist/`

## Deployment

```bash
# Will build the SPA and Mac App. You can only run the Mac app locally (no signatures)
pnpm run deploy
```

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

- [x] A dog walker, occasionally stopping while the dog investigates something.
- [x] Students sitting on picnic blankets on South Lawn.
- [ ] Friends waving at each other from a distance.
- [ ] Someone feeding pigeons, with the pigeons scattering when people approach.
- [ ] Students taking graduation photographs in front of Alma Mater.
- [x] A campus tour guide leading a small group.
- [ ] Someone running late for class, backpack bouncing.
- [x] Couples holding hands.
- [ ] Students carrying umbrellas when it rains.
- [x] A little coffee cart with a queue.

## 2. Weather and atmosphere

- [x] Live NYC weather with an optional manual override.
- [x] Rain creating puddles that reflect buildings and lamps.
- [ ] Snow accumulating gradually on steps, benches, and rooftops.
- [x] Footprints in fresh snow.
- [ ] Falling cherry blossoms in spring.
- [ ] Autumn leaves occasionally blowing across the plaza in little spirals.
- [ ] Moving cloud shadows across the lawns.
- [ ] Fireflies on summer evenings.
- [x] Visible breath on cold winter mornings.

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

- [x] Footsteps on stone and brick.
- [ ] Distant conversations.
- [x] Birds chirping.
- [x] Fountain water.
- [x] Wind through the trees.
- [x] Rain against umbrellas.
- [ ] Distant Manhattan traffic.
- [x] Chapel bells.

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
