import type { Destination, TravelPackage } from "./api";

export interface SearchLocationEntry {
  /** Primary display & search name (e.g., "Jaipur", "New Zealand") */
  name: string;
  /** Full display label shown in suggestions dropdown */
  label?: string;
  /** Exact route path to open when matched */
  href: string;
  /** Optional extra names or alternate spellings/keywords */
  aliases?: string[];
  /** Entry source category */
  type?: "destination" | "package" | "page";
  /** Optional subtitle for dropdown clarity */
  subtitle?: string;
}

/**
 * ============================================================================
 * MANUAL SEARCH PAGES REGISTRY
 * ============================================================================
 * Note: Any Destination or Package added from the `/admin` panel is synced
 * AUTOMATICALLY into search — you do NOT need to add Admin items here.
 *
 * Only add custom/static Next.js pages here if you create new standalone
 * routes outside `/admin` (for example: `{ name: "My Page", href: "/my-page" }`).
 * ============================================================================
 */
export const MANUAL_SEARCH_LOCATIONS: SearchLocationEntry[] = [
  {
    name: "Golden Triangle",
    label: "Golden Triangle Luxury Tour (Delhi – Agra – Jaipur)",
    href: "/golden-triangle",
    aliases: ["golden triangle tour", "delhi agra jaipur"],
    type: "page",
    subtitle: "Special Tour Page",
  },
  {
    name: "Taj with Varanasi",
    label: "Taj Mahal with Spiritual Varanasi",
    href: "/taj-varanasi",
    aliases: ["taj varanasi", "taj mahal varanasi"],
    type: "page",
    subtitle: "Special Tour Page",
  },
  {
    name: "Taj with Khajuraho & Varanasi",
    label: "Taj with Khajuraho & Varanasi Tour",
    href: "/taj-khajuraho-varanasi",
    aliases: ["khajuraho", "taj khajuraho varanasi", "khajuraho varanasi"],
    type: "page",
    subtitle: "Special Tour Page",
  },
  {
    name: "Same Day Tour",
    label: "Same Day Tours",
    href: "/same-tour",
    aliases: ["same day tours", "day tour", "one day tour"],
    type: "page",
    subtitle: "Tour Collection",
  },
  {
    name: "Custom Package",
    label: "Customised Tour Planner",
    href: "/custom-package",
    aliases: ["customised tour", "custom tour", "customize tour"],
    type: "page",
    subtitle: "Trip Planner",
  },
  {
    name: "Travel Guide",
    label: "Rajasthan Travel Guide",
    href: "/travel-guide",
    aliases: ["guide", "rajasthan guide"],
    type: "page",
    subtitle: "Guide Page",
  },
  {
    name: "Destinations",
    label: "All Destinations",
    href: "/destinations",
    aliases: ["places", "cities"],
    type: "page",
    subtitle: "Directory",
  },
  {
    name: "Packages",
    label: "All Tour Packages",
    href: "/packages",
    aliases: ["tour packages", "tours"],
    type: "page",
    subtitle: "Directory",
  },
  {
    name: "Gallery",
    label: "Photo Gallery",
    href: "/gallery",
    aliases: ["photos", "images"],
    type: "page",
    subtitle: "Page",
  },
  {
    name: "Blog",
    label: "Travel Blog & Stories",
    href: "/blog",
    aliases: ["articles", "stories"],
    type: "page",
    subtitle: "Page",
  },
  {
    name: "About",
    label: "About Marudhar Tours India",
    href: "/about",
    aliases: ["about us", "company"],
    type: "page",
    subtitle: "Page",
  },
  {
    name: "Contact",
    label: "Contact Us",
    href: "/contact",
    aliases: ["contact us", "office", "inquiry"],
    type: "page",
    subtitle: "Page",
  },
];

const DESTINATION_EXTRA_ALIASES: Record<string, string[]> = {
  jaipur: ["pink city", "jaipur rajasthan"],
  jodhpur: ["blue city", "sun city", "jodhpur rajasthan"],
  udaipur: ["city of lakes", "udaipur rajasthan"],
  jaisalmer: ["golden city", "thar desert", "jaisalmer rajasthan"],
  bikaner: ["camel country", "bikaner rajasthan"],
  agra: ["taj mahal", "agra uttar pradesh"],
  delhi: ["new delhi", "old delhi", "delhi ncr"],
  varanasi: ["kashi", "banaras", "benares", "varanasi uttar pradesh"],
  ranakpur: ["ranakpur jain temple", "ranakpur rajasthan"],
};

export function normalizeSearchText(value: string): string {
  return value
    .replace(/<[^>]*>/g, " ")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[-_,.:;()/]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function extractShortPlaceName(title: string): string {
  const clean = title.replace(/<[^>]*>/g, "").trim();
  // e.g. "Jaipur, Rajasthan" -> "Jaipur", "Delhi (NCR)" -> "Delhi", "Ajmer: Spiritual..." -> "Ajmer"
  const splitMatch = clean.split(/[,(:—–]/)[0]?.trim();
  return splitMatch || clean;
}

function getPackageRoute(pkg: TravelPackage): string {
  if (pkg.slug === "golden-triangle-and-spiritual-india") {
    return "/golden-triangle";
  }
  if (pkg.slug.startsWith("same-day-")) {
    return `/same-tour/${pkg.slug}`;
  }
  return `/packages/${pkg.slug}`;
}

export interface SearchIndexItem extends Required<Pick<SearchLocationEntry, "name" | "label" | "href" | "type">> {
  aliases: string[];
  subtitle: string;
  priority: number;
  normalizedTerms: string[];
}

/**
 * Combines live Destinations & Packages (from Admin/CMS/Mocks) with MANUAL_SEARCH_LOCATIONS.
 */
export function buildSearchIndex(
  destinations: Destination[] = [],
  packages: TravelPackage[] = []
): SearchIndexItem[] {
  const items: SearchIndexItem[] = [];
  const seenKey = new Set<string>();

  const pushUnique = (item: SearchIndexItem) => {
    const key = `${item.href}::${normalizeSearchText(item.name)}`;
    if (!item.name.trim() || !item.href.trim() || seenKey.has(key)) return;
    seenKey.add(key);
    items.push(item);
  };

  // 1. Dynamic Destinations (highest priority for location searches like "Jaipur", "Delhi", "New Zealand")
  for (const dest of destinations) {
    if (!dest.slug) continue;
    const fullTitle = (dest.title?.rendered || dest.slug).replace(/<[^>]*>/g, "").trim();
    const shortName = extractShortPlaceName(fullTitle);
    const slugWords = dest.slug.replace(/-/g, " ");
    const extra = DESTINATION_EXTRA_ALIASES[dest.slug.toLowerCase()] || [];
    const aliases = Array.from(
      new Set([fullTitle, shortName, slugWords, ...extra].filter(Boolean))
    );

    const normalizedTerms = Array.from(
      new Set(aliases.map(normalizeSearchText).filter(Boolean))
    );

    pushUnique({
      name: shortName,
      label: fullTitle,
      href: `/destinations/${dest.slug}`,
      aliases,
      type: "destination",
      subtitle: "Destination Guide",
      priority: 100,
      normalizedTerms,
    });
  }

  // 2. Manual Custom / Static Routes
  for (const manual of MANUAL_SEARCH_LOCATIONS) {
    const aliases = Array.from(
      new Set([manual.name, manual.label || "", ...(manual.aliases || [])].filter(Boolean))
    );
    const normalizedTerms = Array.from(
      new Set(aliases.map(normalizeSearchText).filter(Boolean))
    );

    pushUnique({
      name: manual.name,
      label: manual.label || manual.name,
      href: manual.href,
      aliases,
      type: manual.type || "page",
      subtitle: manual.subtitle || "Page",
      priority: 90,
      normalizedTerms,
    });
  }

  // 3. Dynamic Packages (including Same-Day city packages like Ajmer, Pushkar, Sawai Madhopur)
  for (const pkg of packages) {
    if (!pkg.slug) continue;
    const fullTitle = (pkg.title?.rendered || pkg.slug).replace(/<[^>]*>/g, "").trim();
    const isSameDay = pkg.slug.startsWith("same-day-");
    const shortName = isSameDay ? extractShortPlaceName(fullTitle) : fullTitle;
    const slugCity = isSameDay ? pkg.slug.replace(/^same-day-/, "").replace(/-/g, " ") : "";
    const mapLoc = (pkg.meta?.map_location || "").trim();

    const aliases = Array.from(
      new Set(
        [
          fullTitle,
          shortName,
          slugCity,
          pkg.slug.replace(/-/g, " "),
          mapLoc && !mapLoc.includes(",") ? mapLoc : "",
        ].filter(Boolean)
      )
    );

    const normalizedTerms = Array.from(
      new Set(aliases.map(normalizeSearchText).filter(Boolean))
    );

    pushUnique({
      name: shortName,
      label: fullTitle,
      href: getPackageRoute(pkg),
      aliases,
      type: "package",
      subtitle: pkg.meta?.duration ? `Tour • ${pkg.meta.duration}` : "Tour Package",
      priority: isSameDay ? 80 : 70,
      normalizedTerms,
    });
  }

  return items.sort((a, b) => b.priority - a.priority);
}

/**
 * Damerau-Levenshtein distance handles adjacent character transpositions
 * (e.g., "dehli" -> "delhi", "jiapur" -> "jaipur") as distance 1.
 */
function damerauLevenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;

  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + cost);
      }
    }
  }
  return dp[m][n];
}

function getMaxTypoDistance(len: number): number {
  if (len <= 3) return 1;
  if (len <= 6) return 2;
  return 3;
}

export type LocationSearchResolution =
  | { status: "empty" }
  | { status: "match"; item: SearchIndexItem }
  | { status: "spelling_mistake"; query: string; suggestions: SearchIndexItem[] }
  | { status: "not_found"; query: string; popularLocations: SearchIndexItem[] };

/**
 * Resolves a user search query strictly:
 * 1. Exact match on a location/page/package -> redirect directly to `item.href`
 * 2. Close fuzzy match (spelling mistake) -> return spelling warning + suggested corrections
 * 3. Unknown location -> return not_found warning + popular available locations
 */
export function resolveLocationSearch(
  rawQuery: string,
  index: SearchIndexItem[]
): LocationSearchResolution {
  const query = normalizeSearchText(rawQuery);
  if (!query) {
    return { status: "empty" };
  }

  // 1. Exact term match (respecting priority: Destination > Page > Package)
  const exactMatch = index.find((item) => item.normalizedTerms.includes(query));
  if (exactMatch) {
    return { status: "match", item: exactMatch };
  }

  // 2. Multi-word phrase exact containment (e.g., "khajuraho" inside "taj with khajuraho and varanasi")
  if (query.length >= 4) {
    const wordBoundaryRegex = new RegExp(`(^|\\s)${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(\\s|$)`);
    const wordMatches = index.filter((item) =>
      item.normalizedTerms.some((term) => wordBoundaryRegex.test(term))
    );
    if (wordMatches.length === 1) {
      return { status: "match", item: wordMatches[0] };
    }
  }

  // 3. Spelling mistake detection using Damerau-Levenshtein
  const scored: { item: SearchIndexItem; score: number }[] = [];
  const seenHref = new Set<string>();

  for (const item of index) {
    let bestDist = Infinity;

    for (const term of item.normalizedTerms) {
      const dist = damerauLevenshtein(query, term);
      const maxDist = getMaxTypoDistance(Math.max(query.length, term.length));
      if (dist <= maxDist) {
        bestDist = Math.min(bestDist, dist);
      }

      // Also check individual words for multi-word names like "New Zealand" vs "New Zeland"
      const termWords = term.split(" ");
      if (termWords.length > 1 && !query.includes(" ")) {
        for (const w of termWords) {
          if (w.length < 3) continue;
          const wDist = damerauLevenshtein(query, w);
          const wMax = getMaxTypoDistance(Math.max(query.length, w.length));
          if (wDist <= wMax) {
            bestDist = Math.min(bestDist, wDist + 0.25);
          }
        }
      }

      // Prefix match for incomplete typing (e.g., "Jaip" -> "Jaipur", "Ranak" -> "Ranakpur")
      if (query.length >= 3 && term.startsWith(query)) {
        bestDist = Math.min(bestDist, 0.5);
      }
    }

    if (bestDist < Infinity && !seenHref.has(item.href)) {
      seenHref.add(item.href);
      // Lower score is better; give slight tie-breaker preference to higher priority
      scored.push({ item, score: bestDist - item.priority * 0.001 });
    }
  }

  scored.sort((a, b) => a.score - b.score);

  if (scored.length > 0) {
    return {
      status: "spelling_mistake",
      query: rawQuery.trim(),
      suggestions: scored.slice(0, 3).map((s) => s.item),
    };
  }

  // 4. Completely unknown query
  const popularLocations = index
    .filter((item) => item.type === "destination")
    .slice(0, 6);

  return {
    status: "not_found",
    query: rawQuery.trim(),
    popularLocations,
  };
}

/**
 * Live dropdown suggestions as the user types.
 */
export function getLocationSuggestions(
  rawQuery: string,
  index: SearchIndexItem[],
  limit = 7
): SearchIndexItem[] {
  const query = normalizeSearchText(rawQuery);
  if (!query) {
    return index.filter((i) => i.type === "destination").slice(0, limit);
  }

  const startsWithMatches: SearchIndexItem[] = [];
  const includesMatches: SearchIndexItem[] = [];
  const seenHref = new Set<string>();

  for (const item of index) {
    if (seenHref.has(item.href)) continue;
    const isStart = item.normalizedTerms.some((t) => t.startsWith(query));
    if (isStart) {
      seenHref.add(item.href);
      startsWithMatches.push(item);
      continue;
    }
    const isInclude = item.normalizedTerms.some((t) => t.includes(query));
    if (isInclude) {
      seenHref.add(item.href);
      includesMatches.push(item);
    }
  }

  const combined = [...startsWithMatches, ...includesMatches];
  if (combined.length > 0) {
    return combined.slice(0, limit);
  }

  // If no substring match, surface spelling suggestions inside dropdown too
  const resolved = resolveLocationSearch(rawQuery, index);
  if (resolved.status === "spelling_mistake") {
    return resolved.suggestions;
  }

  return [];
}

/**
 * Checks whether a TravelPackage relates to a Destination or search query
 * across destination_id, title, slug, map_location, highlights, overview, and itinerary.
 */
export function packageMatchesDestinationOrQuery(
  pkg: TravelPackage,
  dest?: Destination | null,
  rawQuery?: string
): boolean {
  if (dest && pkg.meta?.destination_id && pkg.meta.destination_id === dest.id) {
    return true;
  }

  const termsToMatch: string[] = [];
  if (dest) {
    const shortName = extractShortPlaceName(dest.title?.rendered || dest.slug);
    termsToMatch.push(normalizeSearchText(shortName));
    termsToMatch.push(normalizeSearchText(dest.slug.replace(/-/g, " ")));
  }
  if (rawQuery) {
    const normQ = normalizeSearchText(rawQuery);
    if (normQ) termsToMatch.push(normQ);
  }

  const uniqueTerms = Array.from(new Set(termsToMatch)).filter((t) => t.length >= 2);
  if (uniqueTerms.length === 0) return true;

  const haystack = normalizeSearchText(
    [
      pkg.title?.rendered || "",
      pkg.slug || "",
      pkg.excerpt?.rendered || "",
      pkg.content?.rendered || "",
      pkg.meta?.map_location || "",
      pkg.meta?.overview || "",
      ...(pkg.meta?.highlights || []),
      ...(pkg.categories_names || []),
      ...(pkg.meta?.day_wise_itinerary || []).flatMap((d) => [d.title, d.description]),
    ].join(" ")
  );

  return uniqueTerms.some((term) => haystack.includes(term));
}
