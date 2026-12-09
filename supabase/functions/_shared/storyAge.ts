// How old a story is, counted from when the news happened (source_published_at)
// and only then from when this site published it. A missing date is a piece
// written here: the publish gate treats that as age 0, and so does the queue.

export type DatedArticle = {
  source_published_at?: string | null;
  published_at?: string | null;
};

export function storyAgeHoursAt(article: DatedArticle, atMs: number): number {
  const when = article.source_published_at || article.published_at;
  if (!when) return 0;
  const born = Date.parse(when);
  if (!Number.isFinite(born)) return 0;
  return (atMs - born) / 3_600_000;
}

// The story is queued five minutes after its post, and the sweep can be a few
// minutes late. One hour of margin is the same slack hit slots already use,
// so an article accepted here still passes the publish gate (`age > max`).
const STORY_LAG_MS = 5 * 60_000;
const SWEEP_SLACK_MS = 10 * 60_000;
const MARGIN_HOURS = 1;

export function freshForSocialSlot(article: DatedArticle, slotMs: number, maxAgeHours: number): boolean {
  const atPublish = slotMs + STORY_LAG_MS + SWEEP_SLACK_MS;
  return storyAgeHoursAt(article, atPublish) <= maxAgeHours - MARGIN_HOURS;
}
