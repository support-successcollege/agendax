import { supabase } from "@/integrations/supabase/client";
import { sendAdminNotification } from "@/lib/admin.functions";
import {
  isDuplicateNewsletterError,
  isValidNewsletterEmail,
} from "@/lib/newsletterEmail";

export type NewsletterSignupResult =
  | { status: "success" }
  | { status: "duplicate" }
  | { status: "invalid" }
  | { status: "error" };

/**
 * Writes one address to newsletter_subscribers through the existing
 * subscribe_newsletter RPC. A filled honeypot is treated as success and never
 * reaches the database. A duplicate address is a success for the reader
 * (they are already on the list) and does not notify the admin again.
 */
export async function subscribeNewsletter(input: {
  email: string;
  interest?: string;
  honeypot?: string;
  placement?: string;
}): Promise<NewsletterSignupResult> {
  if ((input.honeypot ?? "").trim() !== "") {
    return { status: "success" };
  }

  const email = input.email.trim();
  if (!isValidNewsletterEmail(email)) return { status: "invalid" };

  try {
    const { data: newId, error } = await supabase.rpc("subscribe_newsletter", {
      p_email: email,
      p_full_name: "",
      p_phone: null as unknown as string,
      p_interest_category: input.interest?.trim() || "כללי",
    });

    if (error) {
      if (isDuplicateNewsletterError(error)) return { status: "duplicate" };
      console.error("newsletter signup failed", error);
      return { status: "error" };
    }

    if (newId) {
      trackSignup(input.placement);
      sendAdminNotification({
        data: { type: "newsletter", recordId: newId },
      }).catch((err) => console.error("notify failed", err));
    }

    return { status: "success" };
  } catch (err) {
    console.error("newsletter signup failed", err);
    return { status: "error" };
  }
}

function trackSignup(placement?: string) {
  if (typeof window === "undefined" || typeof window.gtag !== "function")
    return;
  window.gtag("event", "newsletter_signup", {
    placement: placement ?? "unknown",
  });
}
