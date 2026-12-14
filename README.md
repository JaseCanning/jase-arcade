# Jase's Arcade

A friends-only retro arcade cabinet hub hosted on GitHub Pages.

- **Live Arcade Hub:** `https://jasecanning.github.io/jase-arcade/`
- **Current Cabinets:**
  - **Space Invaders (1978)** — hardware-faithful 224×256 1-bit framebuffer, cellophane overlay, 55-alien ripple march, 15-shot UFO scoring table, destructible shields, and synthesized Web Audio.
  - **Galaxian (1979)** — hardware-faithful 224×256 vertical RGB CRT, scrolling twinkling starfield, 46-alien swooping convoy, flagship escort scoring (150–800), and synthesized Web Audio.
  - **Galaga (1981)** — hardware-faithful 224×288 vertical RGB CRT sequel to Galaxian, twinkling 3-layer starfield, 5-wave entry choreography, Boss Galaga Tractor Beam & Dual Fighter rescue, Challenging Stages with 10,000-pt Perfect bonus, end-of-game hit-miss ratio results, Namco WSG Web Audio synth, and Easy/Normal/Hard/Very Hard difficulty.
  - **Defender (1981)** — hardware-faithful 320×240 horizontal CRT, full-world wraparound scanner, multicolored streak laser, all 6 Williams enemy classes, humanoid abduction & mid-air rescues, smart bombs, hyperspace, and Easy/Normal/Hard difficulty.
  - **Out Run (1986)** — hardware-faithful 320×224 Sega Super-Scaler CRT, 15 branching stages with live dual-road forks, 5 Goal endings (A–E), FM car radio music selector (Passing Breeze, Magical Sound Shower, Splash Wave), LO/HI gearbox, traffic AI, and Easy/Normal/Hard/Very Hard difficulty.
  - **Pac-Man (1980)** — hardware-faithful 224×288 vertical CRT, exact 244-pellet maze, authentic Blinky/Pinky/Inky/Clyde AI (Cruise Elroy, UP-overflow targeting, scatter/chase waves, red-zone intersections), all 3 coffee-break intermissions, Namco WSG Web Audio synth, Speedup Hack DIP, and Easy/Normal/Hard/Very Hard difficulty.
  - **Asteroids (1979)** — hardware-faithful 1024×768 DVG monochrome vector CRT with phosphor bloom, exact 4 Atari rock silhouettes, Newtonian thrust & drag, hyperspace with malfunction risk, Large & Small saucers, 3-initial Top-10 high-score table, accelerating discrete analog heartbeat & LFSR Web Audio synth, and Easy/Normal/Hard/Very Hard difficulty.
  - **Frogger (1981)** — hardware-faithful 224×256 vertical RGB CRT, 5 highway traffic lanes & 5 river lanes, diving turtles, river & home-bay alligators, median & log snakes, otters, Pink Lady Frog escort & Bonus Fly, 60-tick timer, AY-3-8910 PSG Web Audio music & SFX, and Easy/Normal/Hard/Very Hard difficulty.
  - **Centipede (1981)** — hardware-faithful 240×256 vertical CRT, 12 rotating Atari neon wave palettes, splitting centipedes with poison-mushroom dives and anti-camping side heads, distance-scored spiders (300/600/900), 2-hit mushroom-dropping fleas, mushroom-poisoning scorpions (1000), end-of-life 5-pt mushroom regeneration, hybrid trackball mouse & keyboard controls, 3-initial Top-8 high-score table, POKEY Web Audio synth, and Easy/Normal/Hard/Very Hard difficulty.
  - **Donkey Kong (1981)** — hardware-faithful 224×256 vertical RGB CRT, all 4 authentic stages (25m Barrels, 50m Pie Factory, 75m Elevators, 100m Rivets), hammers & Pauline bonus items, classic cutscenes, 3-initial high-score table, synthesized Web Audio, JP/US stage sequence DIP, and Easy/Normal/Hard/Very Hard difficulty.
  - **Tempest (1981)** — hardware-faithful 768×1024 vertical Color Quadrascan X-Y vector CRT with phosphor bloom, all 16 authentic 3D tube webs, 6 color banks (including Invisible & Green levels), Flippers, Tankers, Spikers & Spikes, rail-riding rainbow Fuseballs, lane-shocking Pulsars, 2-charge Superzapper, 3D warp tunnels, "Rate Yourself" starting level selector, hybrid mouse/wheel spinner & keyboard controls, Dual-POKEY Web Audio synth, and Easy/Normal/Hard/Very Hard difficulty.

## Updating the Passphrase

`gate.js` checks passphrases against the SHA-256 hex digest (`passHash`) stored in `arcade-config.js` so no plaintext passphrase is kept in the repository. (Because GitHub Pages serves static files, treat this as a casual friends-only door latch rather than strong server authentication.)

To change the passphrase:
1. Choose a new passphrase and generate its SHA-256 hex hash (trimmed, lowercase):
   ```bash
   node -e "console.log(require('crypto').createHash('sha256').update('your-new-passphrase').digest('hex'))"
   ```
2. Replace `passHash` in `arcade-config.js` (or set `passHash: ""` to disable the lock screen).
3. Commit and push to `main`.

## Sharing an Invite Link

Friends can either enter the passphrase once on the lock screen or open a one-click unlock link using the URL fragment:

```text
https://jasecanning.github.io/jase-arcade/#key=<passphrase>
```

Once unlocked, the `#key=` parameter is immediately stripped from the address bar and the unlocked state is remembered in `localStorage`.

## Adding More Games Later

1. Put your new self-contained game under `games/<slug>/index.html` (and include `../../arcade-config.js` + `../../gate.js` if you want direct game URLs gated too).
2. Add an entry to the `games` array in `arcade-config.js`:
   ```js
   {
     id: "my-next-game",
     title: "MY NEXT GAME",
     year: "1981",
     maker: "ARCADE STUDIO",
     players: "1-2P",
     path: "./games/my-next-game/index.html",
     hiScoreKey: "my_next_game_hi_score_v1",
     badge: "CABINET #02",
     description: "Short description of the cabinet.",
     controls: "Arrows Move · Space Fire"
   }
   ```
3. Commit and push to `main` — the new cabinet card appears automatically on the home page.
