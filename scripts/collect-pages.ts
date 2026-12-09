// Build-time enumeration of the dynamic routes to prerender.
//
// There is no server on GitHub Pages, so /article/<slug> only exists if a real
// HTML file was written for it during the build. This queries Supabase over
// PostgREST (anon key, same rows the public site can already read) and hands
// TanStack Start the full page list.

// No `news` field here: TanStack's sitemap generator emits <news:news> without
// declaring the namespace, which Google rejects as an unbound prefix. Google
// News is served by the standalone news-sitemap.xml that postbuild writes.
type PageEntry = {
  path: string;
  sitemap?: {
    /** Prerender the page but leave it out of sitemap.xml. */
    exclude?: boolean;
    priority?: number;
    changefreq?: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
    lastmod?: string;
  };
};

const STATIC_PAGES: PageEntry[] = [
  { path: "/", sitemap: { priority: 1.0, changefreq: "hourly" } },
  { path: "/about", sitemap: { priority: 0.5, changefreq: "monthly" } },
  // The page every channel and post points at, so it ranks for the brand too.
  { path: "/join", sitemap: { priority: 0.8, changefreq: "monthly" } },
  // The email digest. Was a 404 because no route existed; posts and the
  // footer now point here, so it has to be a real prerendered page.
  { path: "/newsletter", sitemap: { priority: 0.8, changefreq: "monthly" } },
  // Who writes the site: the newsroom and its writers.
  { path: "/newsroom", sitemap: { priority: 0.6, changefreq: "monthly" } },
  { path: "/jobs", sitemap: { priority: 0.7, changefreq: "daily" } },
  { path: "/toolbox", sitemap: { priority: 0.6, changefreq: "weekly" } },
  { path: "/courses", sitemap: { priority: 0.7, changefreq: "weekly" } },
  { path: "/privacy", sitemap: { priority: 0.3, changefreq: "yearly" } },
  { path: "/terms", sitemap: { priority: 0.3, changefreq: "yearly" } },
  { path: "/accessibility", sitemap: { priority: 0.3, changefreq: "yearly" } },
];

// Google News only indexes the last 48h, so older articles are prerendered for
// the regular sitemap but deliberately carry no <news:news> block.
const NEWS_WINDOW_MS = 48 * 60 * 60 * 1000;

// PostgREST answers with at most 1,000 rows per request on this project,
// whatever `limit` asks for, and it truncates silently. So every table is read
// in pages, and the total the server reports is what ends the loop: an article
// that is published but missing from this list is a permanent 404 for crawlers.
const PAGE_SIZE = 1000;
// 50 pages = 50,000 rows. Needing more than that is a bug, not a bigger site.
const MAX_PAGES = 50;

/** `query` carries no limit/offset: `maxRows` is the limit, paging is done here. */
async function selectRows<T>(
  env: Record<string, string>,
  table: string,
  query: string,
  maxRows: number,
): Promise<T[]> {
  const url = env["VITE_SUPABASE_URL"];
  const key = env["VITE_SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) {
    throw new Error(
      "collect-pages: VITE_SUPABASE_URL / VITE_SUPABASE_PUBLISHABLE_KEY are required to enumerate prerender routes.",
    );
  }

  const rows: T[] = [];
  for (let page = 1; page <= MAX_PAGES; page++) {
    const pageLimit = Math.min(PAGE_SIZE, maxRows - rows.length);
    const response = await fetch(
      `${url}/rest/v1/${table}?${query}&limit=${pageLimit}&offset=${rows.length}`,
      { headers: { apikey: key, Accept: "application/json", Prefer: "count=exact" } },
    );
    if (!response.ok) {
      throw new Error(
        `collect-pages: ${table} query failed with ${response.status} ${await response.text()}`,
      );
    }
    const batch = (await response.json()) as T[];
    rows.push(...batch);

    // Content-Range is "0-999/1114": after the slash, every row the query matches.
    const contentRange = response.headers.get("content-range");
    const total = Number(contentRange?.split("/")[1]);
    if (!Number.isFinite(total)) {
      throw new Error(
        `collect-pages: ${table} returned no row count (Content-Range: ${contentRange}), cannot tell if the list is complete.`,
      );
    }

    const expected = Math.min(total, maxRows);
    if (rows.length >= expected) {
      const capped = total > maxRows ? ` - CAPPED by limit ${maxRows}, raise it` : "";
      console.log(
        `[collect-pages] ${table}: ${rows.length} of ${total} rows in ${page} request(s)${capped}`,
      );
      return rows;
    }
    if (batch.length === 0) {
      throw new Error(
        `collect-pages: ${table} stopped at ${rows.length} of ${expected} rows (empty page).`,
      );
    }
  }
  throw new Error(
    `collect-pages: ${table} was not fully read within ${MAX_PAGES} pages (${rows.length} rows so far).`,
  );
}

export async function collectPrerenderPages(
  env: Record<string, string>,
): Promise<PageEntry[]> {
  const [articles, courses, events, jobs, categories, authors] = await Promise.all([
    selectRows<{ slug: string | null; id: string; date: string; title: string; content_updated_at: string | null; published_at: string | null }>(
      env,
      "articles",
      // `date` is a calendar day shared by many articles; without the id
      // tiebreaker the order is not stable and pages can skip or repeat rows.
      "select=slug,id,date,title,content_updated_at,published_at&is_draft=eq.false&order=date.desc,id.desc",
      5000,
    ),
    selectRows<{ slug: string }>(
      env,
      "courses",
      "select=slug&is_published=eq.true",
      500,
    ),
    selectRows<{ slug: string }>(env, "events", "select=slug", 500),
    selectRows<{ id: string }>(env, "jobs", "select=id&is_active=eq.true", 1000),
    selectRows<{ slug: string }>(
      env,
      "categories",
      "select=slug&is_active=eq.true",
      100,
    ),
    // Active writers only (RLS hides the rest from anon), and only those with
    // a published story: an empty profile is noindex, so it stays out of the
    // sitemap too.
    selectRows<{ slug: string }>(
      env,
      "author_article_counts",
      "select=slug&published_count=gt.0",
      500,
    ),
  ]);

  const now = Date.now();

  const articlePages: PageEntry[] = articles.map((article) => {
    const publishedAt = new Date(article.published_at || article.date);
    // lastmod means "when the text changed", not "when we last built" and not
    // "when any column was written". content_updated_at moves only when a
    // reader would see a difference, so a story that genuinely developed gets a
    // fresh signal while pinning or unpinning one changes nothing.
    const lastModified = new Date(article.content_updated_at || article.published_at || article.date);
    const isFresh = now - publishedAt.getTime() < NEWS_WINDOW_MS;
    return {
      // The slug is used raw: TanStack encodes it when requesting the page, and
      // Pages serves the Hebrew directory name back correctly.
      path: `/article/${article.slug || article.id}`,
      sitemap: {
        priority: isFresh ? 0.9 : 0.6,
        changefreq: isFresh ? "hourly" : "monthly",
        lastmod: lastModified.toISOString(),
      },
    };
  });

  // An empty listing is a thin page: /jobs and /courses are still prerendered
  // (the navbar links to them) but stay out of the sitemap until they list
  // something, so Google is not invited to index an empty shelf.
  const emptyListing = new Set([
    ...(jobs.length === 0 ? ["/jobs"] : []),
    ...(courses.length === 0 ? ["/courses"] : []),
  ]);

  const pages: PageEntry[] = [
    ...STATIC_PAGES.map((page) => (emptyListing.has(page.path) ? { path: page.path, sitemap: { exclude: true } } : page)),
    // Every navbar category is its own page. "home" is the homepage itself.
    ...categories
      .filter((category) => category.slug !== "home")
      .map((category) => ({
        path: `/category/${category.slug}`,
        sitemap: { priority: 0.8, changefreq: "daily" as const },
      })),
    ...articlePages,
    ...courses.map((course) => ({
      path: `/courses/${course.slug}`,
      sitemap: { priority: 0.8, changefreq: "weekly" as const },
    })),
    ...events.map((event) => ({
      path: `/events/${event.slug}`,
      sitemap: { priority: 0.6, changefreq: "weekly" as const },
    })),
    ...jobs.map((job) => ({
      path: `/jobs/${job.id}`,
      sitemap: { priority: 0.6, changefreq: "daily" as const },
    })),
    ...authors.map((author) => ({
      path: `/author/${author.slug}`,
      sitemap: { priority: 0.5, changefreq: "daily" as const },
    })),
  ];

  console.log(
    `[collect-pages] ${pages.length} routes (${articlePages.length} articles, ` +
      `${categories.length - 1} categories, ${courses.length} courses, ` +
      `${events.length} events, ${jobs.length} jobs, ${authors.length} authors)`,
  );
  return pages;
}
