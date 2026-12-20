import { useId, useState } from "react";
import { CheckCircle, Loader2, Mail } from "lucide-react";
import { Link } from "@/lib/router-compat";
import {
  subscribeNewsletter,
  type NewsletterSignupResult,
} from "@/lib/subscribeNewsletter";

export type NewsletterVariant = "page" | "band" | "compact" | "rail";

const PROMISES = [
  "בלי ספאם",
  "בלי העברת הפרטים שלכם",
  "יציאה בלחיצה אחת מהמייל",
];

/**
 * Email signup for the weekly Agendax digest. One address, no name and no
 * phone: every extra field costs a signup. The honeypot is a field people
 * never see; a bot that fills it gets the success state and nothing is stored.
 */
const NewsletterSignup = ({
  variant,
  placement,
  interest,
}: {
  variant: NewsletterVariant;
  placement: string;
  interest?: string;
}) => {
  const reactId = useId();
  const emailId = `newsletter-email-${reactId}`;
  const honeyId = `newsletter-website-${reactId}`;
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<NewsletterSignupResult | null>(null);

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy) return;
    // Read the honeypot from the form itself. Bots that set the input's value
    // without going through React never update state, but FormData still sees it.
    const honeypot = String(
      new FormData(event.currentTarget).get("website") ?? "",
    );
    setBusy(true);
    setResult(null);
    try {
      const next = await subscribeNewsletter({
        email,
        interest,
        honeypot,
        placement,
      });
      setResult(next);
      if (next.status === "success" || next.status === "duplicate")
        setEmail("");
    } finally {
      setBusy(false);
    }
  };

  const done = result?.status === "success" || result?.status === "duplicate";

  const message =
    result?.status === "success"
      ? "נרשמתם. הסיכום הבא ייצא גם אליכם."
      : result?.status === "duplicate"
        ? "הכתובת הזו כבר רשומה אצלנו."
        : result?.status === "invalid"
          ? "כתובת האימייל לא תקינה."
          : result?.status === "error"
            ? "ההרשמה לא עברה. בדקו את החיבור ונסו שוב."
            : null;

  const stacked = variant === "page" || variant === "rail";
  const fieldClass = stacked
    ? variant === "page"
      ? "w-full bg-transparent border-0 border-b border-border px-0 py-2.5 text-[15px] text-left text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none transition-colors"
      : "w-full border border-border bg-background px-3 py-2.5 text-[14px] text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
    : "min-w-0 flex-1 border border-border bg-background px-3 py-2.5 text-[14px] text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none";

  const form = done ? (
    <p
      className="flex items-center gap-2 text-[15px] font-semibold text-primary"
      role="status"
    >
      <CheckCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      {message}
    </p>
  ) : (
    <form
      onSubmit={submit}
      noValidate
      className={
        variant === "page"
          ? "space-y-5"
          : stacked
            ? "space-y-3"
            : "min-w-0 flex-1"
      }
    >
      <div
        className={
          variant === "page"
            ? "space-y-5"
            : stacked
              ? "space-y-3"
              : "flex min-w-0 items-stretch"
        }
      >
        <label htmlFor={emailId} className="sr-only">
          אימייל
        </label>
        <input
          id={emailId}
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          dir="ltr"
          required
          maxLength={255}
          placeholder="you@email.com"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (result?.status === "invalid" || result?.status === "error")
              setResult(null);
          }}
          aria-invalid={
            result?.status === "invalid" || result?.status === "error"
          }
          aria-describedby={message ? `${emailId}-status` : undefined}
          disabled={busy}
          className={fieldClass}
        />
        <Honeypot id={honeyId} />
        <button
          type="submit"
          disabled={busy}
          className={
            stacked
              ? "inline-flex w-full items-center justify-center gap-2 bg-primary px-4 py-3 text-[15px] font-bold text-primary-foreground hover:opacity-90 disabled:opacity-60 transition-opacity"
              : "inline-flex shrink-0 items-center gap-1.5 bg-primary px-4 text-[14px] font-bold text-primary-foreground hover:opacity-90 disabled:opacity-60 transition-opacity"
          }
        >
          {busy ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Mail className="h-4 w-4" aria-hidden="true" />
          )}
          {variant === "page" ? "שלחו לי את הסיכום" : "הרשמה"}
        </button>
      </div>

      {result?.status === "invalid" || result?.status === "error" ? (
        <p
          id={`${emailId}-status`}
          role="alert"
          className="mt-2 text-[13px] font-semibold text-destructive"
        >
          {message}
        </p>
      ) : null}

      {variant === "page" && (
        <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-muted-foreground">
          {PROMISES.map((promise) => (
            <li key={promise} className="flex items-center gap-1">
              <CheckCircle
                className="h-3 w-3 text-primary"
                aria-hidden="true"
              />
              {promise}
            </li>
          ))}
        </ul>
      )}
    </form>
  );

  if (variant === "page") return form;

  if (variant === "rail") {
    return (
      <div
        className="border-r-[3px] border-primary bg-card p-4"
        aria-label="הרשמה לניוזלטר"
      >
        <h3 className="mb-1 text-[17px] font-black text-foreground">
          הניוזלטר של Agendax
        </h3>
        <p className="mb-3 text-[13px] leading-snug text-muted-foreground">
          סיכום שבועי של טכנולוגיה, בינה מלאכותית ושוק ההון, ישירות למייל.
        </p>
        {form}
      </div>
    );
  }

  const shell =
    variant === "compact"
      ? "not-prose mt-10 border-y-2 border-primary/60 bg-primary/[0.04] px-4 py-5 sm:px-6"
      : "border-y-2 border-primary/60 bg-primary/[0.04] px-4 py-5 sm:px-6";

  return (
    <aside className={shell} aria-label="הרשמה לניוזלטר">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="min-w-0">
          <p className="text-[17px] font-black leading-snug text-foreground">
            {variant === "compact"
              ? "אהבתם? יש עוד כאלה כל שבוע"
              : "הסיכום השבועי של Agendax"}
          </p>
          <p className="mt-1 text-[13.5px] text-muted-foreground">
            טכנולוגיה, בינה מלאכותית ושוק ההון, ישירות למייל. בלי רעש.
          </p>
          {variant === "band" && (
            <Link
              to="/newsletter"
              className="mt-1 inline-block text-[12px] font-semibold text-primary hover:underline"
            >
              לפרטים על הניוזלטר
            </Link>
          )}
        </div>
        {/* xl:ml-16 keeps the button clear of the fixed social rail on the left. */}
        <div
          className={`min-w-0 md:w-[min(100%,420px)] md:shrink-0 ${variant === "band" ? "xl:ml-16" : ""}`}
        >
          {form}
        </div>
      </div>
    </aside>
  );
};

function Honeypot({ id }: { id: string }) {
  return (
    <div
      aria-hidden="true"
      // Visually hidden in place. The old left:-10000px offset created a
      // 10,000px-wide scrollable area of empty navy beside every page that
      // renders the signup — the sideways scroll readers kept hitting.
      className="pointer-events-none absolute h-px w-px overflow-hidden opacity-0 [clip:rect(0,0,0,0)]"
    >
      <label htmlFor={id}>אתר</label>
      <input
        id={id}
        name="website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        defaultValue=""
      />
    </div>
  );
}

export default NewsletterSignup;
