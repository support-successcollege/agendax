import { describe, expect, test } from "bun:test";
import {
  isDuplicateNewsletterError,
  isValidNewsletterEmail,
} from "./newsletterEmail";

describe("isValidNewsletterEmail", () => {
  test("accepts a normal address", () => {
    expect(isValidNewsletterEmail("reader@agendax.co.il")).toBe(true);
  });

  test("trims surrounding space", () => {
    expect(isValidNewsletterEmail("  reader@agendax.co.il  ")).toBe(true);
  });

  test("rejects an empty or shapeless value", () => {
    expect(isValidNewsletterEmail("")).toBe(false);
    expect(isValidNewsletterEmail("   ")).toBe(false);
    expect(isValidNewsletterEmail("not-an-email")).toBe(false);
    expect(isValidNewsletterEmail("a@b")).toBe(false);
    expect(isValidNewsletterEmail("a@b.")).toBe(false);
  });

  test("rejects an address longer than the column can store", () => {
    expect(isValidNewsletterEmail(`${"a".repeat(248)}@example.com`)).toBe(
      false,
    );
  });
});

describe("isDuplicateNewsletterError", () => {
  test("recognises the unique-violation code and message", () => {
    expect(
      isDuplicateNewsletterError({ code: "23505", message: "duplicate key" }),
    ).toBe(true);
    expect(
      isDuplicateNewsletterError({
        message: "duplicate key value violates unique constraint",
      }),
    ).toBe(true);
  });

  test("ignores other failures", () => {
    expect(isDuplicateNewsletterError(null)).toBe(false);
    expect(
      isDuplicateNewsletterError({
        code: "42501",
        message: "permission denied",
      }),
    ).toBe(false);
  });
});
