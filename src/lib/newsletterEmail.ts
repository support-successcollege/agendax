/**
 * Shared checks for the newsletter form. Kept free of the Supabase client so
 * the rules can be tested without a network or a publishable key.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidNewsletterEmail(value: string): boolean {
  const email = value.trim();
  return email.length > 0 && email.length <= 255 && EMAIL_RE.test(email);
}

/** PostgREST surfaces the table's unique email as 23505. */
export function isDuplicateNewsletterError(
  error: { code?: string; message?: string } | null,
): boolean {
  if (!error) return false;
  return error.code === "23505" || /duplicate/i.test(error.message ?? "");
}
