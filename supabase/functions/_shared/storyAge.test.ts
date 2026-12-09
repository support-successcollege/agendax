import { describe, expect, test } from "bun:test";
import { freshForSocialSlot, storyAgeHoursAt } from "./storyAge";
import { socialPhotoUrl } from "./socialPhoto";

describe("storyAgeHoursAt", () => {
  test("counts from the source date when both dates exist", () => {
    const at = Date.parse("2026-12-09T10:00:00Z");
    expect(storyAgeHoursAt({
      source_published_at: "2026-12-09T00:00:00Z",
      published_at: "2026-12-08T00:00:00Z",
    }, at)).toBe(10);
  });

  test("falls back to publication for a piece with no source date", () => {
    const at = Date.parse("2026-12-09T10:00:00Z");
    expect(storyAgeHoursAt({ source_published_at: null, published_at: "2026-12-09T06:00:00Z" }, at)).toBe(4);
  });

  test("treats a missing date as new", () => {
    expect(storyAgeHoursAt({ source_published_at: null, published_at: null }, Date.now())).toBe(0);
  });
});

describe("freshForSocialSlot", () => {
  const slot = Date.parse("2026-12-09T09:00:00Z");

  test("accepts an article that is still inside the limit when the story would go out", () => {
    // Age is judged 15 minutes after the post slot, and must be <= max-1.
    const born = new Date(slot + 15 * 60_000 - 23 * 3_600_000).toISOString();
    expect(freshForSocialSlot({ source_published_at: born, published_at: null }, slot, 24)).toBe(true);
  });

  test("rejects an article that would be past the limit at publish time", () => {
    const born = new Date(slot + 15 * 60_000 - 23 * 3_600_000 - 1000).toISOString();
    expect(freshForSocialSlot({ source_published_at: born, published_at: null }, slot, 24)).toBe(false);
  });

  test("rejects the story that was cancelled on 09/12 as 54 hours old", () => {
    expect(freshForSocialSlot(
      { source_published_at: "2026-12-07T03:11:07Z", published_at: "2026-12-07T15:42:00Z" },
      Date.parse("2026-12-09T09:00:00Z"),
      24,
    )).toBe(false);
  });

  test("keeps a hand-written piece with no dates", () => {
    expect(freshForSocialSlot({ source_published_at: null, published_at: null }, slot, 24)).toBe(true);
  });
});

describe("socialPhotoUrl", () => {
  test("asks our bucket for a small webp", () => {
    const url = socialPhotoUrl(
      "https://kjazrljlfreczicstymr.supabase.co/storage/v1/object/public/article-images/ingest/photo.png",
    );
    expect(url).toBe(
      "https://kjazrljlfreczicstymr.supabase.co/storage/v1/render/image/public/article-images/ingest/photo.png?width=1024&quality=68&resize=contain&format=webp",
    );
  });

  test("appends to an existing query", () => {
    const url = socialPhotoUrl("https://example.supabase.co/storage/v1/object/public/article-images/a.png?download=1");
    expect(url).toContain("&width=1024");
    expect(url).toContain("format=webp");
  });

  test("leaves an external image alone", () => {
    expect(socialPhotoUrl("https://agendax.co.il/brand/wordmark-light.png")).toBeNull();
  });
});
