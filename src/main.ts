import "./styles.css";
import { createCoverArt } from "./covers";
import {
  PLATFORM_LABELS,
  PLATFORMS,
  RELEASE_LABELS,
  RELEASE_TYPES,
  type Game,
  type GamesFile,
  type Platform,
  type ReleaseType,
} from "./types";

const RELEASE_FILTERS: Array<{ id: "all" | ReleaseType; label: string }> = [
  { id: "all", label: "All" },
  ...RELEASE_TYPES.map((id) => ({ id, label: RELEASE_LABELS[id] })),
];

const PLATFORM_FILTERS: Array<{ id: "all" | Platform; label: string }> = [
  { id: "all", label: "All" },
  ...PLATFORMS.map((id) => ({ id, label: PLATFORM_LABELS[id] })),
];

const STATS_PLATFORM_ORDER: Platform[] = [
  "web",
  "vibe-coding",
  "spawn",
  "itch",
  "steam",
  "other",
];

const STATS_RELEASE_ORDER: ReleaseType[] = ["browser", "demo", "early-private", "full"];

const STATS_RELEASE_LABELS: Record<ReleaseType, string> = {
  browser: "Browser",
  demo: "Demo",
  "early-private": "Early / Private",
  full: "Full",
};

type Filters = {
  query: string;
  releaseType: "all" | ReleaseType;
  platform: "all" | Platform;
  genre: string;
};

const state: Filters = {
  query: "",
  releaseType: "all",
  platform: "all",
  genre: "all",
};

const app = document.querySelector<HTMLDivElement>("#app");
if (!app) {
  throw new Error("Missing #app root");
}

void boot(app);

async function boot(root: HTMLDivElement): Promise<void> {
  root.replaceChildren(statusMessage("Loading today’s games…"));

  try {
    const response = await fetch(`${import.meta.env.BASE_URL}games.json`, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`Could not load games.json (${response.status})`);
    }
    const data = parseGamesFile(await response.json());
    renderApp(root, data);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Could not load the games feed.";
    root.replaceChildren(statusMessage(message, "error"));
  }
}

function renderApp(root: HTMLDivElement, data: GamesFile): void {
  const page = el("div", "page");
  page.append(
    renderHero(data),
    renderStats(data.games),
    ...(data.isSampleData ? [renderBanner()] : []),
    renderToolbar(data.games),
  );

  const feed = el("main");
  feed.id = "feed";
  page.append(feed);
  root.replaceChildren(page);

  const redraw = () => renderFeed(feed, data.games, redraw);
  bindToolbar(redraw);
  redraw();
}

function renderHero(data: GamesFile): HTMLElement {
  const hero = el("header", "hero");
  const copy = el("div");
  copy.append(
    textEl("p", "kicker", "Indie discovery feed"),
    textEl("h1", "", "WHAT TO PLAY TODAY"),
    textEl(
      "p",
      "lede",
      "Newest indie games, demos, browser experiments, and early or private releases.",
    ),
  );

  const updated = textEl("p", "updated", `Last updated ${formatUpdatedAt(data.updatedAt)}`);
  hero.append(copy, updated);
  return hero;
}

function renderStats(games: Game[]): HTMLElement {
  const stats = el("section", "stats");
  stats.id = "catalog-stats";
  stats.setAttribute("aria-label", "Catalog totals");

  const total = games.length;
  const heading = el("div", "stats-heading");
  heading.append(
    textEl("p", "stats-total", total === 1 ? "1 Game" : `${total} Games`),
    textEl("p", "stats-filter", `Showing ${total} of ${total}`),
  );
  heading.querySelector(".stats-filter")?.setAttribute("hidden", "");

  const platformCounts = countBy(games, (game) => game.platform);
  const releaseCounts = countBy(games, (game) => game.releaseType);

  stats.append(
    heading,
    statsGroup(
      "Platforms",
      STATS_PLATFORM_ORDER.flatMap((platform) => {
        const count = platformCounts.get(platform) ?? 0;
        return count > 0 ? [`${PLATFORM_LABELS[platform]} ${count}`] : [];
      }),
    ),
    statsGroup(
      "Release types",
      STATS_RELEASE_ORDER.flatMap((releaseType) => {
        const count = releaseCounts.get(releaseType) ?? 0;
        return count > 0 ? [`${STATS_RELEASE_LABELS[releaseType]} ${count}`] : [];
      }),
    ),
  );

  return stats;
}

function statsGroup(label: string, items: string[]): HTMLElement {
  const group = el("div", "stats-group");
  group.append(textEl("p", "stats-label", label));
  const row = el("div", "stats-pills");
  for (const item of items) {
    row.append(textEl("span", "stats-pill", item));
  }
  group.append(row);
  return group;
}

function updateStatsFilter(visibleCount: number, totalCount: number): void {
  const filter = document.querySelector<HTMLElement>(".stats-filter");
  if (!filter) return;

  const active = filtersActive();
  filter.hidden = !active;
  filter.textContent = `Showing ${visibleCount} of ${totalCount}`;
}

function renderBanner(): HTMLElement {
  return textEl(
    "p",
    "banner",
    "Sample data until the first live sync. These listings are fictional placeholders so search, filters, and day grouping can be tried immediately.",
  );
}

function renderToolbar(games: Game[]): HTMLElement {
  const toolbar = el("section", "toolbar");
  toolbar.setAttribute("aria-label", "Search and filters");

  const search = document.createElement("input");
  search.className = "search";
  search.id = "search";
  search.type = "search";
  search.placeholder = "Search games";
  search.setAttribute("aria-label", "Search title, creator, description, genre, or platform");
  search.autocomplete = "off";

  const searchRow = el("div", "search-row");
  searchRow.append(search, genreSelect(games));

  toolbar.append(
    searchRow,
    chipRow("Release", "releaseType", RELEASE_FILTERS),
    chipRow("Platform", "platform", PLATFORM_FILTERS),
  );
  return toolbar;
}

function chipRow<T extends string>(
  label: string,
  key: "releaseType" | "platform",
  options: Array<{ id: T; label: string }>,
): HTMLElement {
  const row = el("div", "filter-row");
  row.append(textEl("span", "filter-label", label));

  for (const option of options) {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.dataset.filter = key;
    chip.dataset.value = option.id;
    chip.textContent = option.label;
    chip.setAttribute("aria-pressed", String(state[key] === option.id));
    row.append(chip);
  }

  return row;
}

function genreSelect(games: Game[]): HTMLSelectElement {
  const select = document.createElement("select");
  select.className = "genre-select";
  select.id = "genre";
  select.setAttribute("aria-label", "Filter by genre");

  const genres = [...new Set(games.map((game) => game.genre).filter(Boolean))].sort((a, b) =>
    a.localeCompare(b),
  );

  select.append(optionEl("all", "All genres"));
  for (const genre of genres) {
    select.append(optionEl(genre, genre));
  }

  return select;
}

function bindToolbar(redraw: () => void): void {
  const search = document.querySelector<HTMLInputElement>("#search");
  const genre = document.querySelector<HTMLSelectElement>("#genre");

  search?.addEventListener("input", () => {
    state.query = search.value;
    redraw();
  });

  genre?.addEventListener("change", () => {
    state.genre = genre.value;
    redraw();
  });

  document.querySelectorAll<HTMLButtonElement>(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const key = chip.dataset.filter;
      const value = chip.dataset.value;
      if ((key !== "releaseType" && key !== "platform") || !value) return;
      if (key === "releaseType") {
        state.releaseType = value as Filters["releaseType"];
      } else {
        state.platform = value as Filters["platform"];
      }
      document.querySelectorAll<HTMLButtonElement>(`.chip[data-filter="${key}"]`).forEach((other) => {
        other.setAttribute("aria-pressed", String(other.dataset.value === value));
      });
      redraw();
    });
  });
}

function renderFeed(feed: HTMLElement, games: Game[], redraw: () => void): void {
  const visible = games
    .filter(matchesFilters)
    .sort((a, b) => Date.parse(b.spottedAt) - Date.parse(a.spottedAt));

  updateStatsFilter(visible.length, games.length);
  feed.replaceChildren();
  feed.append(
    textEl(
      "p",
      "result-meta",
      filtersActive()
        ? `Showing ${visible.length} of ${games.length}`
        : visible.length === 1
          ? "1 game"
          : `${visible.length} games`,
    ),
  );

  if (visible.length === 0) {
    feed.append(emptyState(redraw));
    return;
  }

  for (const [label, group] of groupByDay(visible)) {
    const section = el("section", "day");
    section.append(textEl("h2", "", label));
    const grid = el("div", "grid");
    for (const game of group) {
      grid.append(renderCard(game));
    }
    section.append(grid);
    feed.append(section);
  }
}

function renderCard(game: Game): HTMLElement {
  const card = el("article", "card");
  card.append(renderThumb(game));

  const body = el("div", "card-body");
  body.append(textEl("h3", "", game.title), renderBadges(game));

  const creator = renderCreator(game);
  if (creator) body.append(creator);

  body.append(textEl("p", "description", game.description), renderMeta(game));

  const playUrl = safeHttpUrl(game.url);
  if (playUrl) {
    const play = document.createElement("a");
    play.className = "play";
    play.href = playUrl;
    play.target = "_blank";
    play.rel = "noopener noreferrer";
    play.textContent = "Play / View";
    body.append(play);
  }

  card.append(body);
  return card;
}

function renderThumb(game: Game): HTMLElement {
  const thumb = el("div", "thumb");
  const imageUrl = safeHttpUrl(game.thumbnailUrl) ?? localAssetUrl(game.thumbnailUrl);

  if (imageUrl) {
    const img = document.createElement("img");
    img.src = imageUrl;
    img.alt = "";
    img.loading = "lazy";
    img.addEventListener("error", () => {
      thumb.replaceChildren(createCoverArt(game));
    });
    thumb.append(img);
    return thumb;
  }

  thumb.append(createCoverArt(game));
  return thumb;
}

function renderBadges(game: Game): HTMLElement {
  const badges = el("div", "badges");
  badges.append(
    textEl("span", "badge", RELEASE_LABELS[game.releaseType]),
    textEl("span", "badge", PLATFORM_LABELS[game.platform]),
  );
  if (game.genre.trim()) {
    badges.append(textEl("span", "badge", game.genre));
  }
  return badges;
}

function renderCreator(game: Game): HTMLElement | null {
  const name = game.creatorName.trim();
  const bio = game.creatorBio.trim();
  if (!name && !bio) return null;

  const creator = el("p", "creator");
  const profileUrl = safeHttpUrl(game.creatorUrl);

  if (name) {
    if (profileUrl) {
      const link = document.createElement("a");
      link.className = "creator-link";
      link.href = profileUrl;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = name;
      creator.append(link);
    } else {
      const label = document.createElement("strong");
      label.textContent = name;
      creator.append(label);
    }
  }

  if (bio) {
    creator.append(document.createTextNode(name ? ` · ${bio}` : bio));
  }

  return creator;
}

function renderMeta(game: Game): HTMLElement {
  const meta = el("div", "meta");
  meta.append(textEl("span", "", `Spotted ${formatSpottedAt(game.spottedAt)}`));

  const sourceUrl = safeHttpUrl(game.sourceUrl);
  const sourceLabel = game.sourceLabel.trim();
  if (sourceUrl) {
    const source = document.createElement("a");
    source.className = "source-link";
    source.href = sourceUrl;
    source.target = "_blank";
    source.rel = "noopener noreferrer";
    source.textContent = sourceLabel || "Source";
    meta.append(source);
  }

  return meta;
}

function matchesFilters(game: Game): boolean {
  if (state.releaseType !== "all" && game.releaseType !== state.releaseType) return false;
  if (state.platform !== "all" && game.platform !== state.platform) return false;
  if (state.genre !== "all" && game.genre !== state.genre) return false;

  const query = state.query.trim().toLowerCase();
  if (!query) return true;

  const haystack = [
    game.title,
    game.creatorName,
    game.creatorBio,
    game.description,
    game.genre,
    PLATFORM_LABELS[game.platform],
    game.platform,
    RELEASE_LABELS[game.releaseType],
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(query);
}

function filtersActive(): boolean {
  return (
    state.query.trim() !== "" ||
    state.releaseType !== "all" ||
    state.platform !== "all" ||
    state.genre !== "all"
  );
}

function groupByDay(games: Game[]): Array<[string, Game[]]> {
  const groups = new Map<string, Game[]>();

  for (const game of games) {
    const key = dayKey(game.spottedAt);
    const list = groups.get(key) ?? [];
    list.push(game);
    groups.set(key, list);
  }

  return [...groups.entries()].map(([key, group]) => [dayLabel(key), group]);
}

function dayKey(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "unknown";
  return localDayKey(date);
}

function localDayKey(date: Date): string {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

function dayLabel(key: string): string {
  if (key === "unknown") return "Unknown date";

  const today = localDayKey(new Date());
  const yesterdayDate = new Date();
  yesterdayDate.setDate(yesterdayDate.getDate() - 1);
  const yesterday = localDayKey(yesterdayDate);

  if (key === today) return "Today";
  if (key === yesterday) return "Yesterday";

  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function formatUpdatedAt(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "unknown";
  return date.toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function formatSpottedAt(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "unknown time";
  return date.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function parseGamesFile(value: unknown): GamesFile {
  if (!value || typeof value !== "object") {
    throw new Error("games.json must be an object with updatedAt and games.");
  }

  const record = value as Record<string, unknown>;
  const games = Array.isArray(record.games) ? record.games.flatMap(parseGame) : [];

  return {
    updatedAt: typeof record.updatedAt === "string" ? record.updatedAt : "",
    isSampleData: record.isSampleData === true,
    games,
  };
}

function parseGame(value: unknown): Game[] {
  if (!value || typeof value !== "object") return [];
  const record = value as Record<string, unknown>;
  const releaseType = asReleaseType(record.releaseType);
  const platform = asPlatform(record.platform);
  if (
    typeof record.id !== "string" ||
    typeof record.title !== "string" ||
    typeof record.url !== "string" ||
    !releaseType ||
    !platform ||
    typeof record.genre !== "string" ||
    typeof record.description !== "string" ||
    typeof record.creatorName !== "string" ||
    typeof record.spottedAt !== "string"
  ) {
    return [];
  }

  return [
    {
      id: record.id,
      title: record.title,
      url: record.url,
      releaseType,
      platform,
      genre: record.genre,
      description: record.description,
      creatorName: record.creatorName,
      creatorBio: asString(record.creatorBio),
      creatorUrl: asString(record.creatorUrl),
      thumbnailUrl: asString(record.thumbnailUrl),
      sourceUrl: asString(record.sourceUrl),
      sourceLabel: asString(record.sourceLabel),
      spottedAt: record.spottedAt,
    },
  ];
}

function asReleaseType(value: unknown): ReleaseType | null {
  return RELEASE_TYPES.includes(value as ReleaseType) ? (value as ReleaseType) : null;
}

function asPlatform(value: unknown): Platform | null {
  return PLATFORMS.includes(value as Platform) ? (value as Platform) : null;
}

function asString(value: unknown): string {
  return typeof value === "string" ? value : "";
}

function safeHttpUrl(value: string): string | null {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.protocol === "http:" || url.protocol === "https:") return url.href;
  } catch {
    return null;
  }
  return null;
}

function localAssetUrl(value: string): string | null {
  if (!value.startsWith("/") || value.startsWith("//")) return null;
  return value;
}

function emptyState(redraw: () => void): HTMLElement {
  const wrap = el("div", "empty");
  wrap.append(textEl("p", "", "No games match those filters."));

  const clear = document.createElement("button");
  clear.type = "button";
  clear.className = "clear-filters";
  clear.textContent = "Clear filters";
  clear.addEventListener("click", () => {
    state.query = "";
    state.releaseType = "all";
    state.platform = "all";
    state.genre = "all";

    const search = document.querySelector<HTMLInputElement>("#search");
    const genre = document.querySelector<HTMLSelectElement>("#genre");
    if (search) search.value = "";
    if (genre) genre.value = "all";
    document.querySelectorAll<HTMLButtonElement>(".chip").forEach((chip) => {
      chip.setAttribute("aria-pressed", String(chip.dataset.value === "all"));
    });
    redraw();
  });
  wrap.append(clear);
  return wrap;
}

function statusMessage(message: string, kind: "empty" | "error" | "" = ""): HTMLElement {
  return textEl("p", kind || "empty", message);
}

function countBy<T extends string>(games: Game[], key: (game: Game) => T): Map<T, number> {
  const counts = new Map<T, number>();
  for (const game of games) {
    const value = key(game);
    counts.set(value, (counts.get(value) ?? 0) + 1);
  }
  return counts;
}

function el(tag: string, className = ""): HTMLElement {
  const node = document.createElement(tag);
  if (className) node.className = className;
  return node;
}

function textEl(tag: string, className: string, text: string): HTMLElement {
  const node = el(tag, className);
  node.textContent = text;
  return node;
}

function optionEl(value: string, label: string): HTMLOptionElement {
  const option = document.createElement("option");
  option.value = value;
  option.textContent = label;
  return option;
}
