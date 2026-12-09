import { useQuery } from "@tanstack/react-query";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import NewsletterSignup from "@/components/news/NewsletterSignup";
import { joinPreviewQueryOptions } from "@/lib/articleQueries";
import { TimeLabel } from "@/lib/newsTime";
import { articleSlugOrId } from "@/lib/queries";
import { Link } from "@/lib/router-compat";

/**
 * The newsletter's own page. /join is a different signup page; this one is
 * only the email digest, because that is the address people type and the
 * link a post can point at.
 */
const NewsletterPage = () => {
  const { data: live = [] } = useQuery(joinPreviewQueryOptions());

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main id="main-content">
        <section className="container pt-10 md:pt-14">
          <p className="flex items-center gap-2 text-[12px] font-bold tracking-[0.18em] text-primary">
            <span className="h-[14px] w-[4px] bg-primary" aria-hidden="true" />
            ניוזלטר · ללא תשלום
          </p>

          <h1 className="mt-4 max-w-[16ch] text-[38px] font-black leading-[1.05] text-foreground md:max-w-[14ch] md:text-[62px]">
            <span className="block">הסיכום שמגיע</span>
            <span className="block text-primary">אליכם.</span>
          </h1>

          <p className="mt-5 max-w-[58ch] text-[16px] leading-relaxed text-muted-foreground md:text-[18px]">
            פעם בשבוע, הסיכום של Agendax: חדשות הטכנולוגיה, הבינה המלאכותית ושוק
            ההון. הכתבות שנקראו השבוע, ישירות למייל, בלי לרדוף אחרי האתר.
          </p>
        </section>

        <section className="container grid gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-0">
          <div className="lg:pl-10">
            <div className="flex items-center gap-3 border-b-2 border-border pb-1.5">
              <span
                className="h-[18px] w-[4px] shrink-0 bg-primary"
                aria-hidden="true"
              />
              <h2 className="text-[19px] font-black leading-none text-foreground">
                הרשמה למייל
              </h2>
              <span className="text-[11px] text-muted-foreground">
                סיכום שבועי
              </span>
            </div>
            <div className="mt-6">
              <NewsletterSignup variant="page" placement="page" />
            </div>
          </div>

          <div className="border-t border-border pt-10 lg:border-s lg:border-t-0 lg:pe-10 lg:ps-10 lg:pt-0">
            <div className="flex items-center gap-3 border-b-2 border-border pb-1.5">
              <span
                className="h-[18px] w-[4px] shrink-0 bg-primary"
                aria-hidden="true"
              />
              <h2 className="text-[19px] font-black leading-none text-foreground">
                מה מגיע למייל
              </h2>
            </div>
            <ul className="mt-5 space-y-4 text-[15px] leading-relaxed text-foreground">
              <li className="border-s-2 border-primary ps-4">
                הכתבות שנקראו השבוע בטכנולוגיה, בבינה מלאכותית ובשוק ההון.
              </li>
              <li className="border-s-2 border-primary ps-4">
                מהדורה אחת, ביום שישי. בלי מבול של התראות באמצע היום.
              </li>
              <li className="border-s-2 border-primary ps-4">
                יציאה בלחיצה אחת מתוך המייל, בכל רגע.
              </li>
            </ul>
          </div>
        </section>

        {live.length > 0 && (
          <section className="border-t border-border bg-surface-1">
            <div className="container py-10 md:py-12">
              <div className="flex items-center gap-3 border-b-2 border-border pb-1.5">
                <span
                  className="h-[18px] w-[4px] shrink-0 bg-primary"
                  aria-hidden="true"
                />
                <h2 className="text-[19px] font-black leading-none text-foreground">
                  מה עלה לאחרונה
                </h2>
                <span className="text-[11px] text-muted-foreground">
                  מזה נבנה הסיכום
                </span>
              </div>

              <ol className="mt-2 divide-y divide-border">
                {live.map((article, index) => (
                  <li key={article.id}>
                    <Link
                      to={`/article/${articleSlugOrId(article)}`}
                      className="group flex items-baseline gap-4 py-3.5"
                    >
                      <span className="w-6 shrink-0 text-[13px] font-black tabular-nums text-primary/70">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1 text-[15.5px] font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
                        {article.title}
                      </span>
                      <span className="shrink-0 text-[12px] tabular-nums text-muted-foreground">
                        <TimeLabel
                          value={article.publishedAt || article.date}
                        />
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default NewsletterPage;
