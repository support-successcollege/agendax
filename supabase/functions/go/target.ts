/**
 * Pure redirect builder for /a/<code>. Kept free of Deno so it can be checked
 * without booting the function.
 *
 * Incoming utm_* wins, including an empty-skipped value. `s` fills utm_source
 * only when the caller did not set one (existing DM links use ?s=fb|ig).
 * utm_medium defaults to social. short_id is the short-link code unless the
 * caller already passed one, so each /a/<code> click can be counted.
 * utm_content is forwarded when present (the publisher puts the post id there)
 * and is never invented: short_id is the link, utm_content is the post.
 */
export function buildArticleRedirect(opts: {
  siteUrl: string;
  /** Already percent-encoded path segment (slug or id). */
  slugOrId: string;
  code: string;
  searchParams: URLSearchParams;
}): string {
  const params = new URLSearchParams();
  for (const [key, value] of opts.searchParams) {
    if (key.toLowerCase().startsWith("utm_") && value !== "") params.append(key, value);
  }
  const has = (name: string) => [...params.keys()].some((key) => key.toLowerCase() === name);
  if (!has("utm_source")) {
    const source = opts.searchParams.get("s");
    params.set("utm_source", source && source.trim() !== "" ? source : "dm");
  }
  if (!has("utm_medium")) params.set("utm_medium", "social");

  const incomingShort = firstNonEmpty(opts.searchParams, "short_id");
  params.set("short_id", incomingShort || opts.code);

  const qs = params.toString();
  return `${opts.siteUrl}/article/${opts.slugOrId}${qs ? `?${qs}` : ""}`;
}

function firstNonEmpty(params: URLSearchParams, name: string): string | null {
  for (const [key, value] of params) {
    if (key.toLowerCase() === name && value.trim() !== "") return value.trim();
  }
  return null;
}
