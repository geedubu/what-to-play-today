import type { Game } from "./types";

type Composition =
  | "lantern"
  | "dash"
  | "signal"
  | "orchard"
  | "ember"
  | "skyline"
  | "racing"
  | "orbit"
  | "strategy"
  | "ocean"
  | "highway"
  | "tower"
  | "forest"
  | "synth"
  | "desert"
  | "arcade"
  | "flight"
  | "sport";

type Palette = {
  ground: string;
  band: string;
  ink: string;
  accent: string;
  cream: string;
  mint: string;
  teal: string;
  gold: string;
  rust: string;
  forest: string;
};

const C = {
  espresso: "#1D1712",
  navy: "#14182D",
  slate: "#10171D",
  charcoal: "#1B1412",
  cream: "#EDE3D0",
  sky: "#84BEE0",
  sage: "#DDE6DD",
  terracotta: "#C85A32",
  burnt: "#E85D3B",
  ochre: "#E8B968",
  gold: "#E8B968",
  paper: "#F4E6CE",
  mint: "#6BE5C8",
  teal: "#5D8A84",
  indigo: "#222D5A",
  forest: "#3D6652",
} as const;

const PALETTES: Record<Composition, Palette[]> = {
  lantern: [
    palette(C.espresso, "#2A2118", C.paper, C.terracotta, C.paper, C.mint, C.forest, C.ochre, "#8A4B2A"),
    palette(C.charcoal, "#2A1E1A", C.paper, C.burnt, C.cream, C.mint, C.teal, C.gold, C.terracotta),
    palette(C.navy, C.indigo, C.paper, C.ochre, C.cream, C.mint, C.teal, C.gold, C.terracotta),
  ],
  dash: [
    palette(C.navy, C.indigo, C.indigo, C.burnt, C.paper, C.mint, C.teal, C.ochre, C.terracotta),
    palette(C.slate, "#1A2830", C.indigo, C.terracotta, C.cream, C.mint, C.forest, C.gold, C.burnt),
    palette(C.espresso, "#2A2118", "#3A2A22", C.ochre, C.paper, C.mint, C.teal, C.gold, C.terracotta),
  ],
  signal: [
    palette(C.slate, "#162028", C.teal, C.terracotta, C.paper, C.mint, "#6F948A", C.ochre, C.burnt),
    palette(C.navy, C.indigo, C.mint, C.ochre, C.cream, C.mint, C.teal, C.gold, C.terracotta),
    palette(C.charcoal, "#241C18", C.teal, C.burnt, C.paper, C.mint, C.forest, C.gold, C.terracotta),
  ],
  orchard: [
    palette(C.cream, "#E4D4B8", C.forest, C.terracotta, C.paper, C.mint, C.forest, C.ochre, "#B56A45"),
    palette(C.sage, "#CDD8CE", C.forest, C.burnt, C.paper, C.mint, C.teal, C.gold, C.terracotta),
    palette(C.paper, "#E8D7B8", C.teal, C.terracotta, C.cream, C.mint, C.forest, C.ochre, "#C9845A"),
  ],
  ember: [
    palette(C.charcoal, "#261C18", "#5A4034", C.terracotta, C.paper, C.mint, C.teal, C.ochre, C.burnt),
    palette(C.espresso, "#2A2118", "#5F351C", C.burnt, C.cream, C.mint, C.forest, C.gold, C.terracotta),
    palette(C.navy, C.indigo, "#3A2A28", C.ochre, C.paper, C.mint, C.teal, C.gold, C.terracotta),
  ],
  skyline: [
    palette(C.sky, "#73B0D4", C.indigo, C.terracotta, C.paper, C.mint, "#1F3550", "#FFF4CC", C.burnt),
    palette("#9FCBE4", C.sky, C.navy, C.burnt, C.cream, C.mint, C.indigo, C.ochre, C.terracotta),
    palette(C.sage, "#C9D6CB", C.indigo, C.terracotta, C.paper, C.mint, C.forest, C.ochre, C.burnt),
  ],
  racing: [
    palette(C.espresso, "#2A2118", C.paper, C.burnt, C.cream, C.mint, C.teal, C.ochre, C.terracotta),
    palette(C.navy, C.indigo, C.mint, C.ochre, C.paper, C.mint, C.teal, C.gold, C.terracotta),
    palette(C.charcoal, "#261C18", C.ochre, C.terracotta, C.cream, C.mint, C.forest, C.gold, C.burnt),
  ],
  orbit: [
    palette(C.navy, C.indigo, C.mint, C.ochre, C.paper, C.mint, C.teal, C.gold, C.terracotta),
    palette(C.slate, "#162028", C.teal, C.burnt, C.cream, C.mint, "#6F948A", C.ochre, C.terracotta),
    palette(C.charcoal, "#241C18", C.paper, C.terracotta, C.cream, C.mint, C.forest, C.gold, C.burnt),
  ],
  strategy: [
    palette(C.espresso, "#2A2118", C.paper, C.terracotta, C.cream, C.mint, C.teal, C.ochre, "#8A4B2A"),
    palette(C.cream, "#E4D4B8", C.indigo, C.burnt, C.paper, C.mint, C.forest, C.gold, C.terracotta),
    palette(C.navy, C.indigo, C.ochre, C.mint, C.paper, C.mint, C.teal, C.gold, C.terracotta),
  ],
  ocean: [
    palette(C.slate, "#163038", C.mint, C.ochre, C.paper, C.mint, C.teal, C.gold, C.terracotta),
    palette(C.navy, "#1A3050", C.paper, C.terracotta, C.cream, C.mint, C.teal, C.ochre, C.burnt),
    palette(C.sky, "#73B0D4", C.indigo, C.burnt, C.paper, C.mint, C.forest, "#FFF4CC", C.terracotta),
  ],
  highway: [
    palette(C.navy, C.indigo, C.mint, C.burnt, C.paper, C.mint, C.teal, C.ochre, C.terracotta),
    palette(C.charcoal, "#241C18", C.ochre, C.terracotta, C.cream, C.mint, C.forest, C.gold, C.burnt),
    palette(C.slate, "#162028", C.teal, C.mint, C.paper, C.mint, "#6F948A", C.ochre, C.terracotta),
  ],
  tower: [
    palette(C.espresso, "#2A2118", C.ochre, C.terracotta, C.paper, C.mint, C.teal, C.gold, "#8A4B2A"),
    palette(C.navy, C.indigo, C.mint, C.burnt, C.cream, C.mint, C.teal, C.ochre, C.terracotta),
    palette(C.sage, "#CDD8CE", C.indigo, C.terracotta, C.paper, C.mint, C.forest, C.gold, C.burnt),
  ],
  forest: [
    palette(C.slate, "#162028", C.forest, C.ochre, C.paper, C.mint, C.teal, C.gold, C.terracotta),
    palette(C.charcoal, "#241C18", "#3A2A24", C.terracotta, C.cream, C.mint, C.forest, C.ochre, C.burnt),
    palette(C.navy, C.indigo, C.teal, C.mint, C.paper, C.mint, C.forest, C.gold, C.terracotta),
  ],
  synth: [
    palette(C.navy, C.indigo, C.mint, C.burnt, C.paper, C.mint, C.teal, C.ochre, C.terracotta),
    palette(C.charcoal, "#261C18", C.ochre, C.terracotta, C.cream, C.mint, C.forest, C.gold, C.burnt),
    palette(C.espresso, "#2A2118", C.paper, C.mint, C.cream, C.mint, C.teal, C.ochre, C.terracotta),
  ],
  desert: [
    palette("#E4C9A4", C.cream, C.terracotta, C.burnt, C.paper, C.mint, C.teal, C.ochre, "#8A4B2A"),
    palette(C.espresso, "#2A2118", C.ochre, C.terracotta, C.paper, C.mint, C.forest, C.gold, C.burnt),
    palette(C.cream, "#E4D4B8", "#8A4B2A", C.burnt, C.paper, C.mint, C.teal, C.ochre, C.terracotta),
  ],
  arcade: [
    palette(C.navy, C.indigo, C.ochre, C.burnt, C.paper, C.mint, C.teal, C.gold, C.terracotta),
    palette(C.cream, "#E4D4B8", C.indigo, C.terracotta, C.paper, C.mint, C.forest, C.ochre, C.burnt),
    palette(C.slate, "#162028", C.mint, C.ochre, C.cream, C.mint, C.teal, C.gold, C.terracotta),
  ],
  flight: [
    palette(C.sky, "#73B0D4", C.indigo, C.terracotta, C.paper, C.mint, "#1F3550", "#FFF4CC", C.burnt),
    palette(C.navy, C.indigo, C.mint, C.ochre, C.cream, C.mint, C.teal, C.gold, C.terracotta),
    palette(C.sage, "#C9D6CB", C.forest, C.burnt, C.paper, C.mint, C.teal, C.ochre, C.terracotta),
  ],
  sport: [
    palette(C.sage, "#CDD8CE", C.forest, C.terracotta, C.paper, C.mint, C.teal, C.ochre, C.burnt),
    palette(C.navy, C.indigo, C.mint, C.ochre, C.cream, C.mint, C.teal, C.gold, C.terracotta),
    palette(C.cream, "#E4D4B8", C.indigo, C.burnt, C.paper, C.mint, C.forest, C.gold, C.terracotta),
  ],
};

const KEYWORDS: Array<{ composition: Composition; words: string[]; weight: number }> = [
  { composition: "strategy", words: ["chess", "strategy", "deduction", "logic", "match-3", "sokoban", "card", "cards"], weight: 9 },
  { composition: "orbit", words: ["space", "orbital", "orbit", "planet", "jupiter", "jovian", "galaxy", "starship", "spaceship", "cosmos", "lunar", "asteroid", "astra", "comet", "mmorpg", "mmo"], weight: 9 },
  { composition: "signal", words: ["radar", "signal", "radio", "hollow", "sonar", "scan", "tuned", "frequency", "artillery"], weight: 8 },
  { composition: "ember", words: ["ember", "embers", "flame", "hearth", "foundry", "sacred fires"], weight: 8 },
  { composition: "lantern", words: ["lantern", "clockwork", "automaton", "robot", "mechanical", "lamp", "unlit", "light and shadow"], weight: 8 },
  { composition: "orchard", words: ["orchard", "garden", "gardening", "nature", "bee", "nectar", "farm", "fruit", "meadow", "kelp", "botanical", "flower", "cat garden", "cat petting"], weight: 8 },
  { composition: "forest", words: ["horror", "haunted", "forest", "canopy", "nightmare", "sanatorium", "hospital", "backrooms", "unquiet", "vampire", "vampires"], weight: 9 },
  { composition: "ocean", words: ["ocean", "sea", "sail", "sailing", "canoe", "diving", "dive", "reef", "tide", "ship", "titanic", "submarine", "harbor", "fjord", "jetski", "waterfall", "waterfalls", "boat", "boats", "lake"], weight: 8 },
  { composition: "flight", words: ["flight", "flying", "plane", "pilot", "gliding", "glide", "aircraft", "contrail", "da40", "sparrow", "carrier"], weight: 8 },
  { composition: "desert", words: ["desert", "canyon", "sand", "mesa", "outback", "dune", "sahara", "mirage"], weight: 8 },
  { composition: "tower", words: ["dungeon", "isometric", "maze", "labyrinth", "tower", "castle", "crypt", "spire"], weight: 8 },
  { composition: "synth", words: ["music", "lofi", "synth", "audio", "piano", "soundtrack"], weight: 6 },
  { composition: "sport", words: ["hockey", "football", "cricket", "pool", "soccer", "sport", "sports", "beyblade"], weight: 8 },
  { composition: "racing", words: ["racing", "race", "kart", "prix", "formula", "rally", "drift", "superbike", "motorsport"], weight: 7 },
  { composition: "dash", words: ["downhill", "mountain", "ski", "skiing", "snowboard", "snowboarding", "skate", "skateboard", "skateboarding", "sled", "sledding", "bike", "biking", "runner", "dash", "skijoring", "skijor", "couloir"], weight: 9 },
  { composition: "highway", words: ["driving", "drive", "cyber", "neon", "highway", "nightclub", "off-road", "offroad", "jeep", "shooter", "fps", "firefight"], weight: 6 },
  { composition: "skyline", words: ["platformer", "parkour", "skyline", "rooftop", "jump", "urban"], weight: 6 },
  { composition: "arcade", words: ["arcade", "marble", "marbles", "bounce", "party", "physics", "knockout", "brawler"], weight: 6 },
  { composition: "strategy", words: ["puzzle", "mystery"], weight: 4 },
  { composition: "skyline", words: ["adventure", "exploration", "explore", "city"], weight: 3 },
  { composition: "highway", words: ["action", "combat", "driving"], weight: 3 },
];

const FALLBACKS: Composition[] = [
  "dash",
  "skyline",
  "signal",
  "lantern",
  "racing",
  "orbit",
  "strategy",
  "ocean",
  "highway",
  "tower",
  "forest",
  "synth",
  "desert",
  "arcade",
  "flight",
];

export function createCoverArt(game: Game): SVGSVGElement {
  const hash = hashString(game.id || game.title);
  const composition = classifyComposition(game, hash);
  const palettes = PALETTES[composition];
  const paletteChoice = palettes[hash % palettes.length];
  const flip = ((hash >>> 3) & 1) === 1;
  const shiftX = ((hash >>> 5) % 17) - 8;
  const shiftY = ((hash >>> 9) % 11) - 5;
  const scale = 0.94 + ((hash >>> 13) % 9) * 0.015;
  const accentFlip = ((hash >>> 17) & 1) === 1;

  const svg = svgEl("svg");
  svg.setAttribute("viewBox", "0 0 480 270");
  svg.setAttribute("class", "cover-art");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
  svg.dataset.composition = composition;

  svg.append(rect(0, 0, 480, 270, paletteChoice.ground));

  const art = node("g");
  const cx = 240 + shiftX;
  const cy = 135 + shiftY;
  const sx = flip ? -scale : scale;
  art.setAttribute(
    "transform",
    `translate(${cx} ${cy}) scale(${sx} ${scale}) translate(${-240} ${-135})`,
  );

  switch (composition) {
    case "lantern":
      drawLantern(art, paletteChoice, accentFlip);
      break;
    case "dash":
      drawDash(art, paletteChoice, accentFlip);
      break;
    case "signal":
      drawSignal(art, paletteChoice, accentFlip);
      break;
    case "orchard":
      drawOrchard(art, paletteChoice, accentFlip);
      break;
    case "ember":
      drawEmber(art, paletteChoice, accentFlip);
      break;
    case "skyline":
      drawSkyline(art, paletteChoice, accentFlip);
      break;
    case "racing":
      drawRacing(art, paletteChoice, accentFlip);
      break;
    case "orbit":
      drawOrbit(art, paletteChoice, accentFlip);
      break;
    case "strategy":
      drawStrategy(art, paletteChoice, accentFlip);
      break;
    case "ocean":
      drawOcean(art, paletteChoice, accentFlip);
      break;
    case "highway":
      drawHighway(art, paletteChoice, accentFlip);
      break;
    case "tower":
      drawTower(art, paletteChoice, accentFlip);
      break;
    case "forest":
      drawForest(art, paletteChoice, accentFlip);
      break;
    case "synth":
      drawSynth(art, paletteChoice, accentFlip);
      break;
    case "desert":
      drawDesert(art, paletteChoice, accentFlip);
      break;
    case "arcade":
      drawArcade(art, paletteChoice, accentFlip);
      break;
    case "flight":
      drawFlight(art, paletteChoice, accentFlip);
      break;
    case "sport":
      drawSport(art, paletteChoice, accentFlip);
      break;
  }

  svg.append(art);
  return svg;
}

const DESCRIPTION_KEYWORDS: Array<{ composition: Composition; words: string[]; weight: number }> = [
  { composition: "dash", words: ["downhill", "skijoring", "skijor", "skiing", "snowboard", "snowboarding", "sledding", "mountain bike", "mountain-bike"], weight: 9 },
  { composition: "ocean", words: ["ocean", "sail", "sailing", "canoe", "diving", "reef", "waterfall", "waterfalls", "boat", "boats", "lake", "submarine", "jetski"], weight: 8 },
  { composition: "flight", words: ["flight", "flying", "aircraft", "gliding", "cockpit", "airplane"], weight: 8 },
  { composition: "forest", words: ["horror", "haunted", "vampire", "vampires", "nightmare"], weight: 8 },
  { composition: "orchard", words: ["orchard", "garden", "gardening", "nectar"], weight: 8 },
  { composition: "orbit", words: ["planet", "orbit", "orbital", "galaxy", "spaceship", "jupiter"], weight: 8 },
  { composition: "ember", words: ["ember", "embers", "hearth", "flame"], weight: 8 },
  { composition: "lantern", words: ["lantern", "clockwork", "automaton"], weight: 8 },
  { composition: "signal", words: ["radar", "signal", "radio", "sonar", "artillery"], weight: 8 },
  { composition: "strategy", words: ["chess", "puzzle", "deduction"], weight: 7 },
  { composition: "tower", words: ["dungeon", "isometric", "labyrinth", "maze"], weight: 7 },
  { composition: "desert", words: ["desert", "canyon", "dune", "outback"], weight: 7 },
];

const GENERIC_COMPOSITIONS = new Set<Composition>(["racing", "highway", "arcade", "skyline"]);

function classifyComposition(game: Game, hash: number): Composition {
  const primary = `${game.title} ${game.genre}`.toLowerCase();
  const description = game.description.toLowerCase();
  const primaryBest = bestMatch(primary, KEYWORDS);
  const descriptionBest = bestMatch(description, DESCRIPTION_KEYWORDS);

  if (descriptionBest && descriptionBest.score >= 7) {
    if (!primaryBest || primaryBest.score < 6) {
      return descriptionBest.composition;
    }
    if (GENERIC_COMPOSITIONS.has(primaryBest.composition)) {
      return descriptionBest.composition;
    }
  }

  if (primaryBest && primaryBest.score >= 4) return primaryBest.composition;
  if (descriptionBest && descriptionBest.score >= 7) return descriptionBest.composition;
  return FALLBACKS[hash % FALLBACKS.length];
}

function bestMatch(
  text: string,
  entries: Array<{ composition: Composition; words: string[]; weight: number }>,
): { composition: Composition; score: number } | null {
  const scores = new Map<Composition, number>();

  for (const entry of entries) {
    if (entry.words.some((word) => hasTerm(text, word))) {
      scores.set(entry.composition, (scores.get(entry.composition) ?? 0) + entry.weight);
    }
  }

  let best: Composition | null = null;
  let bestScore = 0;
  for (const [composition, score] of scores) {
    if (score > bestScore) {
      best = composition;
      bestScore = score;
    }
  }

  return best ? { composition: best, score: bestScore } : null;
}

function hasTerm(text: string, term: string): boolean {
  if (term.includes(" ") || term.includes("-")) {
    return text.includes(term);
  }

  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  if (term.length <= 3) {
    return new RegExp(`(?:^|[^a-z0-9])${escaped}(?:$|[^a-z0-9])`).test(text);
  }

  return new RegExp(`(?:^|[^a-z0-9])${escaped}[a-z0-9]*`).test(text);
}

function drawLantern(g: SVGElement, p: Palette, accentFlip: boolean): void {
  g.append(rect(0, 188, 480, 82, p.band));
  g.append(circle(accentFlip ? 168 : 328, 108, 70, p.rust));
  g.append(roundRect(accentFlip ? 248 : 72, 86, 148, 104, 18, p.cream));
  g.append(circle(accentFlip ? 292 : 116, 138, 18, accentFlip ? p.teal : p.accent));
  g.append(circle(accentFlip ? 348 : 172, 138, 18, accentFlip ? p.accent : p.teal));
  g.append(roundRect(accentFlip ? 86 : 276, 118, 86, 64, 8, p.rust));
  g.append(rect(accentFlip ? 108 : 298, 132, 9, 38, p.cream));
  g.append(rect(accentFlip ? 142 : 332, 132, 9, 38, p.cream));
  g.append(roundRect(92, 208, 168, 9, 4, p.cream));
}

function drawDash(g: SVGElement, p: Palette, accentFlip: boolean): void {
  g.append(polygon(accentFlip ? "40,196 150,78 268,196" : "28,196 148,86 270,196", p.ink));
  g.append(polygon(accentFlip ? "196,196 330,62 470,196" : "188,196 328,68 468,196", p.band));
  g.append(circle(accentFlip ? 78 : 400, 58, 20, p.mint));
  g.append(roundRect(206, 112, 72, 38, 14, p.accent));
  g.append(circle(224, 156, 11, p.cream));
  g.append(circle(262, 156, 11, p.cream));
  g.append(rect(0, 196, 480, 74, p.ink));
  g.append(dashedLine(24, 196, 456, 196, p.mint, 6, "20 16"));
}

function drawSignal(g: SVGElement, p: Palette, accentFlip: boolean): void {
  g.append(ring(240, 135, 70, p.teal, 9));
  g.append(ring(240, 135, 42, p.mint, 7));
  g.append(circle(240, 135, 12, p.accent));
  const tick = accentFlip ? p.cream : p.teal;
  g.append(roundRect(48, 72, 58, 7, 3, tick));
  g.append(roundRect(374, 72, 58, 7, 3, tick));
  g.append(roundRect(62, 132, 48, 7, 3, p.accent));
  g.append(roundRect(370, 132, 48, 7, 3, p.accent));
  g.append(roundRect(48, 192, 58, 7, 3, tick));
  g.append(roundRect(374, 192, 58, 7, 3, tick));
}

function drawOrchard(g: SVGElement, p: Palette, accentFlip: boolean): void {
  g.append(circle(146, 150, 48, accentFlip ? p.rust : p.gold));
  g.append(circle(242, 138, 58, p.accent));
  g.append(circle(338, 154, 42, p.rust));
  g.append(leaf(146, 104, p.teal));
  g.append(leaf(242, 78, p.forest));
  g.append(leaf(338, 114, p.teal));
  g.append(roundRect(70, 208, 340, 12, 6, p.ink));
}

function drawEmber(g: SVGElement, p: Palette, accentFlip: boolean): void {
  g.append(path("M240 42 C298 108 304 176 240 228 C176 176 182 108 240 42 Z", p.accent));
  g.append(path("M240 88 C272 126 274 170 240 204 C206 170 208 126 240 88 Z", p.gold));
  g.append(rect(158, 176, 58, 32, p.band));
  g.append(rect(264, 176, 58, 32, p.band));
  g.append(roundRect(142, 204, 196, 9, 3, accentFlip ? p.rust : p.band));
}

function drawSkyline(g: SVGElement, p: Palette, accentFlip: boolean): void {
  g.append(circle(accentFlip ? 86 : 396, 58, 24, p.gold));
  g.append(rect(36, 142, 70, 128, p.ink));
  g.append(rect(118, 98, 78, 172, p.teal));
  g.append(rect(210, 126, 64, 144, p.band));
  g.append(rect(288, 74, 86, 196, p.ink));
  g.append(rect(388, 150, 58, 120, p.teal));
  g.append(circle(168, 86, 10, p.accent));
  g.append(strokePath("M78 142 Q148 78 222 112", p.cream, 6));
}

function drawRacing(g: SVGElement, p: Palette, accentFlip: boolean): void {
  g.append(rect(0, 176, 480, 94, p.band));
  g.append(strokePath("M28 214 C118 108 214 248 312 142 S 438 118 462 186", p.cream, 18));
  g.append(strokePath("M28 214 C118 108 214 248 312 142 S 438 118 462 186", p.accent, 5));
  g.append(polygon(accentFlip ? "78,70 126,94 78,118" : "402,70 354,94 402,118", p.gold));
  g.append(circle(accentFlip ? 400 : 80, 58, 18, p.mint));
  g.append(roundRect(208, 162, 62, 24, 8, p.accent));
}

function drawOrbit(g: SVGElement, p: Palette, accentFlip: boolean): void {
  g.append(circle(accentFlip ? 156 : 324, 124, 62, p.accent));
  g.append(ellipse(accentFlip ? 156 : 324, 124, 98, 24, "none", p.cream, 6));
  g.append(circle(accentFlip ? 338 : 112, 64, 18, p.mint));
  g.append(circle(accentFlip ? 384 : 78, 188, 9, p.gold));
  g.append(path("M0 210 Q240 168 480 210 L480 270 L0 270 Z", p.band));
}

function drawStrategy(g: SVGElement, p: Palette, accentFlip: boolean): void {
  g.append(rect(78, 48, 324, 174, p.band));
  g.append(rect(78, 48, 81, 87, p.ink));
  g.append(rect(240, 48, 81, 87, p.ink));
  g.append(rect(159, 135, 81, 87, p.ink));
  g.append(rect(321, 135, 81, 87, p.ink));
  g.append(circle(accentFlip ? 200 : 118, 92, 16, p.accent));
  g.append(circle(accentFlip ? 280 : 360, 178, 16, p.cream));
  g.append(rect(118, 78, 22, 48, p.gold));
}

function drawOcean(g: SVGElement, p: Palette, accentFlip: boolean): void {
  g.append(circle(accentFlip ? 88 : 392, 58, 22, p.gold));
  g.append(path("M0 158 Q80 126 160 158 T320 158 T480 158 L480 270 L0 270 Z", p.teal));
  g.append(path("M0 194 Q90 166 180 194 T360 194 T480 194 L480 270 L0 270 Z", p.band));
  g.append(polygon("210,150 276,150 252,108", p.cream));
  g.append(roundRect(192, 150, 98, 18, 7, p.accent));
}

function drawHighway(g: SVGElement, p: Palette, accentFlip: boolean): void {
  g.append(circle(accentFlip ? 90 : 390, 64, 20, p.gold));
  g.append(rect(0, 160, 480, 110, p.band));
  g.append(polygon("150,270 216,160 264,160 330,270", p.ink));
  g.append(strokePath("M240 170 V258", p.cream, 5));
  g.append(roundRect(210, 140, 60, 24, 8, p.accent));
  g.append(strokePath("M0 160 H480", p.mint, 5));
}

function drawTower(g: SVGElement, p: Palette, accentFlip: boolean): void {
  g.append(circle(accentFlip ? 82 : 398, 56, 18, p.gold));
  g.append(polygon("240,42 332,90 240,138 148,90", p.accent));
  g.append(polygon("148,90 240,138 240,222 148,174", p.ink));
  g.append(polygon("332,90 240,138 240,222 332,174", p.teal));
  g.append(polygon("240,138 300,170 240,202 180,170", p.band));
  g.append(rect(0, 222, 480, 48, p.band));
}

function drawForest(g: SVGElement, p: Palette, accentFlip: boolean): void {
  g.append(circle(accentFlip ? 88 : 392, 62, 24, p.gold));
  g.append(polygon("58,222 128,78 198,222", p.ink));
  g.append(polygon("156,222 240,48 324,222", p.teal));
  g.append(polygon("286,222 358,92 430,222", p.forest));
  g.append(rect(0, 222, 480, 48, p.band));
}

function drawSynth(g: SVGElement, p: Palette, accentFlip: boolean): void {
  const heights = accentFlip ? [62, 112, 78, 132, 70, 98] : [84, 132, 70, 108, 58, 90];
  heights.forEach((height, index) => {
    const x = 70 + index * 58;
    g.append(roundRect(x, 206 - height, 32, height, 7, index % 2 === 0 ? p.accent : p.mint));
  });
  g.append(circle(accentFlip ? 80 : 400, 52, 16, p.gold));
  g.append(rect(0, 214, 480, 56, p.band));
}

function drawDesert(g: SVGElement, p: Palette, accentFlip: boolean): void {
  g.append(circle(accentFlip ? 104 : 372, 74, 32, p.gold));
  g.append(rect(64, 128, 108, 94, p.rust));
  g.append(rect(86, 100, 64, 28, p.rust));
  g.append(rect(258, 112, 136, 110, p.accent));
  g.append(rect(286, 84, 80, 28, p.accent));
  g.append(rect(0, 222, 480, 48, p.band));
}

function drawArcade(g: SVGElement, p: Palette, accentFlip: boolean): void {
  g.append(polygon("240,42 332,204 148,204", p.accent));
  g.append(polygon("240,86 296,188 184,188", p.gold));
  g.append(circle(accentFlip ? 108 : 372, 86, 18, p.mint));
  g.append(strokePath("M72 168 Q156 64 240 122", p.cream, 6));
  g.append(rect(0, 214, 480, 56, p.band));
}

function drawFlight(g: SVGElement, p: Palette, accentFlip: boolean): void {
  g.append(circle(accentFlip ? 86 : 394, 58, 22, p.gold));
  g.append(polygon("150,150 330,124 304,158 176,168", p.ink));
  g.append(polygon("226,146 256,98 276,146", p.accent));
  g.append(strokePath("M58 178 Q176 124 276 154", p.cream, 5));
  g.append(rect(0, 206, 480, 64, p.band));
}

function drawSport(g: SVGElement, p: Palette, accentFlip: boolean): void {
  g.append(rect(0, 184, 480, 86, p.band));
  g.append(circle(240, 128, 42, p.accent));
  g.append(ring(240, 128, 42, p.cream, 5));
  g.append(rect(accentFlip ? 70 : 378, 78, 14, 106, p.ink));
  g.append(rect(accentFlip ? 70 : 328, 78, 64, 14, p.ink));
  g.append(strokePath("M84 184 Q240 140 396 184", p.cream, 5));
}

function palette(
  ground: string,
  band: string,
  ink: string,
  accent: string,
  cream: string,
  mint: string,
  teal: string,
  gold: string,
  rust: string,
): Palette {
  return { ground, band, ink, accent, cream, mint, teal, gold, rust, forest: "#3D6652" };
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

function rect(x: number, y: number, w: number, h: number, fill: string): SVGElement {
  const el = node("rect");
  el.setAttribute("x", String(x));
  el.setAttribute("y", String(y));
  el.setAttribute("width", String(w));
  el.setAttribute("height", String(h));
  el.setAttribute("fill", fill);
  return el;
}

function roundRect(
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  fill: string,
): SVGElement {
  const el = rect(x, y, w, h, fill);
  el.setAttribute("rx", String(r));
  el.setAttribute("ry", String(r));
  return el;
}

function circle(cx: number, cy: number, r: number, fill: string): SVGElement {
  const el = node("circle");
  el.setAttribute("cx", String(cx));
  el.setAttribute("cy", String(cy));
  el.setAttribute("r", String(r));
  el.setAttribute("fill", fill);
  return el;
}

function ellipse(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  fill: string,
  stroke?: string,
  strokeWidth?: number,
): SVGElement {
  const el = node("ellipse");
  el.setAttribute("cx", String(cx));
  el.setAttribute("cy", String(cy));
  el.setAttribute("rx", String(rx));
  el.setAttribute("ry", String(ry));
  el.setAttribute("fill", fill);
  if (stroke) {
    el.setAttribute("stroke", stroke);
    el.setAttribute("stroke-width", String(strokeWidth ?? 2));
  }
  return el;
}

function ring(cx: number, cy: number, r: number, stroke: string, strokeWidth: number): SVGElement {
  const el = circle(cx, cy, r, "none");
  el.setAttribute("stroke", stroke);
  el.setAttribute("stroke-width", String(strokeWidth));
  return el;
}

function path(d: string, fill: string): SVGElement {
  const el = node("path");
  el.setAttribute("d", d);
  el.setAttribute("fill", fill);
  return el;
}

function strokePath(d: string, stroke: string, strokeWidth: number): SVGElement {
  const el = node("path");
  el.setAttribute("d", d);
  el.setAttribute("fill", "none");
  el.setAttribute("stroke", stroke);
  el.setAttribute("stroke-width", String(strokeWidth));
  el.setAttribute("stroke-linecap", "round");
  el.setAttribute("stroke-linejoin", "round");
  return el;
}

function dashedLine(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  stroke: string,
  strokeWidth: number,
  dash: string,
): SVGElement {
  const el = node("line");
  el.setAttribute("x1", String(x1));
  el.setAttribute("y1", String(y1));
  el.setAttribute("x2", String(x2));
  el.setAttribute("y2", String(y2));
  el.setAttribute("stroke", stroke);
  el.setAttribute("stroke-width", String(strokeWidth));
  el.setAttribute("stroke-dasharray", dash);
  el.setAttribute("stroke-linecap", "butt");
  return el;
}

function polygon(points: string, fill: string): SVGElement {
  const el = node("polygon");
  el.setAttribute("points", points);
  el.setAttribute("fill", fill);
  return el;
}

function leaf(cx: number, cy: number, fill: string): SVGElement {
  return path(`M${cx} ${cy + 28} C${cx - 16} ${cy + 8} ${cx - 10} ${cy - 18} ${cx} ${cy - 28} C${cx + 10} ${cy - 18} ${cx + 16} ${cy + 8} ${cx} ${cy + 28} Z`, fill);
}
