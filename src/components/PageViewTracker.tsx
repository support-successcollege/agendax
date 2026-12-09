import { useEffect, useRef } from "react";
import { useRouterState } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { isUuid } from "@/lib/queries";
import { shouldSkipPageView } from "@/hooks/usePageViews";
import {
  automationReason,
  firstTouchAttribution,
  hasAttribution,
  parseAttribution,
  userAgentForView,
  type AttributionStorage,
} from "@/lib/pageViewAttribution";

/**
 * Site-wide page view tracker. Records one row in `page_views` for every page
 * the visitor lands on. Admin screens are skipped.
 *
 * Visitor identity: a random id minted once per browser and kept in
 * localStorage. The browser exposes neither IP nor MAC; a persistent id is
 * the standard measure and truer than IP anyway (one office NAT = one IP,
 * many people).
 *
 * Campaign: utm_* and short_id are read from the landing URL (the query
 * string the redirect or the post attached) and kept for the tab, so moving
 * between articles does not forget which post the reader came from.
 */

const VISITOR_KEY = "agendax_visitor_id";

// Taken when this module loads, before the router can replace the address
// and drop ?utm_*. Later pages fall back to it when their own URL has none.
const LANDING_SEARCH = typeof window !== "undefined" ? window.location.search : "";

const getVisitorId = (): string | null => {
  try {
    let id = localStorage.getItem(VISITOR_KEY);
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem(VISITOR_KEY, id);
    }
    return id;
  } catch {
    return null; // storage blocked (private mode) — the view still counts, anonymously
  }
};

const attributionStorage = (): AttributionStorage | null => {
  try {
    return sessionStorage;
  } catch {
    return null;
  }
};

/** Live query string when it carries a campaign; otherwise the landing snapshot. */
const searchForAttribution = (): string => {
  if (typeof window === "undefined") return "";
  const live = window.location.search;
  if (hasAttribution(parseAttribution(live))) return live;
  return LANDING_SEARCH || live;
};

const isPrerendering = (): boolean =>
  (document as Document & { prerendering?: boolean }).prerendering === true;

const readAutomationProbe = () => {
  const nav = navigator as Navigator & { userAgentData?: { brands?: { brand: string }[] } };
  const host = window as unknown as Record<string, unknown>;
  const doc = document as unknown as Record<string, unknown>;
  return {
    webdriver: navigator.webdriver === true,
    userAgent: navigator.userAgent || "",
    brands: (nav.userAgentData?.brands ?? []).map((brand) => String(brand.brand ?? "")),
    phantom: Boolean(host.callPhantom || host._phantom),
    selenium: Boolean(
      doc.__selenium_unwrapped ||
        doc.__webdriver_evaluate ||
        host.__webdriver_script_fn ||
        host._Selenium_IDE_Recorder,
    ),
    nightmare: Boolean(host.__nightmare),
  };
};

const PageViewTracker = () => {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const queryClient = useQueryClient();
  const lastTracked = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname) return undefined;
    // Admin tools are not audience: the panel, and the quick-production page.
    if (pathname.startsWith("/admin") || pathname.startsWith("/quick")) return undefined;
    // Local dev (localhost / 127.0.0.1 / *.local / DEV build / localhost
    // referrer) is not an audience. Checked before lastTracked so nothing
    // is remembered for a view that was never written.
    if (shouldSkipPageView()) return undefined;

    const track = async () => {
      if (lastTracked.current === pathname) return;
      lastTracked.current = pathname;

      const articleMatch = pathname.match(/^\/article\/([^/?#]+)/);
      const articleKey = articleMatch ? decodeURIComponent(articleMatch[1]) : null;
      const attribution = firstTouchAttribution(searchForAttribution(), attributionStorage());
      const probe = readAutomationProbe();

      try {
        // article_id is a uuid column; slug URLs must be resolved first —
        // inserting the slug used to fail the whole row, losing the view.
        let articleId: string | null = null;
        if (articleKey) {
          if (isUuid(articleKey)) {
            articleId = articleKey;
          } else {
            const { data } = await supabase
              .from("articles")
              .select("id")
              .eq("slug", articleKey)
              .maybeSingle();
            articleId = data?.id ?? null;
          }
        }

        const { error } = await supabase.from("page_views").insert({
          article_id: articleId,
          path: pathname,
          user_agent: userAgentForView(probe.userAgent, automationReason(probe)),
          // Stored verbatim (full URL, slug and all). Note: on client-side
          // navigation document.referrer does not change, so an internal
          // referrer is the URL that first brought the visitor to the site.
          referrer: document.referrer || null,
          visitor_id: getVisitorId(),
          utm_source: attribution.utm_source,
          utm_medium: attribution.utm_medium,
          utm_campaign: attribution.utm_campaign,
          utm_content: attribution.utm_content,
          short_id: attribution.short_id,
        });
        if (error) throw error;

        queryClient.invalidateQueries({ queryKey: ["todayViews"], refetchType: "active" });
        queryClient.invalidateQueries({ queryKey: ["periodViews"], refetchType: "active" });
        queryClient.invalidateQueries({ queryKey: ["topPages"], refetchType: "active" });
        if (articleId) {
          queryClient.invalidateQueries({ queryKey: ["allArticleViews"], refetchType: "active" });
        }
      } catch (err) {
        console.error("Error tracking page view:", err);
      }
    };

    // A speculative prerender is not a reader. Count the view only if they
    // actually land on the page. Discarding the prerender never fires this.
    if (isPrerendering()) {
      const onActive = () => {
        if (isPrerendering()) return;
        document.removeEventListener("prerenderingchange", onActive);
        void track();
      };
      document.addEventListener("prerenderingchange", onActive);
      return () => document.removeEventListener("prerenderingchange", onActive);
    }

    void track();
    return undefined;
  }, [pathname, queryClient]);

  return null;
};

export default PageViewTracker;
