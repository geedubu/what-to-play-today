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
  | "sport"
  | "memphis"
  | "bauhaus"
  | "split"
  | "columns"
  | "steps"
  | "target"
  | "zigzag"
  | "window"
  | "comet"
  | "arch"
  | "diamond"
  | "horizon";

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

const PALETTES: Palette[] = [
  palette(C.espresso, "#2A2118", C.paper, C.terracotta, C.paper, C.mint, C.forest, C.ochre, "#8A4B2A"),
  palette(C.navy, C.indigo, C.mint, C.ochre, C.cream, C.mint, C.teal, C.gold, C.terracotta),
  palette(C.cream, "#E4D4B8", C.forest, C.terracotta, C.paper, C.mint, C.forest, C.ochre, "#B56A45"),
  palette(C.sky, "#73B0D4", C.indigo, C.terracotta, C.paper, C.mint, "#1F3550", "#FFF4CC", C.burnt),
  palette(C.sage, "#CDD8CE", C.forest, C.burnt, C.paper, C.mint, C.teal, C.gold, C.terracotta),
  palette(C.charcoal, "#261C18", C.ochre, C.terracotta, C.cream, C.mint, C.forest, C.gold, C.burnt),
  palette(C.terracotta, "#A84828", C.paper, C.ochre, C.cream, C.mint, C.indigo, C.gold, "#8A4B2A"),
  palette(C.indigo, "#1A2448", C.paper, C.burnt, C.cream, C.mint, C.teal, C.ochre, C.terracotta),
  palette(C.forest, "#2F5242", C.paper, C.ochre, C.cream, C.mint, C.teal, C.gold, C.terracotta),
  palette(C.paper, "#E8D7B8", C.indigo, C.burnt, C.cream, C.mint, C.forest, C.ochre, C.terracotta),
  palette(C.teal, "#4A736E", C.paper, C.ochre, C.cream, C.mint, C.indigo, C.gold, C.terracotta),
  palette(C.slate, "#162028", C.teal, C.terracotta, C.paper, C.mint, "#6F948A", C.ochre, C.burnt),
];

const ALL_LAYOUTS: Composition[] = [
  "lantern",
  "dash",
  "signal",
  "orchard",
  "ember",
  "skyline",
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
  "sport",
  "memphis",
  "bauhaus",
  "split",
  "columns",
  "steps",
  "target",
  "zigzag",
  "window",
  "comet",
  "arch",
  "diamond",
  "horizon",
];

export const COVER_LAYOUT_COUNT = ALL_LAYOUTS.length;
export const COVER_PALETTE_COUNT = PALETTES.length;
export const COVER_MOTIF_COUNT = 4;
export const COVER_DESIGN_COUNT =
  COVER_LAYOUT_COUNT * COVER_PALETTE_COUNT * COVER_MOTIF_COUNT;

export function createCoverArt(game: Game): SVGSVGElement {
  const hash = hashString(game.id || game.title);
  const composition = ALL_LAYOUTS[hash % ALL_LAYOUTS.length];
  const paletteChoice = PALETTES[(hash >>> 7) % PALETTES.length];
  const motif = (hash >>> 13) % COVER_MOTIF_COUNT;
  const flip = ((hash >>> 3) & 1) === 1;
  const shiftX = ((hash >>> 5) % 17) - 8;
  const shiftY = ((hash >>> 9) % 11) - 5;
  const scale = 0.94 + ((hash >>> 17) % 9) * 0.015;
  const accentFlip = ((hash >>> 21) & 1) === 1;

  const svg = svgEl("svg");
  svg.setAttribute("viewBox", "0 0 480 270");
  svg.setAttribute("class", "cover-art");
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
  svg.dataset.composition = composition;
  svg.dataset.palette = String((hash >>> 7) % PALETTES.length);
  svg.dataset.motif = String(motif);
  svg.dataset.design = `${composition}:${svg.dataset.palette}:${motif}:${flip ? "1" : "0"}`;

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
    case "memphis":
      drawMemphis(art, paletteChoice, accentFlip);
      break;
    case "bauhaus":
      drawBauhaus(art, paletteChoice, accentFlip);
      break;
    case "split":
      drawSplit(art, paletteChoice, accentFlip);
      break;
    case "columns":
      drawColumns(art, paletteChoice, accentFlip);
      break;
    case "steps":
      drawSteps(art, paletteChoice, accentFlip);
      break;
    case "target":
      drawTarget(art, paletteChoice, accentFlip);
      break;
    case "zigzag":
      drawZigzag(art, paletteChoice, accentFlip);
      break;
    case "window":
      drawWindow(art, paletteChoice, accentFlip);
      break;
    case "comet":
      drawComet(art, paletteChoice, accentFlip);
      break;
    case "arch":
      drawArch(art, paletteChoice, accentFlip);
      break;
    case "diamond":
      drawDiamond(art, paletteChoice, accentFlip);
      break;
    case "horizon":
      drawHorizon(art, paletteChoice, accentFlip);
      break;
  }

  drawMotif(art, paletteChoice, motif, accentFlip);
  svg.append(art);
  return svg;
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

function drawMemphis(g: SVGElement, p: Palette, accentFlip: boolean): void {
  g.append(circle(accentFlip ? 118 : 362, 78, 36, p.accent));
  g.append(polygon(accentFlip ? "300,48 368,148 232,148" : "112,48 180,148 44,148", p.gold));
  g.append(roundRect(accentFlip ? 64 : 268, 128, 148, 42, 8, p.mint));
  g.append(circle(accentFlip ? 340 : 140, 188, 22, p.cream));
  g.append(circle(accentFlip ? 392 : 88, 196, 10, p.rust));
  g.append(strokePath(accentFlip ? "M48 86 Q96 42 148 92" : "M332 86 Q380 42 432 92", p.cream, 6));
  g.append(rect(0, 226, 480, 44, p.band));
  g.append(circle(210, 214, 8, p.teal));
  g.append(circle(246, 214, 8, p.accent));
  g.append(circle(282, 214, 8, p.gold));
}

function drawBauhaus(g: SVGElement, p: Palette, accentFlip: boolean): void {
  g.append(circle(accentFlip ? 168 : 312, 128, 78, p.accent));
  g.append(rect(accentFlip ? 248 : 72, 58, 160, 154, p.ink));
  g.append(polygon(accentFlip ? "86,214 168,62 250,214" : "230,214 312,62 394,214", p.gold));
  g.append(circle(accentFlip ? 392 : 88, 64, 18, p.mint));
  g.append(rect(0, 228, 480, 42, p.band));
}

function drawSplit(g: SVGElement, p: Palette, accentFlip: boolean): void {
  g.append(polygon(accentFlip ? "0,0 480,0 480,270 0,118" : "0,0 480,0 480,118 0,270", p.band));
  g.append(circle(accentFlip ? 132 : 348, 92, 46, p.accent));
  g.append(polygon(accentFlip ? "268,86 356,86 312,168" : "124,86 212,86 168,168", p.gold));
  g.append(roundRect(accentFlip ? 286 : 86, 176, 108, 28, 10, p.cream));
  g.append(circle(accentFlip ? 92 : 388, 206, 16, p.mint));
}

function drawColumns(g: SVGElement, p: Palette, accentFlip: boolean): void {
  const fills = accentFlip
    ? [p.ink, p.teal, p.band, p.accent, p.forest]
    : [p.band, p.accent, p.ink, p.teal, p.forest];
  fills.forEach((fill, index) => {
    g.append(rect(index * 96, 0, 96, 270, fill));
  });
  g.append(circle(48, accentFlip ? 78 : 188, 22, p.cream));
  g.append(circle(240, 135, 28, p.gold));
  g.append(circle(432, accentFlip ? 188 : 78, 18, p.mint));
}

function drawSteps(g: SVGElement, p: Palette, accentFlip: boolean): void {
  const fills = [p.ink, p.teal, p.accent, p.gold, p.mint];
  for (let i = 0; i < 5; i += 1) {
    const x = accentFlip ? 36 + i * 78 : 52 + i * 78;
    const y = accentFlip ? 48 + i * 28 : 176 - i * 28;
    g.append(rect(x, y, 70, 270 - y, fills[i]));
  }
  g.append(circle(accentFlip ? 400 : 80, 52, 18, p.cream));
}

function drawTarget(g: SVGElement, p: Palette, accentFlip: boolean): void {
  g.append(rect(78, 28, 324, 214, p.band));
  g.append(rect(118, 52, 244, 166, p.ink));
  g.append(rect(158, 76, 164, 118, p.teal));
  g.append(circle(240, 135, accentFlip ? 36 : 28, p.accent));
  g.append(circle(240, 135, 12, p.cream));
  g.append(circle(accentFlip ? 86 : 394, 48, 16, p.gold));
}

function drawZigzag(g: SVGElement, p: Palette, accentFlip: boolean): void {
  g.append(polygon("0,78 60,38 120,78 180,38 240,78 300,38 360,78 420,38 480,78 480,118 420,78 360,118 300,78 240,118 180,78 120,118 60,78 0,118", p.accent));
  g.append(polygon("0,148 60,108 120,148 180,108 240,148 300,108 360,148 420,108 480,148 480,188 420,148 360,188 300,148 240,188 180,148 120,188 60,148 0,188", p.gold));
  g.append(circle(accentFlip ? 92 : 388, 214, 20, p.mint));
  g.append(rect(0, 236, 480, 34, p.band));
}

function drawWindow(g: SVGElement, p: Palette, accentFlip: boolean): void {
  const fills = accentFlip
    ? [p.accent, p.ink, p.gold, p.teal, p.mint, p.rust]
    : [p.ink, p.gold, p.teal, p.accent, p.rust, p.mint];
  for (let row = 0; row < 2; row += 1) {
    for (let col = 0; col < 3; col += 1) {
      g.append(roundRect(54 + col * 128, 42 + row * 96, 108, 78, 10, fills[row * 3 + col]));
    }
  }
  g.append(rect(0, 236, 480, 34, p.band));
}

function drawComet(g: SVGElement, p: Palette, accentFlip: boolean): void {
  g.append(polygon(accentFlip ? "0,42 480,168 480,214 0,88" : "0,168 480,42 480,88 0,214", p.band));
  g.append(circle(accentFlip ? 118 : 362, accentFlip ? 168 : 102, 42, p.accent));
  g.append(circle(accentFlip ? 196 : 284, accentFlip ? 132 : 138, 16, p.gold));
  g.append(circle(accentFlip ? 248 : 232, accentFlip ? 108 : 162, 10, p.mint));
  g.append(circle(accentFlip ? 292 : 188, accentFlip ? 88 : 182, 7, p.cream));
  g.append(rect(0, 228, 480, 42, p.ink));
}

function drawArch(g: SVGElement, p: Palette, accentFlip: boolean): void {
  g.append(path("M96 222 V132 C96 62 384 62 384 132 V222 Z", p.ink));
  g.append(path("M138 222 V140 C138 92 342 92 342 140 V222 Z", p.band));
  g.append(circle(240, 148, 28, p.accent));
  g.append(circle(accentFlip ? 86 : 394, 58, 20, p.gold));
  g.append(rect(0, 222, 480, 48, p.teal));
  g.append(roundRect(188, 188, 104, 16, 6, p.cream));
}

function drawDiamond(g: SVGElement, p: Palette, accentFlip: boolean): void {
  g.append(polygon("240,28 392,135 240,242 88,135", p.ink));
  g.append(polygon("240,62 344,135 240,208 136,135", p.teal));
  g.append(polygon("240,96 296,135 240,174 184,135", p.accent));
  g.append(circle(accentFlip ? 78 : 402, 54, 16, p.gold));
  g.append(circle(accentFlip ? 402 : 78, 216, 12, p.mint));
  g.append(rect(0, 236, 480, 34, p.band));
}

function drawHorizon(g: SVGElement, p: Palette, accentFlip: boolean): void {
  g.append(rect(0, 0, 480, 78, p.band));
  g.append(rect(0, 78, 480, 64, p.teal));
  g.append(rect(0, 142, 480, 64, p.ink));
  g.append(rect(0, 206, 480, 64, p.forest));
  g.append(circle(accentFlip ? 108 : 372, 78, 34, p.gold));
  g.append(polygon(accentFlip ? "300,142 348,86 396,142" : "84,142 132,86 180,142", p.accent));
  g.append(roundRect(196, 188, 88, 14, 6, p.cream));
}

function drawMotif(g: SVGElement, p: Palette, motif: number, accentFlip: boolean): void {
  if (motif === 0) return;

  if (motif === 1) {
    const x = accentFlip ? 36 : 420;
    g.append(circle(x, 36, 7, p.cream));
    g.append(circle(x, 56, 7, p.accent));
    g.append(circle(x, 76, 7, p.gold));
    return;
  }

  if (motif === 2) {
    const x = accentFlip ? 28 : 412;
    g.append(roundRect(x, 198, 40, 8, 3, p.cream));
    g.append(roundRect(x, 212, 28, 8, 3, p.mint));
    g.append(roundRect(x, 226, 36, 8, 3, p.accent));
    return;
  }

  const x = accentFlip ? 42 : 438;
  g.append(polygon(`${x},214 ${x + 18},246 ${x - 18},246`, p.gold));
  g.append(circle(x, 196, 8, p.mint));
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
