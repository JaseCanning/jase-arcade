// Jase's Arcade — Central Configuration & Game Catalog
//
// How to change the passphrase:
//   1. Pick a new passphrase (trimmed, lowercase).
//   2. Compute its SHA-256 hex digest, e.g. in a terminal:
//        node -e "console.log(require('crypto').createHash('sha256').update('YOUR-PASSPHRASE').digest('hex'))"
//      Or in your browser console:
//        await ARCADE_GATE.sha256Hex('YOUR-PASSPHRASE')
//   3. Paste the 64-char hex string into `passHash` below, or set `passHash: ""` to disable the gate.
//   (Never store your plaintext passphrase in this file!)

window.ARCADE_CONFIG = {
  title: "JASE'S ARCADE",
  subtitle: "PRIVATE RETRO CABINET COLLECTION",
  passHash: "71d4307f7578552621137c4e5bb72c90bea48cec6c5c25f40c5ac210b054b760",
  storageKey: "jase_arcade_unlocked_v1",
  sessionKey: "jase_arcade_session_key_v1",
  games: [
    {
      id: "space-invaders",
      title: "SPACE INVADERS",
      year: "1978",
      maker: "TAITO / MIDWAY",
      players: "1-2P",
      path: "./games/space-invaders/index.html",
      hiScoreKey: "space_invaders_1978_hi_score_v1",
      scoreWrap: 10000,
      badge: "CABINET #01",
      description: "Hardware-faithful 1978 arcade replica with 224x256 cellophane CRT, 55-invader ripple march, 15-shot UFO scoring, destructible bunkers, and Web Audio analog synth.",
      controls: "Arrows / A-D Move · Space Fire · F Fullscreen"
    },
    {
      id: "galaxian",
      title: "GALAXIAN",
      year: "1979",
      maker: "NAMCO / MIDWAY",
      players: "1-2P",
      path: "./games/galaxian/index.html",
      hiScoreKey: "galaxian_1979_hi_score_v1",
      scoreWrap: 1000000,
      badge: "CABINET #02",
      description: "Hardware-faithful 1979 RGB arcade replica with 224x256 vertical CRT, scrolling twinkling starfield, 46-alien swooping convoy, flagship escort bonuses (150-800), and synthesized analog audio.",
      controls: "Arrows / A-D Move · Space Fire · F Fullscreen"
    },
    {
      id: "galaga",
      title: "GALAGA",
      year: "1981",
      maker: "NAMCO / MIDWAY",
      players: "1-2P",
      path: "./games/galaga/index.html",
      hiScoreKey: "galaga_1981_hi_score_v1",
      scoreWrap: 10000000,
      badge: "CABINET #03",
      description: "Hardware-faithful 1981 sequel to Galaxian with 224x288 vertical CRT, 5-wave entry choreography, Boss Galaga tractor beam & Dual Fighter rescue, Challenging Stages, accuracy results, and Easy/Normal/Hard/Very Hard difficulty.",
      controls: "Arrows / A-D Move · Space Fire · F Fullscreen"
    },
    {
      id: "defender",
      title: "DEFENDER",
      year: "1981",
      maker: "WILLIAMS",
      players: "1-2P",
      path: "./games/defender/index.html",
      hiScoreKey: "defender_1981_hi_score_v1",
      scoreWrap: 1000000,
      badge: "CABINET #04",
      description: "Hardware-faithful 1981 horizontal CRT replica with wraparound planet scanner, multicolored streak laser, all 6 enemy classes, humanoid rescues, smart bombs, hyperspace, and Easy/Normal/Hard difficulty.",
      controls: "Arrows / WASD Fly · Space Laser · B Bomb · H Hyper"
    },
    {
      id: "outrun",
      title: "OUT RUN",
      year: "1986",
      maker: "SEGA",
      players: "1P",
      path: "./games/outrun/index.html",
      hiScoreKey: "outrun_1986_hi_score_v1",
      scoreWrap: 100000000,
      badge: "CABINET #05",
      description: "Hardware-faithful 1986 Sega Super-Scaler replica with 15 branching stages, dual-road forks, 5 Goal endings, FM car radio music selector, LO/HI gearbox, and Easy/Normal/Hard/Very Hard difficulty.",
      controls: "Arrows / WASD Drive · Space/Shift Gear LO/HI · F Fullscreen"
    },
    {
      id: "pacman",
      title: "PAC-MAN",
      year: "1980",
      maker: "NAMCO / MIDWAY",
      players: "1-2P",
      path: "./games/pacman/index.html",
      hiScoreKey: "pacman_1980_hi_score_v1",
      scoreWrap: 1000000,
      badge: "CABINET #06",
      description: "Hardware-faithful 1980 vertical CRT replica with exact 244-pellet maze, Blinky/Pinky/Inky/Clyde ghost AI (Cruise Elroy & UP-overflow bug), 3 coffee-break intermissions, Namco WSG audio, and Easy/Normal/Hard/Very Hard difficulty.",
      controls: "Arrows / WASD Steer · 1/2 Start · P Pause · F Fullscreen"
    },
    {
      id: "asteroids",
      title: "ASTEROIDS",
      year: "1979",
      maker: "ATARI",
      players: "1-2P",
      path: "./games/asteroids/index.html",
      hiScoreKey: "asteroids_1979_hi_score_v1",
      scoreWrap: 1000000,
      badge: "CABINET #07",
      description: "Hardware-faithful 1979 DVG monochrome vector CRT replica with phosphor bloom, exact 4 asteroid shapes, Newtonian thrust & drag, hyperspace, Large & Small saucers, 3-initial high-score table, accelerating heartbeat synth, and Easy/Normal/Hard/Very Hard difficulty.",
      controls: "Arrows / WASD Rotate & Thrust · Space Fire · H / Shift Hyper"
    },
    {
      id: "frogger",
      title: "FROGGER",
      year: "1981",
      maker: "KONAMI / SEGA",
      players: "1-2P",
      path: "./games/frogger/index.html",
      hiScoreKey: "frogger_1981_hi_score_v1",
      scoreWrap: 1000000,
      badge: "CABINET #08",
      description: "Hardware-faithful 1981 vertical CRT replica with 5 highway & 5 river lanes, diving turtles, alligators, median & log snakes, otters, Lady Frog & Fly bonuses, AY-3-8910 PSG music, and Easy/Normal/Hard/Very Hard difficulty.",
      controls: "Arrows / WASD Hop · 1/2 Start · P Pause · F Fullscreen"
    },
    {
      id: "centipede",
      title: "CENTIPEDE",
      year: "1981",
      maker: "ATARI",
      players: "1-2P",
      path: "./games/centipede/index.html",
      hiScoreKey: "centipede_1981_hi_score_v1",
      scoreWrap: 1000000,
      badge: "CABINET #09",
      description: "Hardware-faithful 1981 vertical CRT replica with 12 rotating neon wave palettes, splitting centipedes & poison dives, 300/600/900 spiders, 2-hit fleas, mushroom-poisoning scorpions, mushroom regeneration, trackball mouse/keyboard controls, POKEY audio, and Easy/Normal/Hard/Very Hard difficulty.",
      controls: "Arrows / WASD / Mouse Move · Space / Click Fire · F Fullscreen"
    },
    {
      id: "donkey-kong",
      title: "DONKEY KONG",
      year: "1981",
      maker: "NINTENDO",
      players: "1-2P",
      path: "./games/donkey-kong/index.html",
      hiScoreKey: "donkey_kong_1981_hi_score_v1",
      scoreWrap: 1000000,
      badge: "CABINET #10",
      description: "Hardware-faithful 1981 vertical RGB CRT replica with all 4 stages (25m Barrels, 50m Pie Factory, 75m Elevators, 100m Rivets), hammers, bonus items, authentic cutscenes, 3-initial high-score table, synthesized Web Audio, and Easy/Normal/Hard/Very Hard difficulty.",
      controls: "Arrows / WASD Move & Climb · Space Jump · F Fullscreen"
    },
    {
      id: "tempest",
      title: "TEMPEST",
      year: "1981",
      maker: "ATARI",
      players: "1-2P",
      path: "./games/tempest/index.html",
      hiScoreKey: "tempest_1981_hi_score_v1",
      scoreWrap: 10000000,
      badge: "CABINET #11",
      description: "Hardware-faithful 1981 vertical Color Quadrascan vector CRT replica with all 16 authentic 3D tube webs, 6 color banks (including Invisible & Green), Flippers, Tankers, Spikers, Fuseballs, Pulsars, Superzapper, warp tunnels, Rate Yourself level select, Dual-POKEY synth, and Easy/Normal/Hard/Very Hard difficulty.",
      controls: "Arrows / A-D / Mouse Spin · Space Fire · X / Shift Superzapper · F Fullscreen"
    }
  ]
};
