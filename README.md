# Four Seasons at Columbia's 116th Campus

Built to test ChatGPT 6.3 Astra (High). Count me _very_ impressed. This would've taken me 3-4 months with 'Medium Effort'. Inspired by [Heramb Chaudhari's project](https://github.com/Herambchaudhari/startup-city-snow/).

[See it here](https://demo.nikhil.io/morningside/). There's a small macOS app for wallpaper as well (TODO: releases)

## Development

JavaScript, RsBuild, WebGL, Swift.

```bash
# Install deps
pnpm i

# Start development server
pnpm dev

# Build for web
pnpm build

# Build for macOS
pnpm mac
open dist/MorningSide.app
```

**macOS**: The columns icon in the menu bar opens **Customize**, **Next View**, **Pause or Resume** and **Quit MorningSide**. Close Customize to put the same scene back behind your desktop icons on the primary display. Quit to reveal your regular wallpaper.

The app bundles the WebGL scene in a Swift WebKit window. It follows New York time, uses seasonal weather offline and skips analytics. The build is signed locally for your Mac. Battery use hasn't been measured lol.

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

Idea was to make it a rich and living world.

## 1. Campus life

- **A dog walker**, occasionally stopping while the dog investigates something.
- Students sitting on picnic blankets on South Lawn.
- Friends waving at each other from a distance.
- Someone feeding pigeons, with the pigeons scattering when people approach.
- Students taking graduation photographs in front of Alma Mater.
- A campus tour guide leading a small group.
- Someone running late for class, backpack bouncing.
- Couples holding hands.
- Students carrying umbrellas when it rains.
- A little coffee cart with a queue.

## 2. Weather and atmosphere

- **Live NYC weather** with an optional manual override.
- Rain creating puddles that reflect buildings and lamps.
- Snow accumulating gradually on steps, benches, and rooftops.
- Footprints in fresh snow.
- Falling cherry blossoms in spring.
- Autumn leaves occasionally blowing across the plaza in little spirals.
- Moving cloud shadows across the lawns.
- Fireflies on summer evenings.
- Visible breath on cold winter mornings.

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

And, of course, **the hidden owl in Alma Mater's robes** as an Easter egg -- TODO

## 4. Small interactive delights

- Click a student to follow them around campus.
- Click a building to learn a little about its history.
- Click a bench to sit down and watch the world go by.
- Double-click the grass to make pigeons scatter.
- Give randomly generated students persistent personalities and routines.
- Occasionally encounter the same student throughout the day.

## 5. Soundscape

An optional, subtle, spatial audio layer.

- Footsteps on stone and brick.
- Distant conversations.
- Birds chirping.
- Fountain water.
- Wind through the trees.
- Rain against umbrellas.
- Distant Manhattan traffic.
- Chapel bells.

## 6. The Mac experience

- **Screensaver mode** with no visible controls.
- **Cinematic mode** with slow, seamless transitions between viewpoints.
- **Time-lapse mode** that compresses an entire day into five minutes.
- **Postcard mode** that exports a high-resolution image with the date, time, and *Four Seasons at Columbia* in Trajan Pro.
- A miniature desktop clock displaying campus time.

## 7. My favorite idea — a living academic calendar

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
