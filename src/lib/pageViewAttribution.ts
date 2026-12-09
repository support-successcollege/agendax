/**
 * First-touch campaign attribution for page views.
 *
 * The tracker used to store only the pathname, so `?utm_*` never reached
 * `page_views`. These helpers read the landing query string and keep the
 * first non-empty touch for the browser tab (sessionStorage), so a click
 * from a post still explains the articles the reader opens afterwards.
 */

export const ATTRIBUTION_STORAGE_KEY = "agendax_attribution";

/** Matches the columns added in the page-view attribution migration. */
const MAX_LEN = 200;

export type Attribution = {
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_content: string | null;
  short_id: string | null;
};

export const EMPTY_ATTRIBUTION: Attribution = {
  utm_source: null,
  utm_medium: null,
  utm_campaign: null,
  utm_content: null,
  short_id: null,
};

const FIELDS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "short_id"] as const;

export type AttributionStorage = {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
};

const clip = (value: string): string | null => {
  const trimmed = value.trim();
  if (!trimmed) return null;
  return trimmed.slice(0, MAX_LEN);
};

export function parseAttribution(search: string): Attribution {
  const raw = search.startsWith("?") ? search.slice(1) : search;
  const params = new URLSearchParams(raw);
  const found: Partial<Record<(typeof FIELDS)[number], string>> = {};
  params.forEach((value, key) => {
    const name = key.toLowerCase();
    if (!(FIELDS as readonly string[]).includes(name)) return;
    const field = name as (typeof FIELDS)[number];
    if (found[field] != null) return;
    const clipped = clip(value);
    if (clipped) found[field] = clipped;
  });
  return {
    utm_source: found.utm_source ?? null,
    utm_medium: found.utm_medium ?? null,
    utm_campaign: found.utm_campaign ?? null,
    utm_content: found.utm_content ?? null,
    short_id: found.short_id ?? null,
  };
}

export function hasAttribution(value: Attribution): boolean {
  return FIELDS.some((field) => value[field] != null);
}

function coerceAttribution(value: unknown): Attribution {
  if (!value || typeof value !== "object") return { ...EMPTY_ATTRIBUTION };
  const row = value as Record<string, unknown>;
  const pick = (field: (typeof FIELDS)[number]): string | null =>
    typeof row[field] === "string" ? clip(row[field] as string) : null;
  return {
    utm_source: pick("utm_source"),
    utm_medium: pick("utm_medium"),
    utm_campaign: pick("utm_campaign"),
    utm_content: pick("utm_content"),
    short_id: pick("short_id"),
  };
}

/**
 * The first landing in this tab that carried a campaign parameter wins.
 * Later pages (and a second campaign in the same tab) keep that touch.
 * An empty landing does not lock the tab: a later URL can still be first.
 */
export function firstTouchAttribution(search: string, storage: AttributionStorage | null): Attribution {
  const current = parseAttribution(search);
  if (!storage) return current;
  try {
    const raw = storage.getItem(ATTRIBUTION_STORAGE_KEY);
    if (raw) {
      const stored = coerceAttribution(JSON.parse(raw));
      if (hasAttribution(stored)) return stored;
    }
    if (hasAttribution(current)) {
      storage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(current));
      return current;
    }
  } catch {
    return current;
  }
  return current;
}

/**
 * Signals a normal desktop browser does not set. The Dec 2026 spike was a
 * JS-capable client with a fresh visitor id and a Chrome-like UA on every
 * hit, which a user-agent regex cannot see. `navigator.webdriver` and the
 * headless client hint are set by Playwright, Puppeteer and headless Chrome
 * and not by a person reading the site.
 */
export type AutomationProbe = {
  webdriver: boolean;
  userAgent: string;
  brands: string[];
  phantom: boolean;
  selenium: boolean;
  nightmare: boolean;
};

export function automationReason(probe: AutomationProbe): string | null {
  if (probe.webdriver) return "webdriver";
  if (/headless/i.test(probe.userAgent)) return "headless";
  if (probe.brands.some((brand) => /headless/i.test(brand))) return "headless";
  if (probe.phantom) return "phantom";
  if (probe.selenium) return "selenium";
  if (probe.nightmare) return "nightmare";
  return null;
}

/**
 * Prefix the stored user-agent so `human_page_views` (which already rejects
 * the token `bot`) drops the hit. The original UA stays after the marker.
 */
export function userAgentForView(userAgent: string, reason: string | null): string {
  if (!reason) return userAgent;
  if (/^bot;/i.test(userAgent)) return userAgent;
  return `bot;${reason} ${userAgent}`.trim();
}
