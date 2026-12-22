import type { Game, Platform } from "./types";

type CoverTheme =
  | "racing"
  | "space"
  | "horror"
  | "cyber"
  | "puzzle"
  | "adventure"
  | "arcade"
  | "creative";

type Palette = {
  sky: string;
  sky2: string;
  mid: string;
  accent: string;
  ink: string;
  glow: string;
  paper: string;
};

const THEME_KEYWORDS: Array<{ theme: CoverTheme; words: string[] }> = [
  {
    theme: "horror",
    words: [
      "horror",
      "mystery",
      "haunted",
      "sanatorium",
      "hospital",
      "nightmare",
      "ghost",
      "undead",
      "vampire",
    ],
  },
  {
    theme: "space",
    words: [
      "space",
      "sci-fi",
      "scifi",
      "sci fi",
      "orbital",
      "jupiter",
      "jovian",
      "planet",
      "galaxy",
      "starship",
      "spaceship",
      "cosmos",
      "lunar",
      "asteroid",
      "mmo",
    ],
  },
  {
    theme: "racing",
    words: [
      "racing",
      "race",
      "driving",
      "drive",
      "kart",
      "drift",
      "rally",
      "grand prix",
      "prix",
      "downhill",
      "bike",
      "biking",
      "cycling",
      "ski",
      "skiing",
      "snowboard",
      "sled",
      "jetski",
      "off-road",
      "offroad",
      "4x4",
      "jeep",
      "superbike",
      "marble",
      "rc car",
      "speed",
      "sprint",
      "tour",
    ],
  },
  {
    theme: "puzzle",
    words: [
      "puzzle",
      "chess",
      "strategy",
      "labyrinth",
      "deduction",
      "logic",
      "match-3",
      "match 3",
      "tile",
      "sokoban",
    ],
  },
  {
    theme: "cyber",
    words: [
      "cyber",
      "neon",
      "shooter",
      "fps",
      "combat",
      "mech",
      "mecha",
      "wars",
      "patrol",
      "heist",
      "stealth",
      "artillery",
      "tank",
      "brawler",
      "action",
      "survivors",
    ],
  },
  {
    theme: "creative",
    words: [
      "music",
      "toy",
      "creative",
      "art",
      "interactive",
      "garden",
      "gardening",
      "cat",
      "bee",
      "nature",
      "casual",
      "sandbox",
      "physics",
      "educational",
      "petting",
    ],
  },
  {
    theme: "arcade",
    words: [
      "arcade",
      "platformer",
      "parkour",
      "runner",
      "scramble",
      "party",
      "endless",
    ],
  },
  {
    theme: "adventure",
    words: [
      "adventure",
      "simulation",
      "sim",
      "exploration",
      "explore",
      "flight",
      "flying",
      "diving",
      "open world",
      "voyage",
      "world",
      "reef",
      "mountain",
      "fjord",
      "sea",
      "ocean",
      "rpg",
      "dungeon",
      "sports",
      "football",
      "hockey",
      "pool",
      "cricket",
      "ride",
      "rollercoaster",
    ],
  },
];

const PALETTES: Record<CoverTheme, Palette[]> = {
  racing: [
    { sky: "#1b2433", sky2: "#31445f", mid: "#d9a15b", accent: "#f25c3d", ink: "#0d1118", glow: "#ffe1a8", paper: "#f4efe6" },
    { sky: "#10261f", sky2: "#1f4a3a", mid: "#7dba7a", accent: "#f0c14a", ink: "#081410", glow: "#d9f3c8", paper: "#eef6ea" },
    { sky: "#2a1630", sky2: "#5a2a4a", mid: "#e07a5f", accent: "#f2cc8f", ink: "#140910", glow: "#ffd6c9", paper: "#fff4ea" },
    { sky: "#1a2744", sky2: "#3d5a80", mid: "#98c1d9", accent: "#ee6c4d", ink: "#0b1220", glow: "#e0fbfc", paper: "#f7fbff" },
    { sky: "#2b2118", sky2: "#6b4a2b", mid: "#c9844a", accent: "#f4d35e", ink: "#140e09", glow: "#ffe8b0", paper: "#fff6e8" },
  ],
  space: [
    { sky: "#070b1a", sky2: "#1b2450", mid: "#5b6cff", accent: "#f4a261", ink: "#04060f", glow: "#c9d4ff", paper: "#eef1ff" },
    { sky: "#0b1020", sky2: "#243056", mid: "#7bdff2", accent: "#f72585", ink: "#050814", glow: "#d7f8ff", paper: "#f4fbff" },
    { sky: "#12081c", sky2: "#3a1d5c", mid: "#9b5de5", accent: "#00f5d4", ink: "#090410", glow: "#ead7ff", paper: "#f8f2ff" },
    { sky: "#08141c", sky2: "#16384a", mid: "#4cc9f0", accent: "#ffd166", ink: "#040b10", glow: "#caf0f8", paper: "#f3fbff" },
    { sky: "#140c18", sky2: "#3d2450", mid: "#ff6b6b", accent: "#ffe66d", ink: "#0a060c", glow: "#ffd6d6", paper: "#fff6f4" },
  ],
  horror: [
    { sky: "#0d1210", sky2: "#24302a", mid: "#6d7d72", accent: "#c9b48a", ink: "#070908", glow: "#dfe7df", paper: "#eef1ec" },
    { sky: "#140e12", sky2: "#3a2430", mid: "#8a5a68", accent: "#d9c2a3", ink: "#0a0708", glow: "#f0ddd0", paper: "#f7efe8" },
    { sky: "#10141a", sky2: "#2a3340", mid: "#6b7c8f", accent: "#b08968", ink: "#080a0d", glow: "#d5dde6", paper: "#eef2f6" },
    { sky: "#16120e", sky2: "#3b3228", mid: "#8c7a62", accent: "#c44536", ink: "#0b0907", glow: "#eadcc8", paper: "#f6efe6" },
    { sky: "#0c1214", sky2: "#1f3336", mid: "#4f6d70", accent: "#e9c46a", ink: "#06090a", glow: "#d7ecec", paper: "#eef6f6" },
  ],
  cyber: [
    { sky: "#0a0614", sky2: "#24104a", mid: "#ff2e88", accent: "#00f0ff", ink: "#05030a", glow: "#ffd6ec", paper: "#f8f0ff" },
    { sky: "#071018", sky2: "#123044", mid: "#3dffb5", accent: "#ff4d6d", ink: "#04080c", glow: "#d4fff0", paper: "#f2fffa" },
    { sky: "#120814", sky2: "#3a1438", mid: "#ff7a18", accent: "#7b2cbf", ink: "#08040a", glow: "#ffe0c2", paper: "#fff6ee" },
    { sky: "#081018", sky2: "#1a2848", mid: "#4cc9f0", accent: "#f72585", ink: "#04070c", glow: "#d6f3ff", paper: "#f3fbff" },
    { sky: "#100c08", sky2: "#3a2414", mid: "#ffb703", accent: "#fb8500", ink: "#080604", glow: "#ffe8b0", paper: "#fff8ea" },
  ],
  puzzle: [
    { sky: "#1d2a24", sky2: "#31483d", mid: "#d8c3a5", accent: "#e07a5f", ink: "#101612", glow: "#f3e6d0", paper: "#fbf6ee" },
    { sky: "#1c2433", sky2: "#33415c", mid: "#e9c46a", accent: "#2a9d8f", ink: "#0d121a", glow: "#fff1c9", paper: "#f8f4ea" },
    { sky: "#2a2118", sky2: "#4a3b2a", mid: "#f4a261", accent: "#264653", ink: "#140f0b", glow: "#ffe0c2", paper: "#fff6ea" },
    { sky: "#1a2230", sky2: "#2f3e56", mid: "#90caf9", accent: "#ffb703", ink: "#0c1018", glow: "#e3f2fd", paper: "#f5f9ff" },
    { sky: "#241c28", sky2: "#43344c", mid: "#cdb4db", accent: "#ffc8dd", ink: "#120e14", glow: "#f3e8ff", paper: "#fbf6ff" },
  ],
  adventure: [
    { sky: "#87b7d8", sky2: "#d7ecf7", mid: "#3d6b4f", accent: "#e9c46a", ink: "#1b2a22", glow: "#fff6d8", paper: "#f7fbff" },
    { sky: "#f0b27a", sky2: "#f8e1c4", mid: "#6b4f3a", accent: "#2a9d8f", ink: "#2a1c12", glow: "#fff1dc", paper: "#fff8f0" },
    { sky: "#7aa2c4", sky2: "#d5e6f2", mid: "#4f6d7a", accent: "#e76f51", ink: "#1a242c", glow: "#eef6fb", paper: "#f7fbfe" },
    { sky: "#9ad1c8", sky2: "#e5f6f2", mid: "#2f5d50", accent: "#f4a261", ink: "#16302a", glow: "#f3fffb", paper: "#f4fffb" },
    { sky: "#c9a27a", sky2: "#f3e0c8", mid: "#5c6b4a", accent: "#bc6c25", ink: "#24180f", glow: "#fff4e4", paper: "#fffaf3" },
  ],
  arcade: [
    { sky: "#1a1030", sky2: "#3d1f6d", mid: "#ff5d8f", accent: "#ffe66d", ink: "#0c0818", glow: "#ffd6e6", paper: "#fff4f8" },
    { sky: "#102018", sky2: "#1f4d38", mid: "#7dffb3", accent: "#ff9f1c", ink: "#08120c", glow: "#d9ffe9", paper: "#f3fff8" },
    { sky: "#1c1430", sky2: "#3a2a68", mid: "#4cc9f0", accent: "#f72585", ink: "#0c0818", glow: "#d7f4ff", paper: "#f4fbff" },
    { sky: "#20140c", sky2: "#5a3218", mid: "#ffb703", accent: "#fb8500", ink: "#100a06", glow: "#ffe8b0", paper: "#fff8ea" },
    { sky: "#141828", sky2: "#2c3a68", mid: "#80ed99", accent: "#ff6b6b", ink: "#0a0c14", glow: "#ddffe6", paper: "#f5fff8" },
  ],
  creative: [
    { sky: "#f6d6c9", sky2: "#fff1e8", mid: "#e07a5f", accent: "#3d405b", ink: "#2b211c", glow: "#fff8f2", paper: "#fffaf6" },
    { sky: "#d8f3dc", sky2: "#f1faee", mid: "#52b788", accent: "#1b4332", ink: "#1b2a22", glow: "#f7fff8", paper: "#f7fff8" },
    { sky: "#cde7f0", sky2: "#f1fafe", mid: "#4895ef", accent: "#f72585", ink: "#1a2430", glow: "#f4fbff", paper: "#f7fcff" },
    { sky: "#fde2e4", sky2: "#fff5f6", mid: "#e5989b", accent: "#6d597a", ink: "#2a1c22", glow: "#fff8f8", paper: "#fffafb" },
    { sky: "#faedcd", sky2: "#fff8e8", mid: "#d4a373", accent: "#6b705c", ink: "#2a2418", glow: "#fffaf0", paper: "#fffdf6" },
  ],
};

const PLATFORM_TINT: Record<Platform, string> = {
  web: "#ffffff",
  "vibe-coding": "#d7c4ff",
  spawn: "#9af0d0",
  itch: "#ffb4a2",
  steam: "#9bb7d4",
  other: "#f4efe6",
};

export function createCoverArt(game: Game): SVGSVGElement {
  const hash = hashString(game.id || game.title);
  const theme = classifyTheme(game);
  const palettes = PALETTES[theme];
  const palette = palettes[hash % palettes.length];
  const variant = (hash >>> 8) % 4;
  const uid = `c${hash.toString(16)}`;

  const svg = svgEl("svg");
  svg.setAttribute("viewBox", "0 0 640 360");
  svg.setAttribute("class", "cover-art");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  svg.setAttribute("preserveAspectRatio", "xMidYMid slice");

  const defs = svgEl("defs");
  defs.append(
    linearGradient(`${uid}-sky`, palette.sky, palette.sky2, hash % 2 === 0),
    radialGradient(`${uid}-glow`, palette.glow, palette.sky2),
  );
  svg.append(defs);

  svg.append(rect(0, 0, 640, 360, `url(#${uid}-sky)`));
  svg.append(circle(90 + (hash % 80), 48 + ((hash >>> 4) % 36), 70, `url(#${uid}-glow)`, 0.55));

  switch (theme) {
    case "racing":
      drawRacing(svg, palette, hash, variant);
      break;
    case "space":
      drawSpace(svg, palette, hash, variant);
      break;
    case "horror":
      drawHorror(svg, palette, hash, variant);
      break;
    case "cyber":
      drawCyber(svg, palette, hash, variant);
      break;
    case "puzzle":
      drawPuzzle(svg, palette, hash, variant);
      break;
    case "adventure":
      drawAdventure(svg, palette, hash, variant);
      break;
    case "arcade":
      drawArcade(svg, palette, hash, variant);
      break;
    case "creative":
      drawCreative(svg, palette, hash, variant);
      break;
  }

  svg.append(rect(0, 0, 640, 360, PLATFORM_TINT[game.platform], 0.06));
  svg.append(rect(0, 300, 640, 60, palette.ink, 0.18));
  return svg;
}

function classifyTheme(game: Game): CoverTheme {
  const haystack = `${game.genre} ${game.title} ${game.platform}`.toLowerCase();

  for (const entry of THEME_KEYWORDS) {
    if (entry.words.some((word) => haystack.includes(word))) {
      return entry.theme;
    }
  }

  if (game.platform === "spawn") return "arcade";
  if (game.platform === "steam") return "adventure";
  if (game.platform === "vibe-coding") return "creative";

  const fallback: CoverTheme[] = [
    "adventure",
    "arcade",
    "racing",
    "creative",
    "puzzle",
    "space",
  ];
  return fallback[hashString(game.id) % fallback.length];
}

function drawRacing(svg: SVGSVGElement, p: Palette, hash: number, variant: number): void {
  svg.append(ellipse(320, 250, 420, 90, p.mid, 0.35));
  svg.append(path(`M0 250 C 140 210, 220 290, 360 240 S 560 210, 640 250 L 640 360 L 0 360 Z`, p.ink, 0.55));

  const lane = variant % 2 === 0 ? 168 : 188;
  svg.append(path(`M40 ${lane + 90} C 180 ${lane}, 300 ${lane + 70}, 430 ${lane + 10} S 600 ${lane + 40}, 640 ${lane}`, "none", 1, p.paper, 18));
  svg.append(path(`M40 ${lane + 90} C 180 ${lane}, 300 ${lane + 70}, 430 ${lane + 10} S 600 ${lane + 40}, 640 ${lane}`, "none", 1, p.accent, 4));

  for (let i = 0; i < 7; i += 1) {
    const x = 70 + i * 78 + (hash % 12);
    svg.append(rect(x, lane + 18 + ((i + variant) % 3) * 8, 28, 6, p.glow, 0.85));
  }

  for (let i = 0; i < 5; i += 1) {
    const y = 70 + i * 18;
    svg.append(path(`M${20 + i * 8} ${y} L ${180 + i * 30} ${y - 16}`, "none", 1, p.glow, 2, 0.35 + (i % 3) * 0.1));
  }

  const carX = 250 + (hash % 80);
  svg.append(path(`M${carX} 214 h 78 l 18 16 h 16 v 18 h -128 v -18 h 16 z`, p.accent));
  svg.append(rect(carX + 18, 206, 36, 12, p.paper, 0.9));
  svg.append(circle(carX + 22, 248, 10, p.ink));
  svg.append(circle(carX + 86, 248, 10, p.ink));
  svg.append(circle(carX + 22, 248, 4, p.glow));
  svg.append(circle(carX + 86, 248, 4, p.glow));

  if (variant >= 2) {
    svg.append(path("M470 86 l 18 42 h -36 z", p.glow, 0.9));
    svg.append(rect(484, 128, 8, 70, p.paper, 0.7));
  }
}

function drawSpace(svg: SVGSVGElement, p: Palette, hash: number, variant: number): void {
  for (let i = 0; i < 28; i += 1) {
    const x = (hash * (i + 3) * 17) % 640;
    const y = (hash * (i + 5) * 13) % 250;
    svg.append(circle(x, y, 1 + (i % 3), p.paper, 0.45 + (i % 4) * 0.12));
  }

  const planetX = variant % 2 === 0 ? 470 : 150;
  svg.append(circle(planetX, 118, 62 + (hash % 18), p.mid, 0.95));
  svg.append(circle(planetX - 16, 104, 18, p.glow, 0.28));
  svg.append(ellipse(planetX, 128, 92, 16, "none", 1, p.accent, 3, 0.8));

  svg.append(circle(120 + (hash % 40), 70, 18, p.accent, 0.9));
  svg.append(path("M0 250 C 160 210, 280 280, 420 230 S 580 250, 640 220 L 640 360 L 0 360 Z", p.ink, 0.72));

  const shipX = 250 + (variant * 30);
  svg.append(path(`M${shipX} 210 l 70 -18 l 18 18 l -18 18 z`, p.paper, 0.92));
  svg.append(path(`M${shipX + 18} 210 l 22 -8 v 16 z`, p.accent));
  svg.append(circle(shipX + 78, 210, 4, p.glow));

  if (variant >= 2) {
    svg.append(path("M40 300 h 180 l -20 -36 h -140 z", p.mid, 0.55));
    svg.append(rect(70, 248, 90, 18, p.glow, 0.25));
  }
}

function drawHorror(svg: SVGSVGElement, p: Palette, hash: number, variant: number): void {
  svg.append(circle(500 - (hash % 40), 78, 36, p.glow, 0.85));
  svg.append(circle(512 - (hash % 40), 70, 28, p.sky, 0.35));

  svg.append(path("M0 210 C 120 180, 220 230, 340 190 S 520 210, 640 180 L 640 360 L 0 360 Z", p.mid, 0.45));
  svg.append(path("M0 250 C 140 230, 260 270, 400 240 S 560 260, 640 236 L 640 360 L 0 360 Z", p.ink, 0.7));

  const houseX = 90 + (variant * 40);
  svg.append(path(`M${houseX} 250 v -70 l 50 -36 l 50 36 v 70 z`, p.ink, 0.88));
  svg.append(rect(houseX + 38, 214, 16, 36, p.accent, 0.8));
  svg.append(rect(houseX + 16, 196, 14, 14, p.glow, 0.55));
  svg.append(rect(houseX + 70, 196, 14, 14, p.glow, 0.35));

  svg.append(path(`M${houseX + 150} 258 v -92 h 10 v 92`, p.ink, 0.7));
  svg.append(path(`M${houseX + 130} 176 q 25 -28 50 0`, "none", 1, p.ink, 6, 0.7));

  for (let i = 0; i < 4; i += 1) {
    svg.append(ellipse(80 + i * 150, 300, 90, 18, p.paper, 0.08 + i * 0.03));
  }

  if (variant % 2 === 1) {
    svg.append(path("M430 250 q 10 -40 20 0 q 10 -28 20 0", p.ink, 0.8));
  }
}

function drawCyber(svg: SVGSVGElement, p: Palette, hash: number, variant: number): void {
  for (let x = 0; x <= 640; x += 40) {
    svg.append(path(`M${x} 210 L ${320 + (x - 320) * 1.6} 360`, "none", 1, p.accent, 1, 0.18));
  }
  for (let y = 220; y <= 360; y += 20) {
    svg.append(path(`M0 ${y} H 640`, "none", 1, p.mid, 1, 0.16));
  }

  const buildings = [70, 130, 190, 250, 330, 400, 470, 540];
  buildings.forEach((x, i) => {
    const h = 70 + ((hash + i * 17) % 90);
    const w = 42 + ((hash + i) % 18);
    svg.append(rect(x, 210 - h, w, h, i % 2 === 0 ? p.ink : p.sky2, 0.92));
    for (let row = 0; row < 4; row += 1) {
      svg.append(rect(x + 8, 210 - h + 12 + row * 16, 8, 8, (row + i + variant) % 2 === 0 ? p.accent : p.glow, 0.8));
      svg.append(rect(x + 24, 210 - h + 12 + row * 16, 8, 8, (row + i) % 3 === 0 ? p.mid : p.accent, 0.55));
    }
  });

  svg.append(path("M0 210 H 640", "none", 1, p.glow, 2, 0.45));
  if (variant >= 2) {
    svg.append(circle(540, 70, 22, p.mid, 0.8));
    svg.append(path("M80 80 h 70", "none", 1, p.accent, 3, 0.7));
  }
}

function drawPuzzle(svg: SVGSVGElement, p: Palette, hash: number, variant: number): void {
  const originX = 150 + (variant % 2) * 20;
  const originY = 58;
  const size = 46;
  for (let row = 0; row < 5; row += 1) {
    for (let col = 0; col < 7; col += 1) {
      const dark = (row + col + variant) % 2 === 0;
      svg.append(rect(originX + col * size, originY + row * size, size - 3, size - 3, dark ? p.ink : p.paper, dark ? 0.55 : 0.82));
    }
  }

  const nodes = [
    [90, 90],
    [90, 180],
    [90, 270],
    [540, 100],
    [560, 200],
    [530, 280],
  ];
  nodes.forEach(([x, y], i) => {
    svg.append(circle(x, y, 10, i % 2 === 0 ? p.accent : p.mid, 0.95));
    if (i < nodes.length - 1) {
      svg.append(path(`M${x} ${y} L ${nodes[i + 1][0]} ${nodes[i + 1][1]}`, "none", 1, p.glow, 2, 0.45));
    }
  });

  if ((hash + variant) % 2 === 0) {
    svg.append(circle(originX + size * 2.5, originY + size * 2.5, 12, p.accent));
    svg.append(circle(originX + size * 4.5, originY + size * 1.5, 12, p.mid));
  }
}

function drawAdventure(svg: SVGSVGElement, p: Palette, hash: number, variant: number): void {
  svg.append(circle(520 - (hash % 50), 78, 34, p.accent, 0.9));
  svg.append(path("M0 230 L 90 150 L 170 210 L 260 120 L 360 200 L 470 140 L 560 210 L 640 170 L 640 360 L 0 360 Z", p.mid, 0.78));
  svg.append(path("M0 270 L 120 200 L 230 250 L 340 180 L 460 250 L 640 210 L 640 360 L 0 360 Z", p.ink, 0.42));
  svg.append(path("M0 310 C 160 280, 300 330, 460 300 S 600 320, 640 300 L 640 360 L 0 360 Z", p.sky2, 0.55));

  if (variant % 2 === 0) {
    svg.append(path("M300 250 l 18 -46 l 18 46 z", p.paper, 0.85));
    svg.append(rect(314, 250, 8, 22, p.ink, 0.7));
  } else {
    svg.append(ellipse(180, 292, 70, 16, p.glow, 0.25));
    svg.append(path("M150 286 q 30 -24 60 0", "none", 1, p.paper, 3, 0.7));
  }
}

function drawArcade(svg: SVGSVGElement, p: Palette, hash: number, variant: number): void {
  for (let i = 0; i < 6; i += 1) {
    const y = 70 + i * 28;
    svg.append(path(`M0 ${y} C 80 ${y - 24}, 160 ${y + 24}, 240 ${y} S 400 ${y - 24}, 480 ${y} S 600 ${y + 18}, 640 ${y}`, "none", 1, i % 2 === 0 ? p.accent : p.mid, 3, 0.55));
  }

  const blocks = [
    [80, 210, 70],
    [170, 180, 90],
    [280, 230, 60],
    [370, 170, 100],
    [490, 210, 80],
  ];
  blocks.forEach(([x, y, h], i) => {
    svg.append(rect(x, y, 54, h, i % 2 === 0 ? p.paper : p.glow, 0.82));
    svg.append(rect(x + 10, y + 12, 12, 12, p.accent, 0.9));
  });

  svg.append(circle(120 + (hash % 40), 150, 16, p.accent));
  svg.append(rect(112 + (hash % 40), 166, 16, 22, p.paper, 0.9));

  if (variant >= 2) {
    svg.append(path("M40 40 h 24 v 24 h -24 z", p.glow, 0.8));
    svg.append(path("M560 48 l 16 28 h -32 z", p.accent, 0.85));
  }
}

function drawCreative(svg: SVGSVGElement, p: Palette, hash: number, variant: number): void {
  svg.append(circle(120, 90, 48, p.mid, 0.35));
  svg.append(circle(520, 250, 70, p.accent, 0.22));

  const midY = 180 + (variant * 8);
  let d = `M0 ${midY}`;
  for (let x = 0; x <= 640; x += 20) {
    const y = midY + Math.sin((x + hash) / 28) * (18 + (variant * 6)) + Math.cos((x + hash) / 17) * 8;
    d += ` L ${x} ${y.toFixed(1)}`;
  }
  svg.append(path(d, "none", 1, p.ink, 3, 0.7));

  let d2 = `M0 ${midY + 36}`;
  for (let x = 0; x <= 640; x += 20) {
    const y = midY + 36 + Math.sin((x + hash) / 22) * 14;
    d2 += ` L ${x} ${y.toFixed(1)}`;
  }
  svg.append(path(d2, "none", 1, p.accent, 2.5, 0.75));

  for (let i = 0; i < 8; i += 1) {
    const x = 50 + i * 74;
    const h = 24 + ((hash + i * 11) % 50);
    svg.append(rect(x, 280 - h, 18, h, i % 2 === 0 ? p.mid : p.accent, 0.8));
  }
}

function hashString(value: string): number {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function svgEl(name: string): SVGSVGElement {
  return document.createElementNS("http://www.w3.org/2000/svg", name) as SVGSVGElement;
}

function node(name: string): SVGElement {
  return document.createElementNS("http://www.w3.org/2000/svg", name);
}

function rect(x: number, y: number, w: number, h: number, fill: string, opacity = 1): SVGElement {
  const el = node("rect");
  el.setAttribute("x", String(x));
  el.setAttribute("y", String(y));
  el.setAttribute("width", String(w));
  el.setAttribute("height", String(h));
  el.setAttribute("fill", fill);
  if (opacity !== 1) el.setAttribute("opacity", String(opacity));
  return el;
}

function circle(cx: number, cy: number, r: number, fill: string, opacity = 1): SVGElement {
  const el = node("circle");
  el.setAttribute("cx", String(cx));
  el.setAttribute("cy", String(cy));
  el.setAttribute("r", String(r));
  el.setAttribute("fill", fill);
  if (opacity !== 1) el.setAttribute("opacity", String(opacity));
  return el;
}

function ellipse(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  fill: string,
  opacity = 1,
  stroke?: string,
  strokeWidth?: number,
  strokeOpacity?: number,
): SVGElement {
  const el = node("ellipse");
  el.setAttribute("cx", String(cx));
  el.setAttribute("cy", String(cy));
  el.setAttribute("rx", String(rx));
  el.setAttribute("ry", String(ry));
  el.setAttribute("fill", fill);
  if (opacity !== 1) el.setAttribute("opacity", String(opacity));
  if (stroke) {
    el.setAttribute("stroke", stroke);
    el.setAttribute("stroke-width", String(strokeWidth ?? 2));
    if (strokeOpacity !== undefined) el.setAttribute("stroke-opacity", String(strokeOpacity));
  }
  return el;
}

function path(
  d: string,
  fill: string,
  opacity = 1,
  stroke?: string,
  strokeWidth?: number,
  strokeOpacity?: number,
): SVGElement {
  const el = node("path");
  el.setAttribute("d", d);
  el.setAttribute("fill", fill);
  if (opacity !== 1) el.setAttribute("opacity", String(opacity));
  if (stroke) {
    el.setAttribute("stroke", stroke);
    el.setAttribute("stroke-width", String(strokeWidth ?? 2));
    el.setAttribute("stroke-linecap", "round");
    el.setAttribute("stroke-linejoin", "round");
    if (strokeOpacity !== undefined) el.setAttribute("stroke-opacity", String(strokeOpacity));
  }
  return el;
}

function linearGradient(id: string, from: string, to: string, vertical: boolean): SVGElement {
  const el = node("linearGradient");
  el.setAttribute("id", id);
  el.setAttribute("x1", "0");
  el.setAttribute("y1", "0");
  el.setAttribute("x2", vertical ? "0" : "1");
  el.setAttribute("y2", vertical ? "1" : "1");
  const a = node("stop");
  a.setAttribute("offset", "0%");
  a.setAttribute("stop-color", from);
  const b = node("stop");
  b.setAttribute("offset", "100%");
  b.setAttribute("stop-color", to);
  el.append(a, b);
  return el;
}

function radialGradient(id: string, inner: string, outer: string): SVGElement {
  const el = node("radialGradient");
  el.setAttribute("id", id);
  el.setAttribute("cx", "50%");
  el.setAttribute("cy", "40%");
  el.setAttribute("r", "60%");
  const a = node("stop");
  a.setAttribute("offset", "0%");
  a.setAttribute("stop-color", inner);
  a.setAttribute("stop-opacity", "0.85");
  const b = node("stop");
  b.setAttribute("offset", "100%");
  b.setAttribute("stop-color", outer);
  b.setAttribute("stop-opacity", "0");
  el.append(a, b);
  return el;
}
