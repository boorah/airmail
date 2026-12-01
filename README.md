# Airmail

A paper plane, folded from a letter, flies across a pop-up book of the Indian states the traveller visited in 2026.
Scrolling flies it along a set route. Each state lies flat on the page, springs up on its hinges as the plane arrives,
and folds back down behind it. Built with the `papercraft` skill (three.js r187 from the jsDelivr CDN, so it needs an
internet connection).

The journey comes from `itinerary.js` (the 2026 legs, hard-coded; a Google Maps Timeline upload is planned but
not built): unique states in first-visit order, sized by visits, home = Delhi.

| # | State | Span (z) | Landmark | Signature |
|---|---|---|---|---|
| I | Assam | 50 → −58 | Rang Ghar (−28.5) | the plane flies over the braided Brahmaputra (sand chars, kash, country boats); a batsora on the red road to the painted namghar front, a village namghar, bamboo homesteads and paddy; a tea garden with pluckers; chang ghar; Kaziranga rhinos and elephants; low misty hills. Pieces from `states/assam-pieces.js`, previewed in the piece lab (`lab.html`) |
| II | Bihar | −58 → −130 | Mahabodhi + Bodhi tree (−113) | flat paddy grid, palmyra lines on bunds, Madhubani huts, Golghar, Nalanda's stepped bricks |
| III | Himachal | −130 → −220 | Kath-Kuni temple tower (−168) | a valley between deodar ridges and big snow peaks, Kath-Kuni village, Hidimba-like pagoda, orchards, Shimla houses |
| IV | Delhi | −220 → −316 | India Gate (−302, flown through) | Old Delhi lanes with wires, rickshaws, autos; Red Fort + Lahori Gate; elevated metro; green avenue |
| V | Uttar Pradesh | −316 → −388 | Taj Mahal (−375) | golden-hour Varanasi ghats, havelis, shikharas, boats; Rumi Darwaza |
| VI | Ladakh | −388 → −460 | Thiksey (−414) | broad striped scree massifs over grey gravel, chortens, prayer flags, Nubra dunes + Bactrian camels, Pangong blue |

## Run

```sh
cd ~/Dev/airmail && python3 -m http.server 8080
# open http://localhost:8080, click once for sound
```

- Scroll (wheel, trackpad, touch, arrow keys, space or page keys) to fly; scroll back to close the pages.
- Move the mouse (or a finger) to steer a little. Tap a piece to make it hop, a landmark for confetti, the plane for a
  barrel roll. `M` or the letter card's toggle mutes; each state has its own score and accent plus recorded CC0 ambience loops (`audio/`, credits in `audio/README.md`).

URL switches: `?at=<z>` starts the plane at z; `?noui` hides the paper UI; `?test` shows the material test card;
`?capture` makes the plane fly itself on the fixed clock (−7 units/s after 1.2 s).

## Files

| File | What |
|---|---|
| `scene.js` | the engine: route, flight + camera, rise/fold (spring tuning), wake effects, confetti, light/music/life crossfades, streaming builds, input |
| `states/<id>.js` | one module per state (contract: `states/CONTRACT.md`): palette, ground, pieces, landmark, light, life, music |
| `states/assam-pieces.js` | Assam's piece makers (namghar front, batsora, village namghar, bamboo, tea garden, rhino, elephant, country boat, areca) |
| `lab.html`, `lab.js` | the piece lab: each piece alone under its state's light, rendered on its own before it goes on the map |
| `itinerary.js` | the 2026 legs → states, visits, home |
| `plane.js`, `kit.js`, `audio.js` | the plane model, generic outline helpers, the per-state sound engine |
| `index.html` | the page and paper UI (title, chapter captions, the letter with postmarks, end card) |
| `harness.js`, `lib/` | copied from the papercraft skill; keep unchanged |
| `audio/` | per-state ambience loops (the original Freesound downloads stay local in `audio-src/`, not in the repo) |
| `archive/` | the old meadow/desert chapters and `archive/first-pass/` (the first-pass states), technique reference only |

## Review frames

```sh
.venv/bin/python ~/.agents/skills/papercraft/scripts/capture.py . taj:time=3 --page "index.html?noui&at=-358" --out frames/journey
.venv/bin/python ~/.agents/skills/papercraft/scripts/measure.py frames/journey/taj.png
```
